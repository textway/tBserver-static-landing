(() => {
  "use strict";
  const target = new URL(document.getElementById("office-editor").href);
  target.search = window.location.search;
  target.hash = window.location.hash;
  window.location.replace(target.href);
})();
