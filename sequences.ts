import { sql } from "drizzle-orm";
import type { Executor } from "./db/client";

export async function nextCode(exec: Executor, sequence: "employee_number_seq" | "task_number_seq", prefix: string) {
  const result = (await exec.execute(sql.raw(`select nextval('${sequence}')::int as n`))) as unknown as {
    rows: { n: number }[];
  };
  return `${prefix}-${String(result.rows[0].n).padStart(5, "0")}`;
}
