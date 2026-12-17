(function () {
  "use strict";

  var API_URL = "https://ruangtumbuh-api.nawangaditiya9ft.workers.dev/";
  var TOKEN_KEY = "ruangtumbuh_admin_token";
  var DEMO_EMAIL = "admin@demo.local";
  var DEMO_PASSWORD = "AdminDemo2026";
  var DEMO_TOKEN = "ruangtumbuh_local_demo_admin";
  var form = document.getElementById("login-form");
  var emailInput = document.getElementById("admin-email");
  var passwordInput = document.getElementById("admin-password");
  var passwordToggle = document.getElementById("toggle-password");
  var message = document.getElementById("login-message");
  var submitButton = form.querySelector('button[type="submit"]');

  function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
  }

  async function sendLogin(email, password) {
    var response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "adminLogin",
        email: email,
        password: password
      })
    });

    var result;
    var responseText = await response.text();
    try {
      result = JSON.parse(responseText);
    } catch (error) {
      throw new Error(
        "API mengembalikan HTTP " + response.status +
        " tanpa JSON. Periksa route Worker dan URL deployment Apps Script."
      );
    }

    if (!result || typeof result !== "object") {
      throw new Error("Format respons API tidak valid.");
    }

    if (!response.ok || result.berhasil !== true) {
      throw new Error(result.pesan || "Login gagal. Periksa email dan password.");
    }

    if (typeof result.token !== "string" || !result.token.trim()) {
      throw new Error("Respons login tidak berisi token sesi admin.");
    }

    return result.token;
  }

  if (new URLSearchParams(window.location.search).get("error") === "verify") {
    showMessage("Login diterima, tetapi sesi admin gagal diverifikasi. Periksa aksi verifyAdmin dan akses API.");
  }

  passwordToggle.addEventListener("click", function () {
    var shouldShow = passwordInput.type === "password";
    passwordInput.type = shouldShow ? "text" : "password";
    passwordToggle.textContent = shouldShow ? "Sembunyikan" : "Lihat";
    passwordToggle.setAttribute(
      "aria-label",
      shouldShow ? "Sembunyikan password" : "Tampilkan password"
    );
    passwordToggle.setAttribute("aria-pressed", String(shouldShow));
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    showMessage("Sedang memeriksa akun admin...");

    try {
      var email = emailInput.value.trim();
      var token;
      if (email.toLowerCase() === DEMO_EMAIL && passwordInput.value === DEMO_PASSWORD) {
        token = DEMO_TOKEN;
      } else {
        token = await sendLogin(email, passwordInput.value);
      }
      sessionStorage.setItem(TOKEN_KEY, token);
      showMessage("Login berhasil. Mengalihkan...");
      window.location.assign("admin.html");
    } catch (error) {
      if (error instanceof TypeError) {
        showMessage("Browser gagal mengakses API. Periksa URL, CORS, dan izin deployment.");
      } else {
        showMessage(error.message || "Login gagal. Periksa koneksi API.");
      }
      console.error("Login admin gagal:", error);
      submitButton.disabled = false;
    }
  });
}());
