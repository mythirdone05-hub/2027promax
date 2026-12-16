import { getStore } from "@netlify/blobs";
export default async (req) => {
  const code = process.env.SYNC_CODE;
  if (!code || req.headers.get("x-code") !== encodeURIComponent(code)) return new Response("no", { status: 401 });
  const store = getStore({ name: "vision-board", consistency: "strong" });
  if (req.method === "PUT") { await store.set("state", await req.text()); return new Response("ok"); }
  return new Response((await store.get("state")) || "null", { headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
export const config = { path: "/api/sync" };
