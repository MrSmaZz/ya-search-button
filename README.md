# Yandex Search Button for Google

[English version below](#english-version)

Лёгкое расширение для браузеров на базе Chromium (Google Chrome, Microsoft Edge, Яндекс Браузер и др.), которое добавляет круглую кнопку с буквой **«Y»** справа от поисковой строки Google. По нажатию открывает текущий поисковый запрос в Яндексе в новой вкладке.

## Возможности

- **Поиск в один клик:** моментально дублирует введённый в Google запрос в поиск Яндекса.
- **Автоматическая адаптация темы:** кнопка сама определяет светлую или тёмную тему оформления Google и меняет цвет.
- **Умное отображение:** корректно работает как на главной странице, так и на странице результатов поиска (включая компактную шапку при прокрутке), но автоматически скрывается в «Режиме ИИ» (`udm=50`), чтобы не перекрывать интерфейс.
- **Без лишних разрешений:** расширение не собирает данные и не требует доступа к истории браузера.

## Установка

1. Скачайте репозиторий (кнопка **Code** → **Download ZIP**) и распакуйте архив в удобную папку.
2. Откройте страницу управления расширениями в вашем браузере:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Яндекс Браузер: `browser://extensions/`
3. Включите **Режим разработчика** (переключатель в правом верхнем углу).
4. Нажмите **Загрузить распакованное расширение** и выберите распакованную папку с файлами `manifest.json` и `search.js`.

## Использование

1. Откройте Google и введите любой поисковый запрос.
2. Нажмите на красную круглую кнопку **«Я»** справа от строки поиска — откроется новая вкладка с результатами поиска в Яндексе по этому же запросу.

## Структура проекта

- `manifest.json` — конфигурация расширения (Manifest V3).
- `search.js` — скрипт добавления кнопки и определения темы страницы.

## Лицензия

MIT License — свободное использование и модификация.

---

<a id="english-version"></a>
# Yandex Search Button for Google — English

A lightweight Chromium browser extension (Google Chrome, Microsoft Edge, Brave, etc.) that places a circular **"Y"** button to the right of the Google search bar. Clicking it opens a new tab with the same query searched on Yandex.

## Features

- **One-Click Search:** Instantly duplicates your current Google search query into Yandex Search.
- **Automatic Theme Adaptation:** Detects whether Google is using a light or dark theme and adjusts the button colors accordingly.
- **Smart Visibility:** Works on both the Google homepage and search results pages (including the sticky mini-header on scroll), while automatically hiding in Google AI Mode (`udm=50`) to avoid UI conflicts.
- **Zero Permissions Required:** Collects no data and requires no access to browsing history or external servers.

## Installation

1. Download this repository (**Code** → **Download ZIP**) and extract it to a local folder.
2. Open the extensions management page in your browser:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the folder containing `manifest.json` and `search.js`.

## Usage

1. Go to Google and type your search query.
2. Click the circular **"Я"** button next to the search bar to open the same search query on Yandex in a new tab.

## Project Structure

- `manifest.json` — Extension configuration (Manifest V3).
- `search.js` — Content script for rendering the button and theme detection.

## License

MIT License — free to use and modify.
