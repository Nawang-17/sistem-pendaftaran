(function () {
  "use strict";

  var form = document.getElementById("registration-form");
  var errorElement = document.getElementById("form-error");

  function makeTicketCode(registrants) {
    var code;
    var exists;
    do {
      var bytes = new Uint8Array(4);
      window.crypto.getRandomValues(bytes);
      code = "RT-" + Array.from(bytes).map(function (byte) {
        return byte.toString(16).padStart(2, "0");
      }).join("").toUpperCase();
      exists = registrants.some(function (registrant) { return registrant.code === code; });
    } while (exists);
    return code;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorElement.hidden = true;
    errorElement.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var phone = form.elements.phone.value.trim();
    var digits = phone.replace(/\D/g, "");
    if (!/^\+?[0-9\s()-]{9,20}$/.test(phone) || digits.length < 9 || digits.length > 15) {
      errorElement.textContent = "Periksa kembali nomor WhatsApp Anda (9–15 digit).";
      errorElement.hidden = false;
      form.elements.phone.focus();
      return;
    }

    try {
      var registrants = window.SeminarConfig.getRegistrants();
      var email = form.elements.email.value.trim().toLowerCase();
      if (registrants.some(function (registrant) { return registrant.email.toLowerCase() === email; })) {
        errorElement.textContent = "Email ini sudah terdaftar. Gunakan email lain atau buka tiket yang sudah dibuat.";
        errorElement.hidden = false;
        form.elements.email.focus();
        return;
      }

      var registrant = {
        code: makeTicketCode(registrants),
        fullName: form.elements.fullName.value.trim(),
        email: email,
        phone: phone,
        organization: form.elements.organization.value.trim(),
        registeredAt: new Date().toISOString(),
        checkedInAt: null
      };
      registrants.push(registrant);
      window.SeminarConfig.saveRegistrants(registrants);
      window.location.href = "sukses.html?kode=" + encodeURIComponent(registrant.code);
    } catch (error) {
      errorElement.textContent = "Pendaftaran tidak dapat disimpan di browser ini. Periksa pengaturan penyimpanan browser lalu coba lagi.";
      errorElement.hidden = false;
      console.error("Gagal menyimpan pendaftaran:", error);
    }
  });
}());
