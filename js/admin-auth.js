(function () {
  "use strict";

  var API_URL = "https://script.google.com/macros/s/AKfycbxsBqH9BaIGemFXtIycKdITDWXSLEcooni80-6-b20kLDJr7_jgYRlgdFDTFUIWKHq3Q/exec";

  var token = sessionStorage.getItem("ruangtumbuh_admin_token");
  var dashboard = document.getElementById("admin-content");

  if (!token) {
    window.location.replace("login.html");
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
      action: "verifyAdmin",
      token: token
    })
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (hasil) {
      if (!hasil.berhasil) {
        throw new Error("Sesi tidak valid.");
      }

      dashboard.hidden = false;
    })
    .catch(function (error) {
      console.error("Verifikasi sesi admin gagal:", error);
      sessionStorage.removeItem("ruangtumbuh_admin_token");
      window.location.replace("login.html?error=verify");
    });
}());