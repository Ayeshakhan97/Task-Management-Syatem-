/**
 * Recovery route for the protected Group CEO account (spec section 3.1). It needs access to
 * the server, resets the password and MFA, ends all sessions and is written to the audit log.
 */
import "./env";
import { eq } from "drizzle-orm";
import { dbHandle } from "../src/server/db/client";
import { users } from "../src/server/db/schema";
import { hashPassword, temporaryPassword } from "../src/server/auth/password";
import { recordAudit } from "../src/server/audit";
import { invalidateTokens, revokeSessions } from "../src/server/services/accounts";

if (!process.argv.includes("--confirm")) {
  console.error("This resets the Group CEO's password and MFA. Run again with: npm run owner:recover -- --confirm");
  process.exit(1);
}
const handle = dbHandle();
const [owner] = await handle.db.select().from(users).where(eq(users.isOwner, true));
if (!owner) {
  console.error("There is no owner account. Run the seed first.");
  process.exit(1);
}
const password = temporaryPassword();
const passwordHash = await hashPassword(password);
await handle.db.transaction(async (tx) => {
  await tx
    .update(users)
    .set({
      passwordHash,
      status: "ACTIVE",
      mustChangePassword: true,
      mfaEnabled: false,
      mfaSecret: null,
      mfaPendingSecret: null,
      mfaLastStep: null,
      recoveryCodes: [],
      accessEndsAt: null,
    })
    .where(eq(users.id, owner.id));
  await revokeSessions(tx, owner.id);
  await invalidateTokens(tx, owner.id);
  await recordAudit(tx, { userId: null, name: "Server console" }, {
    action: "OWNER_RECOVERY",
    targetType: "user",
    targetId: owner.id,
    targetLabel: owner.email,
    reason: "Recovery command run on the server",
  });
});
console.log(`\n  Sign-in email:       ${owner.email}\n  Temporary password:  ${password}\n`);
await handle.close();
