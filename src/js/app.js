(function () {
  "use strict";

  var CONTACT_EMAIL = "abdurazzakovaitali@gmail.com";
  var LANGS = ["kk", "ru", "en"];
  var STORE_KEY = "lang";
  var current = "en";

  function t(key) {
    var dict = window.TEXTS[current] || window.TEXTS.en;
    return dict[key] !== undefined ? dict[key] : window.TEXTS.en[key];
  }

  function setLang(lang, save) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    current = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var pair = el.getAttribute("data-i18n-attr").split(":");
      el.setAttribute(pair[0], t(pair[1]));
    });
    document.title = t("meta.title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    if (save) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    refreshErrors();
  }

  function initialLang() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* ignore */ }
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (nav === "kk" || nav === "ru" || nav === "en") return nav;
    return "en";
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var btn = document.querySelector('[data-testid="menu"]');
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;
    function close() { btn.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { close(); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1140) close(); });
  }

  /* ---------- colour theme (dark by default) ---------- */
  function initTheme() {
    var btn = document.getElementById("theme-btn");
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) { /* ignore */ }
    if (saved === "light") root.setAttribute("data-theme", "light");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(saved === "light"));
    btn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") !== "light";
      if (light) root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
      btn.setAttribute("aria-pressed", String(light));
      try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- contact form ---------- */
  var form, fields;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var shownErrors = {};

  function validate() {
    var v = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      message: fields.message.value.trim()
    };
    var errs = {};
    if (v.name.length < 2) errs.name = "err.name";
    if (!EMAIL_RE.test(v.email)) errs.email = "err.email";
    if (v.message.length < 10) errs.message = "err.message";
    return { values: v, errors: errs };
  }

  function showErrors(errs) {
    shownErrors = errs;
    refreshErrors();
  }

  function refreshErrors() {
    if (!form) return;
    ["name", "email", "message"].forEach(function (k) {
      var box = document.getElementById(k === "message" ? "e-msg" : "e-" + k);
      var key = shownErrors[k];
      box.textContent = key ? t(key) : "";
      fields[k].setAttribute("aria-invalid", key ? "true" : "false");
    });
    var status = document.getElementById("form-status");
    var s = status.getAttribute("data-key");
    status.textContent = s ? t(s) : "";
  }

  function setStatus(key, ok) {
    var status = document.getElementById("form-status");
    status.setAttribute("data-key", key || "");
    status.className = "form__status" + (key ? (ok ? " is-ok" : " is-bad") : "");
    status.textContent = key ? t(key) : "";
  }

  function initForm() {
    form = document.getElementById("contact-form");
    if (!form) return;
    fields = { name: form.elements.name, email: form.elements.email, message: form.elements.message };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var r = validate();
      showErrors(r.errors);
      var bad = Object.keys(r.errors);
      if (bad.length) {
        setStatus("form.fail", false);
        fields[bad[0]].focus();
        return;
      }
      var subject = "Website message from " + r.values.name;
      var body = r.values.message + "\n\n— " + r.values.name + " <" + r.values.email + ">";
      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      setStatus("form.ok", true);
    });
  }

  /* ---------- active nav + reveal ---------- */
  function initObservers() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); reveal.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-section]").forEach(function (s) {
      spy.observe(s);
      if (s.id === "intro") return; /* first screen is never hidden */
      s.classList.add("reveal");
      reveal.observe(s);
    });
  }

  document.documentElement.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    var ml = document.getElementById("mail-link");
    if (ml) { ml.href = "mailto:" + CONTACT_EMAIL; ml.textContent = CONTACT_EMAIL; }
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang"), true); });
    });
    initTheme();
    initMenu();
    initForm();
    setLang(initialLang(), false);
    initObservers();
  });
})();
