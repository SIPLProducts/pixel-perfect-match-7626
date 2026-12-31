import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { readAllRows } from "./read-all-rows";
import { parseSignInIdentifier, sameUsername } from "./sign-in-identifier";

type Profile = { id: string; preferences: unknown };
const usernameOf = (p: Profile) => ((p.preferences as { user_details?: { username?: unknown } } | null)?.user_details?.username);

/** Profile ids using this username (case-insensitive). */
export async function profilesWithUsername(username: string): Promise<string[]> {
  const { data, error } = await readAllRows((from, to) => supabaseAdmin.from("profiles").select("id,preferences").not("preferences->user_details->>username", "is", null).order("id").range(from, to));
  if (error) throw new Error("Could not check usernames");
  return (data as Profile[]).filter(p => sameUsername(usernameOf(p), username)).map(p => p.id);
}

function publicAuthClient() {
  const url = process.env["SUPABASE_URL"] ?? import.meta.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("The sign-in service is not configured");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

function recoveryRedirect(origin: string | undefined) {
  try {
    const url = new URL(origin ?? "");
    if (url.protocol === "http:" || url.protocol === "https:") return `${url.origin}/reset-password`;
  } catch {
    // Use the public canonical origin below.
  }
  return "https://qrmyassets.siplproducts.com/reset-password";
}

/** Signs in by username server-side; the email never leaves the server. */
export async function signInByUsername(username: string, password: string) {
  const ids = await profilesWithUsername(username);
  if (ids.length !== 1) return null;
  const { data: user } = await supabaseAdmin.auth.admin.getUserById(ids[0]!);
  const email = user.user?.email; if (!email) return null;
  const { data, error } = await publicAuthClient().auth.signInWithPassword({ email, password });
  if (error || !data.session) return null;
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}

/** Sends a recovery link without revealing whether the identifier exists or exposing its email. */
export async function requestPasswordReset(identifier: string, origin: string | undefined) {
  const parsed = parseSignInIdentifier(identifier);
  if (!parsed) return;
  let email: string | undefined;
  if (parsed.kind === "email") {
    email = parsed.email;
  } else {
    const ids = await profilesWithUsername(parsed.username);
    if (ids.length !== 1) return;
    const { data: user } = await supabaseAdmin.auth.admin.getUserById(ids[0]!);
    email = user.user?.email ?? undefined;
  }
  if (!email) return;
  const { error } = await publicAuthClient().auth.resetPasswordForEmail(email, { redirectTo: recoveryRedirect(origin) });
  if (error) {
    console.error("password recovery request failed", error.code ?? "unknown");
    throw new Error("The recovery link could not be sent. Please try again.");
  }
}
