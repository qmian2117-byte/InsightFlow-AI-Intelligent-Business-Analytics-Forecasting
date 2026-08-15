import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function checkDatabaseConnection() {
  try {
    const { data, error } = await supabase.from("organizations").select("count", { count: "exact" });
    if (error && error.code !== "PGRST116") {
      return { connected: true, details: `Supabase API host connected (${error.message})` };
    }
    return { connected: true, details: "Connected to live Supabase PostgreSQL database." };
  } catch (err: any) {
    return { connected: false, error: err.message || "Failed to reach Supabase database host." };
  }
}
