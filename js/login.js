(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var password = document.getElementById("admin-password");
  var toggle = document.getElementById("toggle-password");
  var message = document.getElementById("login-message");

  toggle.addEventListener("click", function () {
    var shouldShow = password.type === "password";
    password.type = shouldShow ? "text" : "password";
    toggle.textContent = shouldShow ? "Sembunyikan" : "Lihat";
    toggle.setAttribute("aria-label", shouldShow ? "Sembunyikan password" : "Tampilkan password");
    toggle.setAttribute("aria-pressed", String(shouldShow));
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    message.textContent = "Form login sudah siap, tetapi belum terhubung ke API. Belum ada akun yang diverifikasi.";
    message.hidden = false;
  });
}());
