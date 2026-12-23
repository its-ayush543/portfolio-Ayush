# Ayush's portfolio

**Live:** <https://ayush-devx.vercel.app>

The homepage has a one-click demo of a double payment, with and without the rule that stops it. The payments project page has the full form, which visitors can try to break. Both follow the rules in my [payments-qa-framework](https://github.com/its-ayush543/payments-qa-framework) repo.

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

The tests run on desktop and phone sizes. They cover the payment demos, links, share images, the sitemap and accessibility in light and dark themes.

## Where things are

| Path                  | What it holds                                |
| --------------------- | -------------------------------------------- |
| `src/app/data.ts`     | Name, CV and contact links                   |
| `src/app/content.ts`  | Projects, experience and skills              |
| `src/lib/payments.ts` | Rules and checks behind the payment demos    |
| `src/lib/ci.ts`       | Latest test run, read from GitHub every hour |
| `src/components/`     | Payment demos, chart and shared parts        |
| `tests/`              | Playwright tests                             |
