(function () {
  const BTN_ID = "yandex-redirect-btn";

  const style = document.createElement("style");
  style.textContent = `
    #yandex-redirect-btn {
      position: absolute;
      top: 50%;
      left: calc(100% + 14px);
      transform: translateY(-50%);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid #dfe1e5;
      background: #ffffff;
      color: #fc3f1d;
      font: bold 22px/1 Arial, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      box-shadow: 0 2px 5px 1px rgba(64, 60, 67, .16);
      transition: transform .15s, background .15s, box-shadow .15s;
      z-index: 999;
    }
    #yandex-redirect-btn:hover {
      background: #f8f9fa;
      transform: translateY(-50%) scale(1.06);
      box-shadow: 0 3px 8px 2px rgba(64, 60, 67, .24);
    }
    #yandex-redirect-btn.ydr-dark {
      background: #303134;
      border-color: #5f6368;
      box-shadow: 0 2px 5px 1px rgba(0, 0, 0, .3);
    }
    #yandex-redirect-btn.ydr-dark:hover {
      background: #3c4043;
      box-shadow: 0 3px 8px 2px rgba(0, 0, 0, .4);
    }
    #yandex-redirect-btn:active {
      transform: translateY(-50%) scale(0.95);
    }
    .minidiv #yandex-redirect-btn {
      width: 34px;
      height: 34px;
      font-size: 18px;
    }
  `;
  (document.head || document.documentElement).appendChild(style);

  // Разрешённые страницы: главная и классическая выдача с видимым блоком органики
  function isClassicSearchPage() {
    // Явно отсекаем ИИ-режим, даже если Google оставил #rso в скрытом виде
	if (new URLSearchParams(location.search).has("vsrid")) return false;

    if (new URLSearchParams(location.search).get("udm") === "50") return false;

    if (location.pathname === "/" || location.pathname === "/webhp") return true;

    if (location.pathname === "/search") {
      const rso = document.getElementById("rso");
      // Проверяем, что блок органики существует и реально отображается на экране
      return !!(rso && rso.offsetParent !== null);
    }

    return false;
  }

  function isColorDark(bg) {
    if (!bg || bg === "transparent" || bg.includes("0, 0, 0, 0")) return null;
    const match = bg.match(/\d+/g);
    if (!match) return null;
    const [r, g, b] = match.map(Number);
    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  }

  function isDarkTheme() {
    const probes = [
      document.querySelector(".RNNXgb"),
      document.body,
      document.documentElement
    ];
    for (const el of probes) {
      if (!el) continue;
      const dark = isColorDark(getComputedStyle(el).backgroundColor);
      if (dark !== null) return dark;
    }
    return false;
  }

  function getQuery() {
    const input = document.querySelector(
      'textarea[name="q"], input[name="q"]'
    );
    return input ? input.value.trim() : "";
  }

  function makeButton() {
    const btn = document.createElement("button");
    btn.id = BTN_ID;
    btn.type = "button";
    btn.textContent = "Y";
    btn.title = "Искать этот запрос в Яндексе";
    btn.setAttribute("aria-label", "Искать в Яндексе");

    if (isDarkTheme()) {
      btn.classList.add("ydr-dark");
    }

    btn.addEventListener("mousedown", (e) => e.preventDefault());
    btn.addEventListener("click", () => {
      const q = getQuery();
      const url = q
        ? "https://yandex.ru/search/?text=" + encodeURIComponent(q)
        : "https://yandex.ru/";
      window.open(url, "_blank");
    });
    return btn;
  }

  function syncButton() {
    const existing = document.getElementById(BTN_ID);

    if (!isClassicSearchPage()) {
      if (existing) existing.remove();
      return;
    }

    if (existing) return;

    const wrap =
      document.querySelector(".RNNXgb") ||
      document.querySelector(".A8SBwf") ||
      document.querySelector('form[name="f"], form[action="/search"]');

    if (wrap) {
      if (getComputedStyle(wrap).position === "static") {
        wrap.style.position = "relative";
      }
      wrap.appendChild(makeButton());
    }
  }

  let scheduled = false;
  const obs = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      syncButton();
    });
  });

  obs.observe(document.documentElement, { childList: true, subtree: true });
  syncButton();
})();
