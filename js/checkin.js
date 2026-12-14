(function () {
  "use strict";

  var list = document.getElementById("registrant-list");
  var emptyState = document.getElementById("empty-state");
  var checkinForm = document.getElementById("checkin-form");
  var checkinInput = document.getElementById("checkin-code");
  var result = document.getElementById("checkin-result");
  var searchInput = document.getElementById("search-registrants");
  var registrants = [];

  function setResult(message, isError) {
    result.textContent = message;
    result.className = "checkin-result " + (isError ? "result-error" : "result-success");
  }

  function loadRegistrants() {
    try {
      registrants = window.SeminarConfig.getRegistrants();
      render();
    } catch (error) {
      setResult("Data pendaftaran gagal dibaca. Penyimpanan browser mungkin berisi data yang rusak.", true);
      console.error("Gagal membaca data pendaftaran:", error);
    }
  }

  function updateCounts() {
    var checkedIn = registrants.filter(function (registrant) { return Boolean(registrant.checkedInAt); }).length;
    document.getElementById("total-count").textContent = String(registrants.length);
    document.getElementById("checked-count").textContent = String(checkedIn);
    document.getElementById("pending-count").textContent = String(registrants.length - checkedIn);
  }

  function appendCell(row, content, className) {
    var cell = document.createElement("td");
    if (className) cell.className = className;
    if (content instanceof Node) cell.appendChild(content);
    else cell.textContent = content;
    row.appendChild(cell);
    return cell;
  }

  function render() {
    var query = searchInput.value.trim().toLowerCase();
    var filtered = registrants.filter(function (registrant) {
      return [registrant.fullName, registrant.email, registrant.code].some(function (value) {
        return String(value || "").toLowerCase().includes(query);
      });
    });
    list.replaceChildren();
    emptyState.hidden = filtered.length > 0;
    if (registrants.length > 0 && filtered.length === 0) {
      emptyState.querySelector("strong").textContent = "Peserta tidak ditemukan";
      emptyState.querySelector("p").textContent = "Coba kata kunci nama, email, atau kode tiket yang lain.";
    } else {
      emptyState.querySelector("strong").textContent = "Belum ada peserta";
      emptyState.querySelector("p").textContent = "Pendaftar akan muncul di sini setelah mengisi formulir pada browser ini.";
    }

    filtered.forEach(function (registrant) {
      var row = document.createElement("tr");
      var person = document.createElement("div");
      var personName = document.createElement("strong");
      var organization = document.createElement("small");
      personName.textContent = registrant.fullName;
      organization.textContent = registrant.organization || "Peserta umum";
      person.appendChild(personName);
      person.appendChild(organization);
      appendCell(row, person);
      appendCell(row, registrant.email);
      appendCell(row, registrant.code);
      var status = document.createElement("span");
      status.className = "status-pill" + (registrant.checkedInAt ? " status-checked" : "");
      status.textContent = registrant.checkedInAt ? "Hadir" : "Belum hadir";
      appendCell(row, status);
      var action = document.createElement("button");
      action.type = "button";
      action.className = "row-checkin";
      action.textContent = registrant.checkedInAt ? "Sudah check-in" : "Check-in";
      action.disabled = Boolean(registrant.checkedInAt);
      action.addEventListener("click", function () { checkIn(registrant.code); });
      appendCell(row, action);
      list.appendChild(row);
    });
    updateCounts();
  }

  function checkIn(code) {
    var registrant = registrants.find(function (item) { return item.code.toLowerCase() === code.trim().toLowerCase(); });
    if (!registrant) {
      setResult("Kode tiket tidak ditemukan. Periksa kembali kode yang dimasukkan.", true);
      return;
    }
    if (registrant.checkedInAt) {
      setResult(registrant.fullName + " sudah melakukan check-in sebelumnya.", true);
      return;
    }
    registrant.checkedInAt = new Date().toISOString();
    try {
      window.SeminarConfig.saveRegistrants(registrants);
      setResult("Check-in berhasil. Selamat datang, " + registrant.fullName + "!", false);
      checkinInput.value = "";
      render();
    } catch (error) {
      registrant.checkedInAt = null;
      setResult("Status check-in gagal disimpan. Coba lagi.", true);
      console.error("Gagal menyimpan status check-in:", error);
    }
  }

  checkinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    checkIn(checkinInput.value);
  });
  searchInput.addEventListener("input", render);

  document.getElementById("export-csv").addEventListener("click", function () {
    if (registrants.length === 0) {
      setResult("Belum ada data peserta untuk diunduh.", true);
      return;
    }
    var columns = ["Nama", "Email", "WhatsApp", "Komunitas/Institusi", "Kode Tiket", "Status", "Waktu Check-in"];
    function csvValue(value) {
      return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"';
    }
    var rows = registrants.map(function (item) {
      return [item.fullName, item.email, item.phone, item.organization, item.code, item.checkedInAt ? "Hadir" : "Belum hadir", item.checkedInAt || ""].map(csvValue).join(",");
    });
    var csv = "\uFEFF" + [columns.map(csvValue).join(",")].concat(rows).join("\r\n");
    var url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    var link = document.createElement("a");
    link.href = url;
    link.download = "peserta-ruang-diskusi.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  loadRegistrants();
}());
