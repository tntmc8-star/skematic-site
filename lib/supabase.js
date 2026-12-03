import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseUrl = url;
export const supabaseKey = key;

export const supabaseConfigured = Boolean(url && key);

let client = null;

export function getSupabase() {
  if (!supabaseConfigured) return null;
  if (!client) client = createClient(url, key);
  return client;
}

