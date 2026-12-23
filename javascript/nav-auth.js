// Auth guard and header user controls for protected pages (index.html).
// Requires @supabase/supabase-js CDN, supabase/supabase-config.js, and javascript/supabase-client.js.

document.addEventListener("DOMContentLoaded", async () => {
  // If a password recovery link ever falls back to index.html (Site URL),
  // forward straight to login.html keeping the hash/query tokens intact.
  if (
    window.location.hash.includes("type=recovery") ||
    window.location.search.includes("type=recovery")
  ) {
    window.location.replace(
      "login.html" + window.location.search + window.location.hash
    );
    return;
  }

  const client = window.supabaseClient;
  const userPill = document.getElementById("auth-user-pill");
  const settingsLink = document.getElementById("auth-settings-link");
  const logoutBtn = document.getElementById("auth-logout-btn");

  function redirectToLogin() {
    window.location.replace("login.html");
  }

  function revealPage() {
    document.body.classList.remove("auth-pending");
  }

  if (!client) {
    console.error("Supabase client unavailable — redirecting to login.");
    redirectToLogin();
    return;
  }

  try {
    const {
      data: { session },
      error: sessionError,
    } = await client.auth.getSession();

    if (sessionError || !session) {
      redirectToLogin();
      return;
    }

    // Unlock the UI immediately for valid cached session
    revealPage();

    // Populate @username from metadata right away while verifying with server
    let displayName =
      (session.user &&
        session.user.user_metadata &&
        session.user.user_metadata.username) ||
      "";

    if (userPill) {
      userPill.textContent = displayName ? `@${displayName}` : session.user.email;
      userPill.hidden = false;
    }
    if (settingsLink) {
      settingsLink.hidden = false;
    }
    if (logoutBtn) {
      logoutBtn.hidden = false;
    }

    // Validate token with Supabase Auth and load latest username from public.profiles
    const { data: userData, error: userError } = await client.auth.getUser();
    if (userError || !userData || !userData.user) {
      await client.auth.signOut();
      redirectToLogin();
      return;
    }

    const { data: profile } = await client
      .from("profiles")
      .select("username")
      .eq("id", userData.user.id)
      .maybeSingle();

    if (profile && profile.username) {
      displayName = profile.username;
      if (userPill) {
        userPill.textContent = `@${displayName}`;
      }
    }

    // Keep session synchronized across tabs
    client.auth.onAuthStateChange((event, nextSession) => {
      if (event === "SIGNED_OUT" || !nextSession) {
        redirectToLogin();
      }
    });

    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        logoutBtn.disabled = true;
        logoutBtn.textContent = "Logging out…";
        await client.auth.signOut();
        redirectToLogin();
      });
    }
  } catch (err) {
    console.error("Auth check failed:", err);
    redirectToLogin();
  }
});
