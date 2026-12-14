(function () {
  "use strict";

  var eventDate = new Date(2027, 6, 24, 9, 0, 0);
  var config = {
    title: "RuangTumbuh: Berani Melangkah",
    location: "Auditorium Cendekia, Jakarta",
    time: "09.00 – 16.00 WIB",
    date: eventDate,
    storageKey: "ruangtumbuh_registrants_v1"
  };
  var longDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(eventDate);
  var shortMonth = new Intl.DateTimeFormat("id-ID", { month: "short" }).format(eventDate).replace(".", "").toUpperCase();

  document.querySelectorAll("[data-event-title]").forEach(function (element) { element.textContent = config.title; });
  document.querySelectorAll("[data-event-location]").forEach(function (element) { element.textContent = config.location; });
  document.querySelectorAll("[data-event-time]").forEach(function (element) { element.textContent = config.time; });
  document.querySelectorAll("[data-event-date]").forEach(function (element) { element.textContent = longDate; });
  document.querySelectorAll("[data-event-month]").forEach(function (element) { element.textContent = shortMonth; });
  document.querySelectorAll("[data-event-day]").forEach(function (element) { element.textContent = String(eventDate.getDate()).padStart(2, "0"); });
  document.querySelectorAll("[data-event-year]").forEach(function (element) { element.textContent = String(eventDate.getFullYear()); });
  document.querySelectorAll("[data-current-year]").forEach(function (element) { element.textContent = String(new Date().getFullYear()); });

  function getRegistrants() {
    var raw = window.localStorage.getItem(config.storageKey);
    if (!raw) return [];
    var registrants = JSON.parse(raw);
    if (!Array.isArray(registrants)) throw new Error("Format data pendaftaran tidak valid.");
    return registrants;
  }

  function saveRegistrants(registrants) {
    window.localStorage.setItem(config.storageKey, JSON.stringify(registrants));
  }

  window.SeminarConfig = {
    event: config,
    dateLabel: longDate,
    getRegistrants: getRegistrants,
    saveRegistrants: saveRegistrants
  };
}());
