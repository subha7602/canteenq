# CanteenQ

Order canteen food before the lunch bell and skip the queue.

CanteenQ is a small demo app for the **CI/CD, GitHub Actions and Docker** training. It is plain Node.js with no runtime dependencies, so it is easy to read, test, put in a pipeline and containerize.

This repo has **no CI/CD workflow and no Dockerfile on purpose**. Adding them is the exercise.

## What's inside

| Path | What it is |
| --- | --- |
| `server.js` | HTTP server: web page, menu API and orders API |
| `src/menu.js` | The canteen menu |
| `src/order.js` | Bill calculation with 5% GST |
| `src/bundle.js` | Wraps the menu and bill code for the browser (`canteenq.js`) |
| `public/index.html` | The ordering web page (works with or without the server) |
| `test/` | Unit and API tests (Node's built-in test runner) |
| `scripts/build.js` | Build step: creates the static site in `dist/` |
| `eslint.config.js` | Lint rules |

## Run it locally

You need Node.js 22 or later.

```bash
npm install
npm test
npm start
```

Then open http://localhost:3000.

## Live site

The page runs the menu and bill code in the browser, so `dist/` is a complete static site. CD publishes it to GitHub Pages on every push to `main`: https://subha7602.github.io/canteenq/

Orders placed there are not sent anywhere. Order numbers are counted per browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the server on port 3000 (or `PORT`) |
| `npm run dev` | Start with auto-restart on file changes |
| `npm test` | Run all tests |
| `npm run lint` | Check code with ESLint |
| `npm run build` | Create `dist/` |

## API

| Method and path | Description |
| --- | --- |
| `GET /health` | Returns `{ "status": "ok" }` |
| `GET /api/menu` | Lists menu items |
| `POST /api/orders` | Places an order and returns the bill |

Example order:

```bash
curl -X POST localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"items":[{"id":"filter-coffee","qty":5}]}'
```

```json
{ "orderId": 1, "subtotal": 100, "gst": 5, "total": 105 }
```

## Exercises

1. **Add CI.** Create `.github/workflows/ci.yml` that runs `npm ci`, `npm run lint`, `npm test` and `npm run build` on every push and pull request.
2. **Watch it fail.** Open a pull request from the `demo/gst-bug` branch. Its bill adds GST twice (an order of ₹100 comes to ₹110.25 instead of ₹105), and the tests catch it.
3. **Add Docker.** Write a `Dockerfile` and `.dockerignore`, then build and run the image on port 3000.
4. **Stretch.** Extend the workflow to build the image and push it to GitHub Container Registry.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Working app, all tests pass |
| `demo/gst-bug` | Same app with a GST bug, for showing a red build |
