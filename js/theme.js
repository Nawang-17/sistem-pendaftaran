(function () {
  "use strict";

  var storageKey = "ruangtumbuh_admin_theme";
  var select = document.getElementById("theme-select");
  var status = document.getElementById("theme-status");
  var systemPreference = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var preference = "light";

  function showStorageError() {
    status.textContent = "Tema diterapkan, tetapi preferensi tidak dapat disimpan di browser ini.";
    status.hidden = false;
  }

  function applyTheme() {
    var dark = preference === "dark" || (preference === "system" && systemPreference && systemPreference.matches);
    document.body.dataset.theme = dark ? "dark" : "light";
  }

  try {
    var savedPreference = window.localStorage.getItem(storageKey);
    if (savedPreference === "light" || savedPreference === "dark" || savedPreference === "system") {
      preference = savedPreference;
    }
  } catch (error) {
    showStorageError();
    console.error("Gagal membaca preferensi tema:", error);
  }

  select.value = preference;
  applyTheme();

  select.addEventListener("change", function () {
    preference = select.value;
    applyTheme();
    status.hidden = true;
    try {
      window.localStorage.setItem(storageKey, preference);
    } catch (error) {
      showStorageError();
      console.error("Gagal menyimpan preferensi tema:", error);
    }
  });

  if (systemPreference) {
    var onSystemPreferenceChange = function () {
      if (preference === "system") applyTheme();
    };
    if (systemPreference.addEventListener) {
      systemPreference.addEventListener("change", onSystemPreferenceChange);
    } else if (systemPreference.addListener) {
      systemPreference.addListener(onSystemPreferenceChange);
    }
  }
}());
