(function () {
  "use strict";

  var API_URL = "https://ruangtumbuh-api.nawangaditiya9ft.workers.dev/";
  var TOKEN_KEY = "ruangtumbuh_admin_token";
  var DEMO_TOKEN = "ruangtumbuh_local_demo_admin";
  var dashboard = document.getElementById("admin-content");

  function returnToLogin(error) {
    console.error("Verifikasi sesi admin gagal:", error);
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch (storageError) {
      console.error("Gagal menghapus sesi admin:", storageError);
    }
    window.location.replace("login.html?error=verify");
  }

  async function verifySession() {
    var token;
    try {
      token = sessionStorage.getItem(TOKEN_KEY);
    } catch (error) {
      returnToLogin(error);
      return;
    }

    if (!token) {
      window.location.replace("login.html");
      return;
    }

    if (token === DEMO_TOKEN) {
      if (!dashboard) {
        returnToLogin(new Error("Elemen panel admin tidak ditemukan."));
        return;
      }
      dashboard.hidden = false;
      return;
    }

    try {
      var response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action: "verifyAdmin",
          token: token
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

      if (!response.ok || !result || result.berhasil !== true) {
        throw new Error(
          result && result.pesan ? result.pesan : "Sesi admin tidak valid."
        );
      }

      if (!dashboard) {
        throw new Error("Elemen panel admin tidak ditemukan.");
      }

      dashboard.hidden = false;
    } catch (error) {
      returnToLogin(error);
    }
  }

  verifySession();
}());
