# js-HW-7

## Products — Handlebars + Parcel

Навчальний проєкт: розмітка на сторінці рендериться шаблонами **Handlebars (`*.hbs`)**,
збірка й dev-сервер — **Parcel**.

> Одразу після збірки відкривається результат, тому до того, як ти скопіював файли
> шаблонів, сторінка могла бути порожньою. Вміст береться з `src/index.js`.

## Що зроблено

- `src/data.js` — масив продуктів (стартові дані).
- `src/templates/layout.hbs` — каркас сторінки (заголовок, форма додавання, список, порожній стан).
- `src/templates/product-list.hbs` — шаблон списку продуктів (`{{#each}}`).
- `src/index.js` — рендер шаблонів, **додавання** та **видалення** продуктів.
- Стан тримається лише в пам'яті (`let items = [...products]`).
  **localStorage / sessionStorage не використовуються** — після перезавантаження
  сторінки список повертається до початкових даних.

## Запуск

```bash
npm install
npm run dev          # http://localhost:1234
npm run build        # збірка в dist/
npm run deploy:build # збірка + публікація в гілку gh-pages
```

Демо: https://petrosh00.github.io/js-HW-7/

GitHub Pages віддає гілку `gh-pages` (не `main`, бо з `main` Jekyll показує
лише README). У папці є `.nojekyll`, щоб Pages не обробляв збірку через Jekyll.

## Структура

```
.
├── src/
│   ├── data.js                  # масив продуктів
│   ├── index.html               # точка входу Parcel
│   ├── index.js                 # логіка: рендер, додавання, видалення
│   ├── styles.css
│   └── templates/
│       ├── layout.hbs
│       └── product-list.hbs
├── .parcelrc                    # підключення трансформера для .hbs
└── package.json
```

## Плагін для `.hbs`

Використовується `parcel-transformer-hbs`, підключений через `.parcelrc`:

```json
{
  "extends": "@parcel/config-default",
  "transformers": {
    "*.hbs": ["parcel-transformer-hbs"]
  }
}
```

Тому шаблон можна просто імпортувати і викликати як функцію:

```js
import productListTemplate from "./templates/product-list.hbs";

list.innerHTML = productListTemplate({ products: items });
```
