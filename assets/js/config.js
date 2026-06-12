/* YEGA LINK LOGISTICS - STATIC SUPABASE CONFIG
   This version can run from GitHub Pages, Netlify, Vercel, cPanel static hosting,
   or any normal HTML hosting without the Node backend.

   SETUP:
   1. Create a Supabase project.
   2. Run backend/utils/schema_supabase_direct.sql in Supabase SQL Editor.
   3. Replace the two values below with your Supabase Project URL and anon public key.

   Important: Never put your Supabase service_role key in frontend JavaScript.
*/
(function () {
  window.YEGA_CONFIG = window.YEGA_CONFIG || {
    supabaseUrl: 'https://butvflpdukyjkjsvwvrv.supabase.co',
    supabaseAnonKey: 'sb_publishable_eQh_6m0XsIdECwz6GmeHbQ_533UB4ox',
    useSupabaseDirect: true,
    demoMode: false,
  };

  // No Node/Express API is required in this static Supabase build.
  window.YEGA_API_BASE = '';
})();
