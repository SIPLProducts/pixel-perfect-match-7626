import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { readAllRows } from "./read-all-rows";
import { sameUsername } from "./sign-in-identifier";

type Profile = { id: string; preferences: unknown };
const usernameOf = (p: Profile) => ((p.preferences as { user_details?: { username?: unknown } } | null)?.user_details?.username);

/** Profile ids using this username (case-insensitive). */
export async function profilesWithUsername(username: string): Promise<string[]> {
  const { data, error } = await readAllRows((from, to) => supabaseAdmin.from("profiles").select("id,preferences").not("preferences->user_details->>username", "is", null).order("id").range(from, to));
  if (error) throw new Error("Could not check usernames");
  return (data as Profile[]).filter(p => sameUsername(usernameOf(p), username)).map(p => p.id);
}

/** Signs in by username server-side; the email never leaves the server. */
export async function signInByUsername(username: string, password: string) {
  const ids = await profilesWithUsername(username);
  if (ids.length !== 1) return null;
  const { data: user } = await supabaseAdmin.auth.admin.getUserById(ids[0]!);
  const email = user.user?.email; if (!email) return null;
  const url = process.env["SUPABASE_URL"] ?? import.meta.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session) return null;
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}
