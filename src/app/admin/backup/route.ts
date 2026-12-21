import { load } from "../data";

/** Downloads everything in the store as one file: the backup. load() sends anyone not signed in to the login. */
export async function GET() {
  const data = await load();
  if (!data) return new Response("Not found", { status: 404 });
  const name = "progress-" + new Date().toISOString().slice(0, 10) + ".json";
  return new Response(JSON.stringify(data, null, 2), { headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
}
