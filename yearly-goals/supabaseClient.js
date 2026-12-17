// Needs this in the HTML BEFORE this file:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

// 1. Supabase dashboard > Project Settings > API
// 2. Paste the Project URL and the anon public key below (keep the quotes)
var SUPABASE_URL = "PASTE_YOUR_PROJECT_URL_HERE"; // e.g. https://abcdxyz.supabase.co
var SUPABASE_ANON_KEY = "PASTE_YOUR_ANON_PUBLIC_KEY_HERE";

var db = null;
try {
  db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch (e) {
  console.error("Supabase setup failed. Check URL and anon key:", e.message);
}
