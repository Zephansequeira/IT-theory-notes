// Shared Supabase client initializer for all pages.
// Expects @supabase/supabase-js CDN script and supabase/supabase-config.js to be loaded first.

(function () {
  if (window.supabaseClient) return;

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error(
      "Supabase JS library not loaded. Make sure @supabase/supabase-js is included before javascript/supabase-client.js."
    );
    return;
  }

  if (
    typeof SUPABASE_URL === "undefined" ||
    typeof SUPABASE_PUBLISHABLE_KEY === "undefined"
  ) {
    console.error(
      "Supabase config missing. Make sure supabase/supabase-config.js is included before javascript/supabase-client.js."
    );
    return;
  }

  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    }
  );
})();
