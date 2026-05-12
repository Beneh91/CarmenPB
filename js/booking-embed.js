(function () {
  var raw =
    typeof window.GOOGLE_BOOKING_EMBED_URL === "string"
      ? window.GOOGLE_BOOKING_EMBED_URL.trim()
      : "";

  var iframe = document.getElementById("booking-iframe");
  var placeholder = document.getElementById("calendar-placeholder");
  if (!iframe || !placeholder) return;

  if (!raw || raw.length < 12) {
    return;
  }

  if (raw.indexOf("http") !== 0) {
    return;
  }

  var url = raw;
  if (
    url.indexOf("calendar.google.com/calendar/appointments") !== -1 &&
    url.indexOf("gv=") === -1
  ) {
    url += url.indexOf("?") === -1 ? "?gv=true" : "&gv=true";
  }

  iframe.removeAttribute("hidden");
  iframe.setAttribute("src", url);
  placeholder.setAttribute("hidden", "");
})();
