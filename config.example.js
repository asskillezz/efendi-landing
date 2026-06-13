/* =========================================================================
   Efendi site — Supabase connection config (TEMPLATE).

   SETUP: copy this file to `config.js` and paste your anon (publishable) key.
       cp config.example.js config.js   →  then edit SUPABASE_ANON_KEY

   - `config.js` is gitignored (per-environment); `config.example.js` is committed.
   - The anon key is PUBLIC by design — the site only ever READS, and reads are
     protected by Supabase RLS. Never put a service-role key here.
   - If `config.js` is missing or the key is left as the placeholder, the site
     falls back to the built-in MENU object so it never shows an empty menu.
   ========================================================================= */
window.EFENDI_CONFIG = {
  SUPABASE_URL: 'https://zvsxrfhmfjkbkwcgtbrk.supabase.co',
  SUPABASE_ANON_KEY: 'PASTE_ANON_KEY_HERE',
  VENUE_SLUG: 'efendi',
};
