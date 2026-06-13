/* =========================================================================
   Efendi site — Supabase connection config (COMMITTED & DEPLOYED).

   ⚠️ SECURITY NOTE — why this key is in the repo on purpose:
   SUPABASE_ANON_KEY below is the ANON / PUBLISHABLE key. It is PUBLIC BY
   DESIGN — supabase-js ships it to every visitor's browser anyway, so there
   is nothing to hide. The real security boundary is Supabase Row Level
   Security (RLS): this site has READ-ONLY access and can never write.
   It is therefore safe to commit and deploy this file (needed so the live
   Netlify site — which builds from Git, no build step — can read the DB).

   NEVER commit a service_role key, database password, or any private secret
   this way. Only the public anon/publishable key belongs here.

   `config.example.js` keeps the PASTE_ANON_KEY_HERE placeholder as documentation.
   ========================================================================= */
window.EFENDI_CONFIG = {
  SUPABASE_URL: 'https://zvsxrfhmfjkbkwcgtbrk.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_9u96Fc9hGdwX_HFv-dECvA_0LuuFt46',
  VENUE_SLUG: 'efendi',
};
