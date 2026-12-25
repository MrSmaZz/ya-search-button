chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "yandex-image-search",
      title: "Найти картинку в Яндексе",
      contexts: ["all"]
    });
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "yandex-image-search") return;

  if (info.srcUrl && info.srcUrl.startsWith("http")) {
    chrome.tabs.create({
      url: "https://yandex.ru/images/search?rpt=imageview&url=" + encodeURIComponent(info.srcUrl)
    });
    return;
  }

  if (tab && tab.id) {
    try {
      const [{ result: imgUrl }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id, frameIds: [info.frameId || 0] },
        func: () => {
          if (window.__lastContextImg) return window.__lastContextImg;

          const x = window.__lastContextX || 0;
          const y = window.__lastContextY || 0;
          for (const el of document.elementsFromPoint(x, y)) {
            if (el.tagName === "IMG" && el.currentSrc?.startsWith("http")) return el.currentSrc;
            const bg = getComputedStyle(el).backgroundImage;
            const m = bg && bg.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
            if (m) return m[1];
          }
          return null;
        }
      });

      const url = imgUrl
        ? "https://yandex.ru/images/search?rpt=imageview&url=" + encodeURIComponent(imgUrl)
        : "https://yandex.ru/images/";
      chrome.tabs.create({ url });
    } catch {
      chrome.tabs.create({ url: "https://yandex.ru/images/" });
    }
  }
});
