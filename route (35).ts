import { authorized, csvResponse } from "@/server/web/api";
import { IMPORT_COLUMNS, IMPORT_EXAMPLE } from "@/server/services/import";
import { toCsv } from "@/lib/csv";

export const GET = () => authorized(async () => csvResponse(toCsv([...IMPORT_COLUMNS], [IMPORT_EXAMPLE]), "employee-import-template.csv"));
