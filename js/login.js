(function () {
  "use strict";

  var API_URL = "https://script.google.com/macros/s/AKfycbxsBqH9BaIGemFXtIycKdITDWXSLEcooni80-6-b20kLDJr7_jgYRlgdFDTFUIWKHq3Q/exec";

  var form = document.getElementById("login-form");
  var email = document.getElementById("admin-email");
  var password = document.getElementById("admin-password");
  var toggle = document.getElementById("toggle-password");
  var message = document.getElementById("login-message");
  var submitButton = form.querySelector('button[type="submit"]');
  var params = new URLSearchParams(window.location.search);

  if (params.get("error") === "verify") {
    message.textContent = "Login diterima, tetapi API gagal memverifikasi sesi admin. Periksa aksi verifyAdmin dan akses API.";
    message.hidden = false;
  }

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

    submitButton.disabled = true;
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

      var hasil;
      try {
        hasil = await response.json();
      } catch (error) {
        throw new Error("API tidak mengirim respons JSON yang dapat dibaca.");
      }

      if (!hasil || typeof hasil !== "object") {
        throw new Error("Respons API tidak sesuai format JSON yang diharapkan.");
      }

      if (!response.ok || !hasil.berhasil) {
        throw new Error(hasil.pesan || "Login gagal.");
      }

      if (typeof hasil.token !== "string" || !hasil.token.trim()) {
        throw new Error("Respons login tidak berisi token sesi admin.");
      }

      sessionStorage.setItem("ruangtumbuh_admin_token", hasil.token);

      message.textContent = "Login berhasil. Mengalihkan...";
      window.location.href = "admin.html";

    } catch (error) {
      if (error instanceof TypeError) {
        message.textContent = "Browser gagal mengakses API. Periksa URL deployment dan izin Web App, buka website melalui server lokal (bukan file://), lalu cek pengaturan CORS API.";
      } else {
        message.textContent = error.message || "Login gagal. Periksa koneksi API.";
      }
      console.error("Login admin gagal:", error);
    } finally {
      submitButton.disabled = false;
    }
  });
}());