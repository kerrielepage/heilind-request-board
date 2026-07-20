import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/functions";

// Optional shared passcode. Set RB_PASSCODE in Netlify's Environment Variables
// (Site settings -> Environment variables) to require it. Leave unset to allow
// open access to anyone with the URL.
const PASSCODE = process.env.RB_PASSCODE || "";

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  const type = url.searchParams.get("type");

  if (type !== "requests" && type !== "notes") {
    return new Response(JSON.stringify({ error: "type must be 'requests' or 'notes'" }), {
      status: 400,
      headers: { "content-type": "application/json" }
    });
  }

  if (PASSCODE) {
    const provided = req.headers.get("x-passcode") || "";
    if (provided !== PASSCODE) {
      return new Response(JSON.stringify({ error: "unauthorized" }), {
        status: 401,
        headers: { "content-type": "application/json" }
      });
    }
  }

  const store = getStore("heilind-request-board");

  if (req.method === "GET") {
    const data = await store.get(type, { type: "json" });
    return new Response(JSON.stringify(data || []), {
      headers: { "content-type": "application/json" }
    });
  }

  if (req.method === "POST" || req.method === "PUT") {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "invalid JSON body" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }
    if (!Array.isArray(body)) {
      return new Response(JSON.stringify({ error: "body must be a JSON array" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }
    await store.setJSON(type, body);
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "content-type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ error: "method not allowed" }), {
    status: 405,
    headers: { "content-type": "application/json" }
  });
};

export const config = {
  path: "/api/data"
};
