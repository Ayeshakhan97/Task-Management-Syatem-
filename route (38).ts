import { authorized, fileResponse } from "@/server/web/api";
import { getEmployeePhoto } from "@/server/services/employees";
import { loadFile } from "@/server/storage";

export const GET = (_: Request, { params }: { params: Promise<{ id: string }> }) =>
  authorized(async ({ db, actor }) => {
    const photo = await getEmployeePhoto(db, actor, (await params).id);
    return fileResponse(await loadFile(photo.key), "photo", photo.type, true);
  });
