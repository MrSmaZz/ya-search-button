chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "yandex-search",
      title: "Найти в Яндексе",
      contexts: ["all"]
    });
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "yandex-search") return;

  const open = (url) => chrome.tabs.create({ url });
  const imgUrl = (u) =>
    "https://yandex.ru/images/search?rpt=imageview&url=" + encodeURIComponent(u);

  // 1. Кликнули по картинке — поиск по картинке
  if (info.srcUrl && info.srcUrl.startsWith("http")) {
    open(imgUrl(info.srcUrl));
    return;
  }

  // 2. Выделен текст — обычный поиск по тексту
  if (info.selectionText && info.selectionText.trim()) {
    open("https://yandex.ru/search/?text=" + encodeURIComponent(info.selectionText.trim()));
    return;
  }

  // 3. Ничего из явного нет — спрашиваем у страницы, что было под курсором
  if (tab && tab.id) {
    try {
      const [{ result: found }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id, frameIds: [info.frameId || 0] },
        func: () => {
          if (window.__lastContextImg) return { type: "img", url: window.__lastContextImg };

          const x = window.__lastContextX || 0;
          const y = window.__lastContextY || 0;
          for (const el of document.elementsFromPoint(x, y)) {
            if (el.tagName === "IMG" && el.currentSrc?.startsWith("http")) {
              return { type: "img", url: el.currentSrc };
            }
            const bg = getComputedStyle(el).backgroundImage;
            const m = bg && bg.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
            if (m) return { type: "img", url: m[1] };
            // Ссылка под курсором — можно искать и по ней
            if (el.tagName === "A" && el.href?.startsWith("http")) {
              return { type: "text", text: el.href };
            }
          }
          return null;
        }
      });

      if (found?.type === "img") { open(imgUrl(found.url)); return; }
      if (found?.type === "text") {
        open("https://yandex.ru/search/?text=" + encodeURIComponent(found.text));
        return;
      }
    } catch {
      // страница не отвечает — откроем хотя бы картинки
    }
  }

  open("https://yandex.ru/images/");
});
