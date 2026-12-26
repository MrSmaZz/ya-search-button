# Yandex Search Button for Google

[English version below](#english-version)

Лёгкое расширение для браузеров на базе Chromium (Google Chrome, Microsoft Edge, Яндекс Браузер и др.), которое даёт быстрый доступ к поиску Яндекса двумя способами:

- **Кнопка «Y»** справа от поисковой строки Google — по нажатию открывает текущий запрос в Яндексе в новой вкладке.
- **Пункт «Найти в Яндексе» в контекстном меню** — работает с тем, что под курсором: картинкой, выделенным текстом или ссылкой.

## Возможности

- **Поиск в один клик:** моментально дублирует введённый в Google запрос в поиск Яндекса.
- **Поиск по картинке из контекстного меню:** правый клик по любой картинке — и Яндекс открывается сразу с поиском по ней.
- **Устойчивость к «слоям»:** работает даже там, где картинка скрыта под прозрачными элементами интерфейса (например, карточки товаров в каталоге Wildberries) — расширение само находит изображение под курсором.
- **Поиск по тексту:** выделите текст и выберите «Найти в Яндексе» — откроется обычный поиск по выделенному.
- **Поиск по ссылке:** правый клик по ссылке — её адрес ищется в Яндексе как текстовый запрос.
- **Автоматическая адаптация темы:** кнопка сама определяет светлую или тёмную тему оформления Google и меняет цвет.
- **Умное отображение:** корректно работает как на главной странице, так и на странице результатов поиска (включая компактную шапку при прокрутке), но автоматически скрывается в «Режиме ИИ» (`udm=50`), чтобы не перекрывать интерфейс.

## Установка

1. Скачайте репозиторий (кнопка **Code** → **Download ZIP**) и распакуйте архив в удобную папку.
2. Откройте страницу управления расширениями в вашем браузере:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Яндекс Браузер: `browser://extensions/`
3. Включите **Режим разработчика** (переключатель в правом верхнем углу).
4. Нажмите **Загрузить распакованное расширение** и выберите распакованную папку с файлами расширения.

## Использование

**Кнопка в Google:**
1. Откройте Google и введите любой поисковый запрос.
2. Нажмите на красную круглую кнопку **«Y»** справа от строки поиска — откроется новая вкладка с результатами поиска в Яндексе по этому же запросу.

**Контекстное меню (на любом сайте):**
1. Правый клик по картинке → **«Найти в Яндексе»** — поиск по картинке.
2. Выделите текст → правый клик → **«Найти в Яндексе»** — поиск по тексту.
3. Правый клик по ссылке → **«Найти в Яндексе»** — поиск по адресу ссылки.

## Структура проекта

- `manifest.json` — конфигурация расширения (Manifest V3).
- `search.js` — скрипт добавления кнопки и определения темы страницы.
- `tracker.js` — контент-скрипт: запоминает, какая картинка была под курсором при правом клике.
- `background.js` — фоновый скрипт: контекстное меню, разбор сценария (картинка / текст / ссылка) и открытие поиска.

## Лицензия

MIT License — свободное использование и модификация.

---

<a id="english-version"></a>
# Yandex Search Button for Google — English

A lightweight Chromium browser extension (Google Chrome, Microsoft Edge, Brave, etc.) giving you quick access to Yandex Search in two ways:

- **A circular "Y" button** to the right of the Google search bar — clicking it opens the current query on Yandex in a new tab.
- **A "Search in Yandex" context menu item** — works with whatever is under the cursor: an image, selected text, or a link.

## Features

- **One-Click Search:** Instantly duplicates your current Google search query into Yandex Search.
- **Reverse Image Search from the context menu:** right-click any image — Yandex opens immediately with a search for that image.
- **Overlay-resistant:** works even where the image is hidden under transparent interface elements (e.g. Wildberries catalog cards) — the extension finds the image under the cursor on its own.
- **Text search:** select text, right-click, choose "Search in Yandex" — a regular search for the selection.
- **Link search:** right-click a link — its URL is searched as a text query.
- **Automatic Theme Adaptation:** Detects whether Google is using a light or dark theme and adjusts the button colors accordingly.
- **Smart Visibility:** Works on both the Google homepage and search results pages (including the sticky mini-header on scroll), while automatically hiding in Google AI Mode (`udm=50`) to avoid UI conflicts.

## Installation

1. Download this repository (**Code** → **Download ZIP**) and extract it to a local folder.
2. Open the extensions management page in your browser:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the folder containing the extension files.

## Usage

**The button on Google:**
1. Go to Google and type your search query.
2. Click the circular **"Y"** button next to the search bar to open the same search query on Yandex in a new tab.

**The context menu (on any website):**
1. Right-click an image → **"Search in Yandex"** — reverse image search.
2. Select text → right-click → **"Search in Yandex"** — text search.
3. Right-click a link → **"Search in Yandex"** — search for the link URL.

## Project Structure

- `manifest.json` — Extension configuration (Manifest V3).
- `search.js` — Content script for rendering the button and theme detection.
- `tracker.js` — Content script: remembers which image was under the cursor on right-click.
- `background.js` — Background script: context menu, scenario handling (image / text / link) and search opening.

## License

MIT License — free to use and modify.
