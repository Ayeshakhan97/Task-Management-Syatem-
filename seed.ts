import "./env";
import { rm } from "node:fs/promises";
import { eq } from "drizzle-orm";
import { createDatabase, useDatabase, dbHandle } from "../src/server/db/client";
import { settingsTable, users } from "../src/server/db/schema";
import { hasData, seedBaseline } from "../src/server/seed";
import { seedDemo } from "../src/server/seed-demo";
import { temporaryPassword } from "../src/server/auth/password";

const demo = process.argv.includes("--demo");
const reset = process.argv.includes("--reset");

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

if (demo && process.env.NODE_ENV === "production") fail("Demo data is never loaded in production.");
if (demo && process.env.DATABASE_URL && process.env.ALLOW_DEMO_ON_DATABASE_URL !== "1") {
  fail("DATABASE_URL is set. Demo data is meant for the embedded database. Set ALLOW_DEMO_ON_DATABASE_URL=1 only for a throwaway server database.");
}

let handle = dbHandle();
await handle.migrate();

if (demo && reset && !process.env.DATABASE_URL && (await hasData(handle.db))) {
  const [marker] = await handle.db.select().from(settingsTable).where(eq(settingsTable.key, "demoData"));
  const anyUser = await handle.db.select({ id: users.id }).from(users).limit(1);
  // Real records are never wiped by the demo command.
  if (anyUser.length && !marker) fail("The local database holds non-demo data, so it was left untouched.");
  await handle.close();
  await rm(process.env.PGLITE_DIR || "./data/pglite", { recursive: true, force: true });
  handle = createDatabase();
  useDatabase(handle);
  await handle.migrate();
}

if (demo) {
  const password = temporaryPassword();
  console.log("Loading demonstration data. This takes a few seconds…");
  const accounts = await seedDemo(handle.db, password);
  console.log("\nDemo accounts (all use the same password, shown once):\n");
  for (const [role, address] of accounts) console.log(`  ${role.padEnd(36)} ${address}`);
  console.log(`\n  Password: ${password}\n`);
  console.log("MFA is off for demo data only. Start the portal with: npm run dev\n");
} else {
  const ownerEmail = process.env.OWNER_EMAIL?.trim();
  if (!ownerEmail || !ownerEmail.includes("@")) fail("Set OWNER_EMAIL in .env to the Group CEO's sign-in email, then run this again.");
  const password = temporaryPassword();
  await seedBaseline(handle.db, { ownerEmail, ownerPassword: password });
  console.log("\nCreated the four institutions, the confirmed leadership records and the protected Group CEO account.\n");
  console.log(`  Sign-in email:       ${ownerEmail}`);
  console.log(`  Temporary password:  ${password}`);
  console.log("\nThis password is shown once. It must be changed at first sign-in, and MFA is then set up.\n");
}
await handle.close();
