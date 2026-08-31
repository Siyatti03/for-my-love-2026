// track.js — emails you whenever this page is opened.
// Uses FormSubmit (free, no signup, no app) — https://formsubmit.co

(function () {
  var EMAIL = "siviatheresa@yahoo.com";

  var page = document.title || location.pathname;
  var message = "Opened: " + page + " at " + new Date().toLocaleString();

  fetch("https://formsubmit.co/ajax/" + EMAIL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: "💗 Your page was opened",
      page: page,
      opened_at: message,
    }),
  }).catch(function () {
    // fail silently — never break the page if the email can't send
  });
})();
