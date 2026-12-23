// Profile settings page controller (UI-only for name & password updates; live Supabase auth guard + Sign out).

document.addEventListener("DOMContentLoaded", async () => {
  const client = window.supabaseClient;
  const mainEl = document.getElementById("settings-main");
  const viewSettings = document.getElementById("view-settings");
  const viewReset = document.getElementById("view-reset-password");
  const userPill = document.getElementById("settings-user-pill");

  // Profile info elements
  const memberSinceEl = document.getElementById("settings-member-since");
  const formProfile = document.getElementById("form-profile");
  const nameInput = document.getElementById("profile-name");
  const emailInput = document.getElementById("profile-email");
  const verifiedBadge = document.getElementById("email-verified-badge");
  const saveNameBtn = document.getElementById("profile-save-btn");
  const profileNotice = document.getElementById("profile-notice");

  // Password elements
  const passwordActions = document.getElementById("password-actions");
  const openChangePwdBtn = document.getElementById("btn-open-change-password");
  const openResetPwdBtn = document.getElementById("btn-open-reset-password");
  const formChangePwd = document.getElementById("form-change-password");
  const currentPwdInput = document.getElementById("current-password");
  const newPwdInput = document.getElementById("new-password");
  const newPwdMsg = document.getElementById("new-password-msg");
  const confirmPwdInput = document.getElementById("confirm-new-password");
  const confirmPwdMsg = document.getElementById("confirm-new-password-msg");
  const updatePwdBtn = document.getElementById("btn-update-password");
  const cancelPwdBtn = document.getElementById("btn-cancel-password");
  const passwordNotice = document.getElementById("password-notice");
  const passwordStatusNotice = document.getElementById("password-status-notice");

  const {
    evaluatePassword,
    updateStrengthUI,
    validateConfirmPassword,
    requestPasswordReset,
  } = window.PasswordUtils;

  // Reset password view elements
  const formResetPwd = document.getElementById("form-reset-password");
  const resetEmailInput = document.getElementById("reset-email");
  const sendResetBtn = document.getElementById("btn-send-reset");
  const resetNotice = document.getElementById("reset-notice");
  const resetBackBtn = document.getElementById("btn-reset-back");

  // Sign out
  const signOutBtn = document.getElementById("btn-signout");

  let originalName = "";
  let currentUserId = "";
  let currentUserEmail = "";
  const USERNAME_RE = /^[A-Za-z0-9_.-]{3,20}$/;

  function redirectToLogin() {
    window.location.replace("login.html");
  }

  function revealPage() {
    document.body.classList.remove("auth-pending");
  }

  function showNotice(el, message, variant = "info") {
    if (!el) return;
    el.textContent = message;
    el.classList.remove("is-error", "is-success");
    if (variant === "error" || variant === true) {
      el.classList.add("is-error");
    } else if (variant === "success") {
      el.classList.add("is-success");
    }
    el.hidden = false;
  }

  function clearNotice(el) {
    if (!el) return;
    el.textContent = "";
    el.classList.remove("is-error", "is-success");
    el.hidden = true;
  }

  function setFieldState(inputEl, msgEl, state, message = "") {
    if (!inputEl || !msgEl) return;
    inputEl.classList.remove("is-invalid", "is-valid");
    msgEl.classList.remove("is-error", "is-success");

    if (state === "error") {
      inputEl.classList.add("is-invalid");
      msgEl.classList.add("is-error");
      inputEl.setAttribute("aria-invalid", "true");
    } else if (state === "success") {
      inputEl.classList.add("is-valid");
      msgEl.classList.add("is-success");
      inputEl.setAttribute("aria-invalid", "false");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
    msgEl.textContent = message;
  }

  function resetChangePasswordUI() {
    formChangePwd.reset();
    clearNotice(passwordNotice);
    updateStrengthUI(
      "",
      "settings-strength",
      "settings-strength-label",
      "settings-strength-rules"
    );
    setFieldState(newPwdInput, newPwdMsg, "neutral", "");
    setFieldState(confirmPwdInput, confirmPwdMsg, "neutral", "");
    syncUpdatePasswordState();
  }

  function formatMemberDate(isoString) {
    if (!isoString) return "—";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function syncSaveNameState() {
    const current = nameInput.value.trim();
    const changed = current.length > 0 && current !== originalName;
    saveNameBtn.disabled = !changed;
  }

  function syncUpdatePasswordState() {
    const allFilled =
      currentPwdInput.value.length > 0 &&
      newPwdInput.value.length > 0 &&
      confirmPwdInput.value.length > 0;
    updatePwdBtn.disabled = !allFilled;
  }

  function showResetView(show) {
    viewSettings.hidden = show;
    viewReset.hidden = !show;
    mainEl.classList.toggle("is-reset-view", show);
    document.title = show
      ? "Reset password — IT Theory Notes"
      : "Profile settings — IT Theory Notes";
    clearNotice(resetNotice);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Auth Guard & Populate User Details ----------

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

    revealPage();

    const { data: userData, error: userError } = await client.auth.getUser();
    if (userError || !userData || !userData.user) {
      await client.auth.signOut();
      redirectToLogin();
      return;
    }

    const user = userData.user;
    currentUserId = user.id;
    currentUserEmail = user.email || "";
    let displayName = (user.user_metadata && user.user_metadata.username) || "";
    let memberSince = user.created_at;

    const { data: profile } = await client
      .from("profiles")
      .select("username, created_at")
      .eq("id", user.id)
      .maybeSingle();

    if (profile) {
      if (profile.username) displayName = profile.username;
      if (profile.created_at) memberSince = profile.created_at;
    }

    originalName = displayName;
    nameInput.value = displayName;
    emailInput.value = user.email || "";
    resetEmailInput.value = user.email || "";
    memberSinceEl.textContent = formatMemberDate(memberSince);

    if (user.email_confirmed_at) {
      verifiedBadge.hidden = false;
    }

    if (userPill) {
      userPill.textContent = displayName ? `@${displayName}` : user.email || "";
      userPill.hidden = false;
    }

    syncSaveNameState();

    client.auth.onAuthStateChange((event, nextSession) => {
      if (event === "SIGNED_OUT" || !nextSession) {
        redirectToLogin();
      }
    });
  } catch (err) {
    console.error("Settings auth check failed:", err);
    redirectToLogin();
    return;
  }

  // ---------- Eye Toggles (Current / New / Confirm Password) ----------

  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.togglePassword);
      if (!input) return;

      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-pressed", showing ? "false" : "true");

      const baseLabel = (btn.getAttribute("aria-label") || "Show password").replace(
        /^(Show|Hide)\s+/i,
        ""
      );
      btn.setAttribute("aria-label", `${showing ? "Show" : "Hide"} ${baseLabel}`);

      const eyeIcon = btn.querySelector(".icon-eye");
      const eyeOffIcon = btn.querySelector(".icon-eye-off");
      if (eyeIcon) eyeIcon.hidden = !showing;
      if (eyeOffIcon) eyeOffIcon.hidden = showing;

      input.focus({ preventScroll: true });
    });
  });

  // ---------- Personal Information (Connected to Supabase) ----------

  nameInput.addEventListener("input", () => {
    clearNotice(profileNotice);
    syncSaveNameState();
  });

  formProfile.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (saveNameBtn.disabled) return;
    clearNotice(profileNotice);

    const newName = nameInput.value.trim();
    if (newName.length < 3) {
      showNotice(profileNotice, "Username must be at least 3 characters.", "error");
      nameInput.focus();
      return;
    }
    if (newName.length > 20) {
      showNotice(profileNotice, "Username must be 20 characters or fewer.", "error");
      nameInput.focus();
      return;
    }
    if (!USERNAME_RE.test(newName)) {
      showNotice(
        profileNotice,
        "Use only letters, numbers, underscore (_), dot (.), or hyphen (-).",
        "error"
      );
      nameInput.focus();
      return;
    }

    if (!currentUserId) {
      showNotice(profileNotice, "Session missing. Please refresh and try again.", "error");
      return;
    }

    saveNameBtn.disabled = true;
    saveNameBtn.textContent = "Saving…";

    try {
      // Check availability only when changing to a different case-insensitive username
      if (newName.toLowerCase() !== originalName.toLowerCase()) {
        const { data: available, error: availErr } = await client.rpc(
          "is_username_available",
          { candidate: newName }
        );
        if (!availErr && available === false) {
          showNotice(
            profileNotice,
            "That username is already taken. Please choose another.",
            "error"
          );
          nameInput.focus();
          saveNameBtn.textContent = "Save changes";
          syncSaveNameState();
          return;
        }
      }

      // Update public.profiles (profiles_set_updated_at trigger updates updated_at automatically)
      const { error: profileErr } = await client
        .from("profiles")
        .update({ username: newName })
        .eq("id", currentUserId);

      if (profileErr) {
        const msg = (profileErr.message || "").toLowerCase();
        if (
          profileErr.code === "23505" ||
          msg.includes("profiles_username_lower_key") ||
          msg.includes("duplicate key")
        ) {
          showNotice(
            profileNotice,
            "That username is already taken. Please choose another.",
            "error"
          );
        } else {
          showNotice(
            profileNotice,
            profileErr.message || "Could not update username. Please try again.",
            "error"
          );
        }
        saveNameBtn.textContent = "Save changes";
        syncSaveNameState();
        return;
      }

      // Keep auth.users metadata in sync with public.profiles
      const { error: metaErr } = await client.auth.updateUser({
        data: { username: newName },
      });
      if (metaErr) {
        console.warn("Auth metadata username sync warning:", metaErr.message);
      }

      originalName = newName;
      nameInput.value = newName;
      if (userPill) {
        userPill.textContent = `@${newName}`;
      }

      saveNameBtn.textContent = "Save changes";
      syncSaveNameState();
      showNotice(profileNotice, "Username updated successfully!", "success");
    } catch (err) {
      console.error("Username update failed:", err);
      saveNameBtn.textContent = "Save changes";
      syncSaveNameState();
      showNotice(profileNotice, "Could not update username. Please try again.", "error");
    }
  });

  // ---------- Change Password (Connected to Supabase) ----------

  openChangePwdBtn.addEventListener("click", () => {
    passwordActions.hidden = true;
    clearNotice(passwordStatusNotice);
    formChangePwd.hidden = false;
    clearNotice(passwordNotice);
    syncUpdatePasswordState();
    currentPwdInput.focus();
  });

  cancelPwdBtn.addEventListener("click", () => {
    resetChangePasswordUI();
    formChangePwd.hidden = true;
    passwordActions.hidden = false;
  });

  currentPwdInput.addEventListener("input", () => {
    clearNotice(passwordNotice);
    syncUpdatePasswordState();
  });

  newPwdInput.addEventListener("input", () => {
    clearNotice(passwordNotice);
    const result = updateStrengthUI(
      newPwdInput.value,
      "settings-strength",
      "settings-strength-label",
      "settings-strength-rules"
    );

    if (newPwdInput.value.length > 0 && result.isStrong) {
      setFieldState(newPwdInput, newPwdMsg, "success", "Strong password.");
    } else if (newPwdMsg.classList.contains("is-error") && result.isStrong) {
      setFieldState(newPwdInput, newPwdMsg, "neutral", "");
    } else if (newPwdMsg.classList.contains("is-success") && !result.isStrong) {
      setFieldState(newPwdInput, newPwdMsg, "neutral", "");
    }

    if (confirmPwdInput.value.length > 0) {
      const cRes = validateConfirmPassword(newPwdInput.value, confirmPwdInput.value);
      setFieldState(
        confirmPwdInput,
        confirmPwdMsg,
        cRes.valid ? "success" : "error",
        cRes.message
      );
    }

    syncUpdatePasswordState();
  });

  confirmPwdInput.addEventListener("input", () => {
    clearNotice(passwordNotice);
    if (!confirmPwdInput.value) {
      setFieldState(confirmPwdInput, confirmPwdMsg, "neutral", "");
    } else {
      const res = validateConfirmPassword(newPwdInput.value, confirmPwdInput.value);
      setFieldState(
        confirmPwdInput,
        confirmPwdMsg,
        res.valid ? "success" : "error",
        res.message
      );
    }
    syncUpdatePasswordState();
  });

  formChangePwd.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (updatePwdBtn.disabled) return;
    clearNotice(passwordNotice);
    clearNotice(passwordStatusNotice);

    const currentPwd = currentPwdInput.value;
    const newPwd = newPwdInput.value;
    const confirmPwd = confirmPwdInput.value;

    const pwdStrength = evaluatePassword(newPwd);
    const confirmRes = validateConfirmPassword(newPwd, confirmPwd);

    setFieldState(
      newPwdInput,
      newPwdMsg,
      pwdStrength.isStrong ? "success" : "error",
      pwdStrength.isStrong
        ? "Strong password."
        : "Password must meet all 5 strength requirements above."
    );
    setFieldState(
      confirmPwdInput,
      confirmPwdMsg,
      confirmRes.valid ? "success" : "error",
      confirmRes.message
    );

    if (!pwdStrength.isStrong || !confirmRes.valid) return;

    if (newPwd === currentPwd) {
      showNotice(
        passwordNotice,
        "Your new password must be different from your current password.",
        "error"
      );
      newPwdInput.focus();
      return;
    }

    if (!currentUserEmail) {
      showNotice(passwordNotice, "Session missing. Please refresh and try again.", "error");
      return;
    }

    updatePwdBtn.disabled = true;
    updatePwdBtn.textContent = "Updating…";
    cancelPwdBtn.disabled = true;

    try {
      // 1. Verify current password against Supabase Auth
      const { error: verifyErr } = await client.auth.signInWithPassword({
        email: currentUserEmail,
        password: currentPwd,
      });

      if (verifyErr) {
        updatePwdBtn.textContent = "Update password";
        cancelPwdBtn.disabled = false;
        syncUpdatePasswordState();
        showNotice(passwordNotice, "Current password is incorrect.", "error");
        currentPwdInput.focus();
        return;
      }

      // 2. Update to the new strong password
      const { error: updateErr } = await client.auth.updateUser({
        password: newPwd,
      });

      if (updateErr) {
        const msg = (updateErr.message || "").toLowerCase();
        updatePwdBtn.textContent = "Update password";
        cancelPwdBtn.disabled = false;
        syncUpdatePasswordState();
        if (
          msg.includes("different from the old password") ||
          updateErr.code === "same_password"
        ) {
          showNotice(
            passwordNotice,
            "Your new password must be different from your current password.",
            "error"
          );
        } else if (msg.includes("weak password") || msg.includes("password should")) {
          showNotice(
            passwordNotice,
            "Please choose a stronger password that meets all requirements.",
            "error"
          );
        } else {
          showNotice(
            passwordNotice,
            updateErr.message || "Could not update password. Please try again.",
            "error"
          );
        }
        return;
      }

      // 3. Reset & collapse cleanly with a green confirmation banner
      updatePwdBtn.textContent = "Update password";
      cancelPwdBtn.disabled = false;
      resetChangePasswordUI();
      formChangePwd.hidden = true;
      passwordActions.hidden = false;
      showNotice(passwordStatusNotice, "Password updated successfully!", "success");
    } catch (err) {
      console.error("Password update failed:", err);
      updatePwdBtn.textContent = "Update password";
      cancelPwdBtn.disabled = false;
      syncUpdatePasswordState();
      showNotice(passwordNotice, "Could not update password. Please try again.", "error");
    }
  });

  // ---------- Forgot Current Password -> Reset View (Shared Supabase Logic) ----------

  openResetPwdBtn.addEventListener("click", () => {
    showResetView(true);
    resetEmailInput.focus();
  });

  resetBackBtn.addEventListener("click", () => {
    showResetView(false);
  });

  formResetPwd.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearNotice(resetNotice);

    sendResetBtn.disabled = true;
    sendResetBtn.textContent = "Sending link…";

    try {
      const result = await requestPasswordReset(client, resetEmailInput.value);

      if (!result.ok) {
        showNotice(resetNotice, result.message, "error");
        return;
      }

      showNotice(
        resetNotice,
        `If an account exists for ${result.email}, we've sent a password reset link. Click it to choose a new password.`,
        "success"
      );
    } catch (err) {
      console.error("Password reset request failed:", err);
      showNotice(resetNotice, "Could not send reset link. Please try again.", "error");
    } finally {
      sendResetBtn.disabled = false;
      sendResetBtn.textContent = "Send reset link";
    }
  });

  // ---------- Sign Out (Fully Wired to Supabase) ----------

  signOutBtn.addEventListener("click", async () => {
    signOutBtn.disabled = true;
    signOutBtn.textContent = "Signing out…";
    await client.auth.signOut();
    redirectToLogin();
  });
});
