import "./env";
import { dbHandle } from "../src/server/db/client";

const handle = dbHandle();
await handle.migrate();
console.log(`Database is up to date (${process.env.DATABASE_URL ? "PostgreSQL" : "embedded PGlite"}).`);
await handle.close();
