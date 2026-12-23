// Shared password strength evaluation, meter UI updater, and confirm-password validator.
// Used by both Sign Up / Recovery (login.html) and Change Password (settings.html).

(function () {
  function evaluatePassword(password) {
    const value = String(password || "");
    const rules = {
      length: value.length >= 8,
      upper: /[A-Z]/.test(value),
      lower: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      special: /[^A-Za-z0-9\s]/.test(value),
    };
    const metCount = Object.values(rules).filter(Boolean).length;
    const isStrong = metCount === 5;

    let level = "none";
    let label = "";
    let filled = 0;

    if (value.length > 0) {
      if (metCount <= 2) {
        level = "weak";
        label = "Weak";
        filled = 1;
      } else if (metCount === 3) {
        level = "fair";
        label = "Fair";
        filled = 2;
      } else if (metCount === 4) {
        level = "good";
        label = "Good";
        filled = 3;
      } else {
        level = "strong";
        label = "Strong";
        filled = 4;
      }
    }

    return { rules, metCount, isStrong, level, label, filled };
  }

  function updateStrengthUI(password, containerId, labelId, rulesListId) {
    const container = document.getElementById(containerId);
    const labelEl = document.getElementById(labelId);
    const rulesList = document.getElementById(rulesListId);
    const result = evaluatePassword(password);
    if (!container || !labelEl || !rulesList) return result;

    container.dataset.level = result.level;
    labelEl.textContent = result.label;

    const segs = Array.from(container.querySelectorAll(".strength-seg"));
    segs.forEach((seg, idx) => {
      seg.classList.toggle("filled", idx < result.filled);
    });

    Object.entries(result.rules).forEach(([ruleKey, met]) => {
      const li = rulesList.querySelector(`[data-rule="${ruleKey}"]`);
      if (li) li.classList.toggle("met", met);
    });

    return result;
  }

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateEmail(value) {
    const trimmed = String(value || "").trim().toLowerCase();
    if (!trimmed) {
      return { valid: false, message: "Email address is required." };
    }
    if (!EMAIL_RE.test(trimmed)) {
      return { valid: false, message: "Enter a valid email address." };
    }
    return { valid: true, value: trimmed, message: "" };
  }

  async function requestPasswordReset(client, rawEmail) {
    const emailRes = validateEmail(rawEmail);
    if (!emailRes.valid) {
      return { ok: false, fieldError: true, message: emailRes.message };
    }
    if (!client) {
      return {
        ok: false,
        message: "Could not connect to Supabase. Please refresh and try again.",
      };
    }

    const redirectTo = new URL("login.html", window.location.href).href;
    const { error } = await client.auth.resetPasswordForEmail(emailRes.value, {
      redirectTo,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      if (
        msg.includes("rate limit") ||
        msg.includes("too many requests") ||
        msg.includes("security purposes")
      ) {
        return {
          ok: false,
          message: "Too many attempts right now. Please wait a minute and try again.",
        };
      }
      return {
        ok: false,
        message: error.message || "Something went wrong. Please try again.",
      };
    }

    return { ok: true, email: emailRes.value };
  }

  function validateConfirmPassword(password, confirm) {
    if (!confirm) {
      return { valid: false, message: "Please retype your password." };
    }
    if (password !== confirm) {
      return { valid: false, message: "Passwords do not match." };
    }
    return { valid: true, message: "Passwords match." };
  }

  window.PasswordUtils = {
    validateEmail,
    evaluatePassword,
    updateStrengthUI,
    validateConfirmPassword,
    requestPasswordReset,
  };
})();
