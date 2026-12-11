(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme toggle: System -> Light -> Dark */
  var modes = ["system", "light", "dark"];
  var btn = document.getElementById("theme-toggle");
  function current() {
    var t = null;
    try { t = localStorage.getItem("theme"); } catch (e) {}
    return modes.indexOf(t) > -1 ? t : "system";
  }
  function apply(mode) {
    if (mode === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
    if (btn) {
      var label = btn.querySelector(".theme-label");
      if (label) label.textContent = mode.charAt(0).toUpperCase() + mode.slice(1);
      btn.setAttribute("aria-label", "Theme: " + mode + ". Activate to change.");
      btn.dataset.mode = mode;
    }
  }
  apply(current());
  if (btn) btn.addEventListener("click", function () {
    var next = modes[(modes.indexOf(current()) + 1) % modes.length];
    try { if (next === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", next); } catch (e) {}
    apply(next);
  });

  /* Tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var typed = false;
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (tab.id === "tab-terminal" && !typed) { typed = true; runTerminal(); }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); n.focus(); select(n); }
    });
  });

  /* Terminal typing */
  var script = [
    { cmd: "whoami", out: ["gurumoorthi — senior iOS & macOS engineer"] },
    { cmd: "cat stack.txt", out: ["Swift, Objective-C, SwiftUI, UIKit,", "Core Data, Network Extension, XPC"] },
    { cmd: "uptime", out: ["7+ years on Apple platforms"] },
    { cmd: "ls apps/", out: ["7 live on the App Store"] }
  ];
  var term = document.getElementById("term-body");
  function line(cls, text) {
    var d = document.createElement("div");
    d.className = cls;
    d.textContent = text;
    term.appendChild(d);
    return d;
  }
  function runTerminal() {
    if (!term) return;
    term.textContent = "";
    if (reduce) {
      script.forEach(function (s) {
        line("t-cmd", "$ " + s.cmd);
        s.out.forEach(function (o) { line("t-out", o); });
      });
      line("t-cmd cursor", "$ ");
      return;
    }
    var si = 0;
    function next() {
      if (si >= script.length) { line("t-cmd cursor", "$ "); return; }
      var s = script[si++], el = line("t-cmd", "$ "), i = 0;
      (function type() {
        if (i < s.cmd.length) { el.textContent += s.cmd.charAt(i++); setTimeout(type, 45); }
        else setTimeout(function () {
          s.out.forEach(function (o) { line("t-out", o); });
          setTimeout(next, 350);
        }, 250);
      })();
    }
    next();
  }

  /* Scroll reveal */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = "2026";
})();
