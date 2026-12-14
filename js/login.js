(function () {
  "use strict";

  var API_URL = "https://script.google.com/macros/s/AKfycbxsBqH9BaIGemFXtIycKdITDWXSLEcooni80-6-b20kLDJr7_jgYRlgdFDTFUIWKHq3Q/exec";

  var form = document.getElementById("login-form");
  var email = document.getElementById("admin-email");
  var password = document.getElementById("admin-password");
  var toggle = document.getElementById("toggle-password");
  var message = document.getElementById("login-message");

  toggle.addEventListener("click", function () {
    var shouldShow = password.type === "password";
    password.type = shouldShow ? "text" : "password";
    toggle.textContent = shouldShow ? "Sembunyikan" : "Lihat";
    toggle.setAttribute(
      "aria-label",
      shouldShow ? "Sembunyikan password" : "Tampilkan password"
    );
    toggle.setAttribute("aria-pressed", String(shouldShow));
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    message.hidden = false;
    message.textContent = "Sedang memeriksa akun admin...";

    try {
      var response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action: "adminLogin",
          email: email.value.trim(),
          password: password.value
        })
      });

      var hasil = await response.json();

      if (!hasil.berhasil) {
        throw new Error(hasil.pesan || "Login gagal.");
      }

      sessionStorage.setItem("ruangtumbuh_admin_token", hasil.token);

      message.textContent = "Login berhasil. Mengalihkan...";
      window.location.href = "admin.html";

    } catch (error) {
      message.textContent =
        error.message || "Tidak dapat terhubung ke server.";
      console.error("Login admin gagal:", error);
    }
  });
}());