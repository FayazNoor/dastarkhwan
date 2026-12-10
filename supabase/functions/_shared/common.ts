import { createClient, type SupabaseClient, type User } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

class HttpError extends Error {
  constructor(msg: string, public status = 400) { super(msg); }
}
export const fail = (msg: string, status = 400): never => { throw new HttpError(msg, status); };

// CORS + auth + JSON body + error handling around a handler
export const serve = (fn: (body: any, user: User, admin: SupabaseClient) => Promise<unknown>) =>
  Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
    try {
      const url = Deno.env.get("SUPABASE_URL")!;
      const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
        global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
      });
      const { data: { user } } = await userClient.auth.getUser();
      if (!user) fail("not signed in", 401);
      const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
      const body = await req.json().catch(() => ({}));
      return json(await fn(body ?? {}, user!, admin));
    } catch (e) {
      return json({ error: (e as Error).message }, e instanceof HttpError ? e.status : 400);
    }
  });

// one OpenAI chat call; returns null on no key / timeout / any failure
export async function ai(system: string, user: string, jsonMode = false): Promise<string | null> {
  const key = Deno.env.get("OPENAI_API_KEY");
  if (!key) { console.error("ai: OPENAI_API_KEY not set"); return null; }
  // ponytail: two-model chain; add more if both are ever retired
  for (const model of [Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini", "gpt-4.1-mini"]) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        signal: AbortSignal.timeout(5000),
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: system }, { role: "user", content: user }],
          max_tokens: 120,
          temperature: 1,
          ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
        }),
      });
      if (!res.ok) { console.error(`ai: ${model} ${res.status} ${(await res.text()).slice(0, 300)}`); continue; }
      const text = (await res.json()).choices?.[0]?.message?.content?.trim();
      if (text) return text;
    } catch (e) {
      console.error(`ai: ${model} ${e}`);
    }
  }
  return null;
}

export const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
