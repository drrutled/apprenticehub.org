// Checks every community submission with the OpenAI moderation API before it is stored.
// Posts, replies and display names can only be created through this function (see supabase/moderation.sql).
// Required secret: OPENAI_API_KEY. If moderation is unavailable the submission is refused (fails closed).
import { createClient } from "npm:@supabase/supabase-js@2";
import { flaggedMessage, screenText, validateSubmission } from "./rules.mjs";

const allowedOrigins = ["https://apprenticehub.org", "https://www.apprenticehub.org"];

function respond(request: Request, status: number, body: Record<string, unknown>) {
  const origin = request.headers.get("Origin") || "";
  return new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      "Vary": "Origin"
    }
  });
}

async function moderate(text: string) {
  const key = Deno.env.get("OPENAI_API_KEY");
  if (!key) throw new Error("Moderation is not configured.");
  const response = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: "omni-moderation-latest", input: text }),
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error(`Moderation service returned ${response.status}.`);
  const { results } = await response.json();
  return results?.[0] as { flagged: boolean; categories: Record<string, boolean> };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return respond(request, 204, {});
  if (request.method !== "POST") return respond(request, 405, { error: "Method not allowed." });

  const url = Deno.env.get("SUPABASE_URL")!;
  const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: request.headers.get("Authorization") || "" } }
  });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) return respond(request, 401, { error: "Sign in to post." });

  let input;
  try { input = await request.json(); } catch { return respond(request, 400, { error: "Invalid request." }); }
  const submission = validateSubmission(input);
  if ("error" in submission) return respond(request, 400, { error: submission.error });

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  if (submission.type !== "profile") {
    const { data: profile } = await admin.from("profiles").select("id").eq("id", user.id).maybeSingle();
    if (!profile) return respond(request, 403, { error: "Choose a display name first." });
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const table = submission.type === "post" ? "posts" : "replies";
    const { count } = await admin.from(table).select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", since);
    if ((count ?? 0) >= (submission.type === "post" ? 5 : 10)) return respond(request, 429, { error: "You're posting quickly. Please wait a few minutes." });
  }

  const screened = screenText(submission.text);
  if (screened) return respond(request, 422, { error: screened });

  let verdict;
  try { verdict = await moderate(submission.text); } catch (error) {
    console.error(error);
    return respond(request, 503, { error: "Posting is temporarily unavailable. Please try again later." });
  }
  if (!verdict || verdict.flagged) return respond(request, 422, { error: flaggedMessage(verdict?.categories) });

  if (submission.type === "profile") {
    const { error } = await admin.from("profiles").insert({ id: user.id, ...submission.fields });
    if (error) return respond(request, 409, { error: "You already have a display name." });
    return respond(request, 200, { ok: true });
  }
  if (submission.type === "reply") {
    const { data: post } = await admin.from("posts").select("id").eq("id", submission.fields.post_id).neq("status", "removed").maybeSingle();
    if (!post) return respond(request, 404, { error: "That discussion is not available." });
    const { data, error } = await admin.from("replies").insert({ user_id: user.id, ...submission.fields }).select("id").single();
    if (error) return respond(request, 500, { error: "Could not save your reply." });
    return respond(request, 200, { id: data.id });
  }
  const { data, error } = await admin.from("posts").insert({ user_id: user.id, ...submission.fields }).select("id").single();
  if (error) return respond(request, 500, { error: "Could not save your post." });
  return respond(request, 200, { id: data.id });
});
