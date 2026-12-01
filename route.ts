/** For hosts that run scheduled work from outside, in place of the built-in timer. */
import { bearerMatches } from "@/server/web/api";
import { getDb } from "@/server/db/client";
import { runScheduledJobs } from "@/server/services/jobs";

export async function POST(request: Request) {
  if (!bearerMatches(request, process.env.CRON_SECRET)) return new Response("Not allowed.", { status: 401 });
  return Response.json(await runScheduledJobs(getDb()));
}

export const GET = POST;
