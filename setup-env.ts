import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (existsSync(".env")) {
  console.log(".env already exists. It was not changed.");
} else {
  const secret = () => randomBytes(32).toString("hex");
  const content = readFileSync(".env.example", "utf8")
    .replace(/^APP_SECRET=.*$/m, `APP_SECRET=${secret()}`)
    .replace(/^CRON_SECRET=.*$/m, `CRON_SECRET=${secret()}`);
  writeFileSync(".env", content, { mode: 0o600 });
  console.log("Created .env with new random secrets. Keep it private and back it up.");
}
