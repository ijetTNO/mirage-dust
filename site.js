(function () {
  var root = document.documentElement, $ = function (id) { return document.getElementById(id); }, g = window.GAME || {};
  function open() { try { localStorage.setItem("age15", "yes"); } catch (e) {} root.className = "ok"; window.scrollTo(0, 0); }
  $("yes").onclick = open;
  $("no").onclick = function () { $("gate-ask").hidden = true; $("gate-no").hidden = false; $("gate").setAttribute("aria-labelledby", "gate-sorry"); $("gate-sorry").focus(); };
  $("back").onclick = function () { $("gate-no").hidden = true; $("gate-ask").hidden = false; $("gate").setAttribute("aria-labelledby", "gate-title"); $("no").focus(); };
  if (root.className !== "ok") $("yes").focus();

  // name.github.io/repo/ tells us where the release is
  var host = location.hostname.toLowerCase(), m = /^([a-z0-9-]+)\.github\.io$/.exec(host);
  var owner = g.owner || (m ? m[1] : ""), repo = g.repo || (m ? decodeURIComponent(location.pathname.split("/")[1] || "") || host : "");
  if (/\.html?$/.test(repo)) repo = host;
  var links = document.querySelectorAll("[data-download]"), warn = document.querySelector("[data-warn]");
  if (owner && repo) {
    var url = "https://github.com/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/releases/latest/download/" + encodeURIComponent(g.file);
    links.forEach(function (a) { a.href = url; });
  } else {
    warn.hidden = false; warn.textContent = "The download starts working once this site is on GitHub Pages and the installer is in a release.";
  }
  if (g.size) document.querySelector("[data-meta]").textContent = "Free. Version " + g.version + ", " + g.size + ". Windows 10 or 11, 64-bit.";
})();
