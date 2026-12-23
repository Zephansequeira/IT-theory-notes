// Authentication controller for login.html (Supabase Auth v2).

document.addEventListener("DOMContentLoaded", () => {
  const client = window.supabaseClient;

  // DOM references
  const tabsWrap = document.getElementById("auth-tabs");
  const tabButtons = Array.from(document.querySelectorAll(".auth-tab"));
  const views = {
    signin: document.getElementById("view-signin"),
    signup: document.getElementById("view-signup"),
    forgot: document.getElementById("view-forgot"),
    recovery: document.getElementById("view-recovery"),
    verify: document.getElementById("view-verify"),
    resetSent: document.getElementById("view-reset-sent"),
  };

  const alertBox = document.getElementById("auth-alert");
  const alertText = document.getElementById("auth-alert-text");

  // Sign In elements
  const formSignIn = document.getElementById("form-signin");
  const signInEmail = document.getElementById("signin-email");
  const signInPassword = document.getElementById("signin-password");
  const signInSubmit = document.getElementById("signin-submit");
  const signInResendWrap = document.getElementById("signin-resend-wrap");
  const signInResendBtn = document.getElementById("signin-resend-btn");

  // Sign Up elements
  const formSignUp = document.getElementById("form-signup");
  const signUpUsername = document.getElementById("signup-username");
  const signUpEmail = document.getElementById("signup-email");
  const signUpPassword = document.getElementById("signup-password");
  const signUpConfirm = document.getElementById("signup-confirm");
  const signUpSubmit = document.getElementById("signup-submit");

  // Forgot Password elements
  const formForgot = document.getElementById("form-forgot");
  const forgotEmail = document.getElementById("forgot-email");
  const forgotSubmit = document.getElementById("forgot-submit");

  // Recovery elements
  const formRecovery = document.getElementById("form-recovery");
  const recoveryPassword = document.getElementById("recovery-password");
  const recoveryConfirm = document.getElementById("recovery-confirm");
  const recoverySubmit = document.getElementById("recovery-submit");

  // Verify Code (OTP) elements
  const formVerify = document.getElementById("form-verify");
  const verifyCodeInput = document.getElementById("verify-code");
  const verifyCodeMsg = document.getElementById("verify-code-msg");
  const verifySubmit = document.getElementById("verify-submit");
  const verifyEmailSpan = document.getElementById("verify-email");
  const verifyResendBtn = document.getElementById("verify-resend-btn");

  // Reset Sent element
  const resetSentEmailSpan = document.getElementById("reset-sent-email");

  let activeView = "signin";
  let pendingVerificationEmail = "";
  let pendingOtpType = "email";
  let pendingSignupData = null; // Held ONLY in memory until OTP verification succeeds
  let isFinalizingSignup = false;
  let isRecoveryMode = false;
  let resendTimerId = null;

  const USERNAME_RE = /^[A-Za-z0-9_.-]{3,20}$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const LOGIN_REDIRECT_URL = new URL("login.html", window.location.href).href;

  // ---------- Helpers ----------

  function showAlert(message, type = "error") {
    alertBox.className = `auth-alert auth-alert-${type}`;
    alertText.textContent = message;
    alertBox.hidden = false;
  }

  function clearAlert() {
    alertBox.hidden = true;
    alertText.textContent = "";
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

  function setButtonLoading(btn, loading, loadingLabel) {
    if (!btn) return;
    const label = btn.querySelector(".btn-label");
    const spinner = btn.querySelector(".btn-spinner");
    btn.disabled = loading;
    if (spinner) spinner.hidden = !loading;
    if (label) {
      if (loading && loadingLabel) {
        if (!btn.dataset.defaultLabel) {
          btn.dataset.defaultLabel = label.textContent;
        }
        label.textContent = loadingLabel;
      } else if (!loading && btn.dataset.defaultLabel) {
        label.textContent = btn.dataset.defaultLabel;
      }
    }
  }

  function switchView(viewName, { keepAlert = false } = {}) {
    if (!views[viewName]) return;
    activeView = viewName;

    if (!keepAlert) clearAlert();
    if (viewName !== "signin") signInResendWrap.hidden = true;

    Object.entries(views).forEach(([key, section]) => {
      if (section) section.hidden = key !== viewName;
    });

    const showTabs = viewName === "signin" || viewName === "signup";
    tabsWrap.hidden = !showTabs;
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    const titles = {
      signin: "Log In — IT Theory Notes",
      signup: "Sign Up — IT Theory Notes",
      forgot: "Forgot Password — IT Theory Notes",
      recovery: "Reset Password — IT Theory Notes",
      verify: "Verify Code — IT Theory Notes",
      resetSent: "Check Your Inbox — IT Theory Notes",
    };
    document.title = titles[viewName] || "IT Theory Notes";
  }

  function friendlyAuthError(error) {
    const msg = (error && error.message ? error.message : "").toLowerCase();
    if (msg.includes("invalid login credentials")) {
      return "Incorrect email or password. Please double-check and try again.";
    }
    if (
      msg.includes("token has expired") ||
      (msg.includes("invalid") && msg.includes("token"))
    ) {
      return "That verification code is invalid or expired. Please check the code or click Resend code.";
    }
    if (msg.includes("email not confirmed")) {
      return "Please verify your email address before logging in. Enter the verification code sent to your inbox.";
    }
    if (
      msg.includes("user already registered") ||
      msg.includes("already been registered")
    ) {
      return "An account with this email already exists. Try logging in instead.";
    }
    if (
      msg.includes("profiles_username_lower_key") ||
      msg.includes("duplicate key")
    ) {
      return "That username is already taken. Please choose a different username.";
    }
    if (
      msg.includes("rate limit") ||
      msg.includes("too many requests") ||
      msg.includes("security purposes")
    ) {
      return "Too many attempts right now. Please wait a minute and try again.";
    }
    if (msg.includes("different from the old password") || error?.code === "same_password") {
      return "Your new password must be different from your current password.";
    }
    if (msg.includes("weak password") || msg.includes("password should")) {
      return "Please choose a stronger password that meets all requirements.";
    }
    return error?.message || "Something went wrong. Please try again.";
  }

  function startResendCooldown(btn, seconds = 60) {
    if (!btn) return;
    if (resendTimerId) clearInterval(resendTimerId);
    let remaining = seconds;
    btn.disabled = true;
    btn.textContent = `Resend code in ${remaining}s`;

    resendTimerId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(resendTimerId);
        resendTimerId = null;
        btn.disabled = false;
        btn.textContent = "Resend code";
      } else {
        btn.textContent = `Resend code in ${remaining}s`;
      }
    }, 1000);
  }

  // ---------- Validators ----------

  function validateUsername(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return { valid: false, message: "Username is required." };
    }
    if (trimmed.length < 3) {
      return {
        valid: false,
        message: "Username must be at least 3 characters.",
      };
    }
    if (trimmed.length > 20) {
      return {
        valid: false,
        message: "Username must be 20 characters or fewer.",
      };
    }
    if (!USERNAME_RE.test(trimmed)) {
      return {
        valid: false,
        message:
          "Use only letters, numbers, underscore (_), dot (.), or hyphen (-).",
      };
    }
    return {
      valid: true,
      value: trimmed,
      message: "Username format looks good.",
    };
  }

  const {
    validateEmail,
    evaluatePassword,
    updateStrengthUI,
    validateConfirmPassword,
    requestPasswordReset,
  } = window.PasswordUtils;

  async function checkUsernameAvailability(username) {
    if (!client) return { available: true, skipped: true };
    try {
      const { data, error } = await client.rpc("is_username_available", {
        candidate: username,
      });
      if (error) {
        // Gracefully skip if optional RPC hasn't been created yet
        if (error.code === "PGRST202" || error.code === "42883") {
          return { available: true, skipped: true };
        }
        console.warn("Username availability check failed:", error.message);
        return { available: true, skipped: true };
      }
      return { available: data === true, skipped: false };
    } catch (err) {
      console.warn("Username availability check error:", err);
      return { available: true, skipped: true };
    }
  }

  // ---------- Show / Hide Password Eye Toggles ----------

  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inputId = btn.dataset.togglePassword;
      const input = document.getElementById(inputId);
      if (!input) return;

      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-pressed", showing ? "false" : "true");
      btn.setAttribute(
        "aria-label",
        showing ? "Show password" : "Hide password",
      );

      const eyeIcon = btn.querySelector(".icon-eye");
      const eyeOffIcon = btn.querySelector(".icon-eye-off");
      if (eyeIcon) eyeIcon.hidden = !showing;
      if (eyeOffIcon) eyeOffIcon.hidden = showing;

      input.focus({ preventScroll: true });
    });
  });

  // ---------- Tab & View Switching ----------

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-switch-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.switchView));
  });

  // ---------- Live Field Validation ----------

  const signUpUsernameMsg = document.getElementById("signup-username-msg");
  const signUpEmailMsg = document.getElementById("signup-email-msg");
  const signUpPasswordMsg = document.getElementById("signup-password-msg");
  const signUpConfirmMsg = document.getElementById("signup-confirm-msg");

  signUpUsername.addEventListener("input", () => {
    const res = validateUsername(signUpUsername.value);
    if (!signUpUsername.value.trim()) {
      setFieldState(
        signUpUsername,
        signUpUsernameMsg,
        "neutral",
        "3–20 characters: letters, numbers, underscore (_), dot (.), or hyphen (-).",
      );
    } else if (!res.valid) {
      setFieldState(signUpUsername, signUpUsernameMsg, "error", res.message);
    } else {
      setFieldState(signUpUsername, signUpUsernameMsg, "success", res.message);
    }
  });

  signUpUsername.addEventListener("blur", async () => {
    const res = validateUsername(signUpUsername.value);
    if (!res.valid) return;
    const avail = await checkUsernameAvailability(res.value);
    if (!avail.skipped && !avail.available) {
      setFieldState(
        signUpUsername,
        signUpUsernameMsg,
        "error",
        "That username is already taken. Please choose another.",
      );
    } else if (!avail.skipped && avail.available) {
      setFieldState(
        signUpUsername,
        signUpUsernameMsg,
        "success",
        `@${res.value} is available.`,
      );
    }
  });

  signUpEmail.addEventListener("blur", () => {
    if (!signUpEmail.value.trim()) return;
    const res = validateEmail(signUpEmail.value);
    setFieldState(
      signUpEmail,
      signUpEmailMsg,
      res.valid ? "success" : "error",
      res.message,
    );
  });

  signUpPassword.addEventListener("input", () => {
    const result = updateStrengthUI(
      signUpPassword.value,
      "signup-strength",
      "signup-strength-label",
      "signup-strength-rules",
    );
    if (signUpPassword.value.length > 0 && result.isStrong) {
      setFieldState(
        signUpPassword,
        signUpPasswordMsg,
        "success",
        "Strong password.",
      );
    } else if (
      signUpPasswordMsg.classList.contains("is-error") &&
      result.isStrong
    ) {
      setFieldState(signUpPassword, signUpPasswordMsg, "neutral", "");
    } else if (
      signUpPasswordMsg.classList.contains("is-success") &&
      !result.isStrong
    ) {
      setFieldState(signUpPassword, signUpPasswordMsg, "neutral", "");
    }

    if (signUpConfirm.value.length > 0) {
      const cRes = validateConfirmPassword(
        signUpPassword.value,
        signUpConfirm.value,
      );
      setFieldState(
        signUpConfirm,
        signUpConfirmMsg,
        cRes.valid ? "success" : "error",
        cRes.message,
      );
    }
  });

  signUpConfirm.addEventListener("input", () => {
    if (!signUpConfirm.value) {
      setFieldState(signUpConfirm, signUpConfirmMsg, "neutral", "");
      return;
    }
    const res = validateConfirmPassword(
      signUpPassword.value,
      signUpConfirm.value,
    );
    setFieldState(
      signUpConfirm,
      signUpConfirmMsg,
      res.valid ? "success" : "error",
      res.message,
    );
  });

  // Recovery live password meter + confirm check
  const recoveryPasswordMsg = document.getElementById("recovery-password-msg");
  const recoveryConfirmMsg = document.getElementById("recovery-confirm-msg");

  recoveryPassword.addEventListener("input", () => {
    const result = updateStrengthUI(
      recoveryPassword.value,
      "recovery-strength",
      "recovery-strength-label",
      "recovery-strength-rules",
    );
    if (recoveryPassword.value.length > 0 && result.isStrong) {
      setFieldState(
        recoveryPassword,
        recoveryPasswordMsg,
        "success",
        "Strong password.",
      );
    } else if (!result.isStrong) {
      setFieldState(recoveryPassword, recoveryPasswordMsg, "neutral", "");
    }

    if (recoveryConfirm.value.length > 0) {
      const cRes = validateConfirmPassword(
        recoveryPassword.value,
        recoveryConfirm.value,
      );
      setFieldState(
        recoveryConfirm,
        recoveryConfirmMsg,
        cRes.valid ? "success" : "error",
        cRes.message,
      );
    }
  });

  recoveryConfirm.addEventListener("input", () => {
    if (!recoveryConfirm.value) {
      setFieldState(recoveryConfirm, recoveryConfirmMsg, "neutral", "");
      return;
    }
    const res = validateConfirmPassword(
      recoveryPassword.value,
      recoveryConfirm.value,
    );
    setFieldState(
      recoveryConfirm,
      recoveryConfirmMsg,
      res.valid ? "success" : "error",
      res.message,
    );
  });

  // ---------- Resend Verification Code (Magic Link OTP template) ----------

  async function handleResendVerification(buttonEl) {
    if (!client) {
      showAlert("Authentication service is unavailable right now.");
      return;
    }
    const targetEmail = (pendingVerificationEmail || signInEmail.value || "")
      .trim()
      .toLowerCase();
    if (!EMAIL_RE.test(targetEmail)) {
      showAlert(
        "Enter a valid email address above so we can resend the verification code.",
      );
      return;
    }

    buttonEl.disabled = true;
    const otpOptions = pendingSignupData
      ? {
          shouldCreateUser: true,
          data: { username: pendingSignupData.username },
        }
      : { shouldCreateUser: false };

    const { error } = await client.auth.signInWithOtp({
      email: targetEmail,
      options: otpOptions,
    });

    if (error) {
      buttonEl.disabled = false;
      showAlert(friendlyAuthError(error));
      return;
    }

    pendingOtpType = "email";
    showAlert(`A new verification code was sent to ${targetEmail}.`, "info");
    startResendCooldown(buttonEl, 60);
  }

  signInResendBtn.addEventListener("click", async () => {
    await handleResendVerification(signInResendBtn);
    const targetEmail = (pendingVerificationEmail || signInEmail.value || "")
      .trim()
      .toLowerCase();
    if (EMAIL_RE.test(targetEmail)) {
      pendingVerificationEmail = targetEmail;
      verifyEmailSpan.textContent = targetEmail;
      verifyCodeInput.value = "";
      setFieldState(verifyCodeInput, verifyCodeMsg, "neutral", "");
      switchView("verify", { keepAlert: true });
      startResendCooldown(verifyResendBtn, 60);
    }
  });
  verifyResendBtn.addEventListener("click", () =>
    handleResendVerification(verifyResendBtn),
  );

  // Keep OTP input strictly numeric (max 10 digits)
  verifyCodeInput.addEventListener("input", () => {
    verifyCodeInput.value = verifyCodeInput.value
      .replace(/\D/g, "")
      .slice(0, 10);
    if (
      verifyCodeMsg.classList.contains("is-error") &&
      verifyCodeInput.value.length >= 6
    ) {
      setFieldState(verifyCodeInput, verifyCodeMsg, "neutral", "");
    }
  });

  // ---------- Verify OTP Submit ----------

  formVerify.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAlert();

    const code = verifyCodeInput.value.replace(/\D/g, "");
    if (code.length < 6 || code.length > 10) {
      setFieldState(
        verifyCodeInput,
        verifyCodeMsg,
        "error",
        "Please enter the full verification code from your email.",
      );
      verifyCodeInput.focus();
      return;
    }

    if (!pendingVerificationEmail) {
      showAlert(
        "Missing email address for verification. Please try signing up or logging in again.",
      );
      return;
    }

    if (!client) {
      showAlert("Could not connect to Supabase. Please refresh and try again.");
      return;
    }

    setButtonLoading(verifySubmit, true, "Verifying...");
    // Prevent onAuthStateChange('SIGNED_IN') from redirecting before password is saved
    isFinalizingSignup = Boolean(pendingSignupData);

    const { error } = await client.auth.verifyOtp({
      email: pendingVerificationEmail,
      token: code,
      type: pendingOtpType,
    });

    if (error) {
      isFinalizingSignup = false;
      setButtonLoading(verifySubmit, false);
      setFieldState(
        verifyCodeInput,
        verifyCodeMsg,
        "error",
        "Invalid or expired code.",
      );
      showAlert(friendlyAuthError(error));
      return;
    }

    // OTP is verified! NOW save the password & final username to Supabase Auth.
    if (pendingSignupData) {
      const { password: finalPassword, username: finalUsername } =
        pendingSignupData;
      pendingSignupData = null;

      setButtonLoading(verifySubmit, true, "Finishing account...");
      const { error: updateErr } = await client.auth.updateUser({
        password: finalPassword,
        data: { username: finalUsername },
      });

      isFinalizingSignup = false;

      if (updateErr) {
        setButtonLoading(verifySubmit, false);
        showAlert(
          `Your email was verified, but we couldn't save your password: ${friendlyAuthError(updateErr)} Please use Forgot Password to set one.`,
        );
        return;
      }
    } else {
      isFinalizingSignup = false;
    }

    setFieldState(verifyCodeInput, verifyCodeMsg, "success", "Email verified!");
    showAlert(
      "Your account is verified and ready! Taking you to IT Theory Notes…",
      "success",
    );
    setTimeout(() => {
      window.location.replace("index.html");
    }, 800);
  });

  // ---------- Sign In Submit ----------

  formSignIn.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAlert();
    signInResendWrap.hidden = true;

    const emailMsg = document.getElementById("signin-email-msg");
    const passwordMsg = document.getElementById("signin-password-msg");

    const emailRes = validateEmail(signInEmail.value);
    const pwdValid = signInPassword.value.length > 0;

    setFieldState(
      signInEmail,
      emailMsg,
      emailRes.valid ? "neutral" : "error",
      emailRes.message,
    );
    setFieldState(
      signInPassword,
      passwordMsg,
      pwdValid ? "neutral" : "error",
      pwdValid ? "" : "Password is required.",
    );

    if (!emailRes.valid || !pwdValid) return;
    if (!client) {
      showAlert("Could not connect to Supabase. Please refresh and try again.");
      return;
    }

    setButtonLoading(signInSubmit, true, "Logging in...");

    const { error } = await client.auth.signInWithPassword({
      email: emailRes.value,
      password: signInPassword.value,
    });

    if (error) {
      setButtonLoading(signInSubmit, false);
      showAlert(friendlyAuthError(error));
      if ((error.message || "").toLowerCase().includes("email not confirmed")) {
        pendingVerificationEmail = emailRes.value;
        pendingOtpType = "email";
        pendingSignupData = null;
        signInResendWrap.hidden = false;
      }
      return;
    }

    window.location.replace("index.html");
  });

  // ---------- Sign Up Submit ----------

  formSignUp.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAlert();

    const userRes = validateUsername(signUpUsername.value);
    const emailRes = validateEmail(signUpEmail.value);
    const pwdStrength = evaluatePassword(signUpPassword.value);
    const confirmRes = validateConfirmPassword(
      signUpPassword.value,
      signUpConfirm.value,
    );

    setFieldState(
      signUpUsername,
      signUpUsernameMsg,
      userRes.valid ? "success" : "error",
      userRes.message,
    );
    setFieldState(
      signUpEmail,
      signUpEmailMsg,
      emailRes.valid ? "neutral" : "error",
      emailRes.message,
    );
    setFieldState(
      signUpPassword,
      signUpPasswordMsg,
      pwdStrength.isStrong ? "success" : "error",
      pwdStrength.isStrong
        ? "Strong password."
        : "Password must meet all 5 strength requirements above.",
    );
    setFieldState(
      signUpConfirm,
      signUpConfirmMsg,
      confirmRes.valid ? "success" : "error",
      confirmRes.message,
    );

    if (
      !userRes.valid ||
      !emailRes.valid ||
      !pwdStrength.isStrong ||
      !confirmRes.valid
    ) {
      return;
    }
    if (!client) {
      showAlert("Could not connect to Supabase. Please refresh and try again.");
      return;
    }

    setButtonLoading(signUpSubmit, true, "Sending code...");

    // Check username availability first (safe RPC)
    const avail = await checkUsernameAvailability(userRes.value);
    if (!avail.skipped && !avail.available) {
      setButtonLoading(signUpSubmit, false);
      setFieldState(
        signUpUsername,
        signUpUsernameMsg,
        "error",
        "That username is already taken. Please choose another.",
      );
      signUpUsername.focus();
      return;
    }

    // OTP-first flow: send verification code WITHOUT saving the password yet.
    // Password & username are finalized in verifyOtp -> updateUser ONLY after code matches.
    const { error } = await client.auth.signInWithOtp({
      email: emailRes.value,
      options: {
        shouldCreateUser: true,
        data: { username: userRes.value },
      },
    });

    setButtonLoading(signUpSubmit, false);

    if (error) {
      showAlert(friendlyAuthError(error));
      return;
    }

    // Hold signup details in memory until verification code is entered
    pendingSignupData = {
      email: emailRes.value,
      username: userRes.value,
      password: signUpPassword.value,
    };
    pendingVerificationEmail = emailRes.value;
    pendingOtpType = "email";

    verifyEmailSpan.textContent = emailRes.value;
    verifyCodeInput.value = "";
    setFieldState(verifyCodeInput, verifyCodeMsg, "neutral", "");
    switchView("verify");
    verifyCodeInput.focus();
    startResendCooldown(verifyResendBtn, 60);
  });

  // ---------- Forgot Password Submit ----------

  formForgot.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAlert();

    const forgotMsg = document.getElementById("forgot-email-msg");
    const emailRes = validateEmail(forgotEmail.value);
    setFieldState(
      forgotEmail,
      forgotMsg,
      emailRes.valid ? "neutral" : "error",
      emailRes.message,
    );
    if (!emailRes.valid) return;

    setButtonLoading(forgotSubmit, true, "Sending link...");
    const result = await requestPasswordReset(client, emailRes.value);
    setButtonLoading(forgotSubmit, false);

    if (!result.ok) {
      showAlert(result.message);
      return;
    }

    // Neutral message to avoid leaking whether an email exists
    resetSentEmailSpan.textContent = result.email;
    switchView("resetSent");
  });

  // ---------- Reset Password (Recovery) Submit ----------

  formRecovery.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAlert();

    const pwdStrength = evaluatePassword(recoveryPassword.value);
    const confirmRes = validateConfirmPassword(
      recoveryPassword.value,
      recoveryConfirm.value,
    );

    setFieldState(
      recoveryPassword,
      recoveryPasswordMsg,
      pwdStrength.isStrong ? "success" : "error",
      pwdStrength.isStrong
        ? "Strong password."
        : "Password must meet all 5 strength requirements above.",
    );
    setFieldState(
      recoveryConfirm,
      recoveryConfirmMsg,
      confirmRes.valid ? "success" : "error",
      confirmRes.message,
    );

    if (!pwdStrength.isStrong || !confirmRes.valid) return;
    if (!client) {
      showAlert("Could not connect to Supabase. Please refresh and try again.");
      return;
    }

    setButtonLoading(recoverySubmit, true, "Updating password...");

    const { error } = await client.auth.updateUser({
      password: recoveryPassword.value,
    });

    setButtonLoading(recoverySubmit, false);

    if (error) {
      showAlert(friendlyAuthError(error));
      return;
    }

    isRecoveryMode = false;
    showAlert(
      "Your password has been updated! Redirecting to your dashboard…",
      "success",
    );
    setTimeout(() => {
      window.location.replace("index.html");
    }, 1200);
  });

  // ---------- Initial Auth State & Callback Handling ----------

  const hashParams = new URLSearchParams(
    window.location.hash.replace(/^#/, ""),
  );
  const queryParams = new URLSearchParams(window.location.search);

  // Detect recovery flow immediately from URL hash or query
  if (
    hashParams.get("type") === "recovery" ||
    queryParams.get("type") === "recovery"
  ) {
    isRecoveryMode = true;
    switchView("recovery");
  } else if (hashParams.get("error_description")) {
    showAlert(hashParams.get("error_description"));
  } else if (window.location.hash === "#signup") {
    switchView("signup");
  } else if (window.location.hash === "#forgot") {
    switchView("forgot");
  }

  if (client) {
    client.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        isRecoveryMode = true;
        clearAlert();
        switchView("recovery");
      } else if (
        event === "SIGNED_IN" &&
        session &&
        !isRecoveryMode &&
        !isFinalizingSignup
      ) {
        if (hashParams.get("type") === "signup") {
          showAlert(
            "Email verified! Taking you to IT Theory Notes…",
            "success",
          );
          setTimeout(() => window.location.replace("index.html"), 900);
        } else {
          window.location.replace("index.html");
        }
      }
    });

    // If user is already logged in (and not resetting password), send straight to dashboard
    client.auth.getSession().then(({ data }) => {
      if (
        data &&
        data.session &&
        !isRecoveryMode &&
        activeView !== "recovery"
      ) {
        window.location.replace("index.html");
      }
    });
  } else {
    showAlert(
      "Unable to initialize authentication. Please check your connection and refresh.",
    );
  }
});
