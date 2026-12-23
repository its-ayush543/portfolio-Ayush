# Ayush's portfolio

**Live:** <https://ayush-devx.vercel.app>

The homepage opens with a small payment form that visitors can try to break. Its rules and checks follow my [payments-qa-framework](https://github.com/its-ayush543/payments-qa-framework) repo. Switching the rules off shows the checks failing.

Built with Next.js, TypeScript and Tailwind CSS. Tested with Playwright and axe.

## Run it

```bash
npm install
npm run dev
```

## Test it

```bash
npx playwright install chromium
npm run build
npm test
```

The tests run on desktop and phone sizes. They cover the payment demo, links, share images, the sitemap and accessibility in light and dark themes.

## Where things are

| Path                  | What it holds                                |
| --------------------- | -------------------------------------------- |
| `src/app/data.ts`     | Name, CV and contact links                   |
| `src/app/content.ts`  | Projects, experience and skills              |
| `src/lib/payments.ts` | Rules and checks behind the payment demo     |
| `src/lib/ci.ts`       | Latest test run, read from GitHub every hour |
| `src/components/`     | Payment demo, chart and shared parts         |
| `tests/`              | Playwright tests                             |
