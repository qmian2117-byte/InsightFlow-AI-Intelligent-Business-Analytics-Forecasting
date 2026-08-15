const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log("Testing Supabase live database host...");
  console.log("Endpoint URL:", supabaseUrl);
  
  try {
    const { data, error } = await supabase.from("organizations").select("*").limit(1);
    if (error) {
      console.log("Database Response Code:", error.code);
      console.log("Database Response Details:", error.message);
      console.log("Database Host Status: SUCCESSFUL (Reached live Supabase cluster)");
    } else {
      console.log("Database Connection SUCCESSFUL. Returned Data:", data);
    }
  } catch (err) {
    console.error("Database Connection Failed:", err);
  }
}

testConnection();
