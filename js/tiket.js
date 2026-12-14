(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var requestedCode = params.get("kode");
  var warning = document.getElementById("ticket-warning");
  var registrant;

  try {
    var registrants = window.SeminarConfig.getRegistrants();
    registrant = requestedCode
      ? registrants.find(function (item) { return item.code.toLowerCase() === requestedCode.toLowerCase(); })
      : registrants[registrants.length - 1];
  } catch (error) {
    warning.textContent = "Data tiket tidak dapat dibaca dari penyimpanan browser.";
    warning.hidden = false;
    console.error("Gagal membaca data tiket:", error);
  }

  if (registrant) {
    document.getElementById("ticket-name").textContent = registrant.fullName;
    document.getElementById("ticket-email").textContent = registrant.email;
    document.getElementById("ticket-code").textContent = registrant.code;
    document.getElementById("ticket-code-short").textContent = registrant.code;
  } else if (!warning.textContent) {
    warning.textContent = "Tiket tidak ditemukan di browser ini. Buka tiket dari perangkat yang digunakan saat mendaftar.";
    warning.hidden = false;
  }

  document.getElementById("print-ticket").addEventListener("click", function () {
    if (registrant) window.print();
  });
}());
