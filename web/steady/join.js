// /steady/join: shows the invite code that's after the # in the address.
//
// Everything stays in this browser: no request, no storage, no analytics.
// The code is written as text only, never as HTML, and only when it looks
// exactly like one Steady makes.
(function () {
  "use strict";

  // The characters Steady's server makes codes from.
  var CODE = /^[34679ACDEFGHJKMNPQRTVWXY]{8}$/;

  function readCode() {
    var typed;
    try {
      typed = decodeURIComponent(location.hash.slice(1));
    } catch (_) {
      return null;
    }
    var code = typed.replace(/[\s\p{Pd}\p{Cf}]/gu, "").toUpperCase();
    return CODE.test(code) ? code.slice(0, 4) + "-" + code.slice(4) : null;
  }

  var code = document.getElementById("code");
  var status = document.getElementById("copy-status");

  function show() {
    var found = readCode();
    code.textContent = found || "";
    status.textContent = "";
    document.getElementById("invite").hidden = !found;
    document.getElementById("no-invite").hidden = !!found;
  }

  document.getElementById("copy").addEventListener("click", function () {
    var copied = navigator.clipboard
      ? navigator.clipboard.writeText(code.textContent)
      : Promise.reject();
    copied.then(
      function () { status.textContent = "Copied"; },
      function () { status.textContent = "Couldn't copy. Press and hold the code instead."; }
    );
  });

  window.addEventListener("hashchange", show);
  show();
})();
