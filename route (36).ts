import { authorized, fileResponse } from "@/server/web/api";
import { getTaskFile } from "@/server/services/tasks";
import { loadFile } from "@/server/storage";

export const GET = (_: Request, { params }: { params: Promise<{ id: string }> }) =>
  authorized(async ({ db, actor }) => {
    const file = await getTaskFile(db, actor, (await params).id);
    return fileResponse(await loadFile(file.storageKey!), file.name, file.mimeType ?? "application/octet-stream");
  });
