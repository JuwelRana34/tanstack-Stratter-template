# Turborepo starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `@next/eslint-plugin-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo build
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo build
pnpm exec turbo build
pnpm exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo build --filter=docs
```

Without global `turbo`:

```sh
npx turbo build --filter=docs
pnpm exec turbo build --filter=docs
pnpm exec turbo build --filter=docs
```

### Develop

To develop all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo dev
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo dev
pnpm exec turbo dev
pnpm exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo dev --filter=web
```

Without global `turbo`:

```sh
npx turbo dev --filter=web
pnpm exec turbo dev --filter=web
pnpm exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo login
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo login
pnpm exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
pnpm exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)


# Monorepo Starter Maintenance & Update Guide

এই প্রজেক্টটি **Turborepo + pnpm + TanStack Start + Hono (Cloudflare Workers)** আর্কিটেকচারে তৈরি। ভবিষ্যতে স্টার্টার টেমপ্লেটটি আপ-টু-ডেট রাখতে নিচের নিয়মগুলো অনুসরণ করুন।

---

## ১. গোল্ডেন রুলস (Golden Rules)
1. **কখনো সাব-ফোল্ডারে `pnpm install` চালাবেন না:** নতুন কোনো প্যাকেজ ইনস্টল করতে হলে সবসময় রুট ফোল্ডার থেকে `--filter` ব্যবহার করুন।
   - ওয়েব অ্যাপে প্যাকেজ যোগ করতে: `pnpm --filter web add <package-name>`
   - API অ্যাপে প্যাকেজ যোগ করতে: `pnpm --filter api add <package-name>`
   - শেয়ার্ড প্যাকেজে যোগ করতে: `pnpm --filter @repo/db add <package-name>`
2. **নেস্টেড লকফাইল এড়িয়ে চলুন:** `apps/*` বা `packages/*`-এর ভেতরে কখনো `pnpm-lock.yaml` বা `.npmrc` তৈরি হলে সাথে সাথে ডিলিট করে রুট থেকে `pnpm install` দিন।

---

## ২. ডিপেন্ডেন্সি আপডেট করার নিয়ম

### ক. মাইনর ও প্যাচ আপডেট (নিরাপদ)
সব প্যাকেজ একসাথে লেটেস্ট কম্প্যাটিবল ভার্সনে আপডেট করতে রুট থেকে চালান:
```bash
pnpm update -r
```

### খ. মেজর ভার্সন আপডেট (যেমন: TanStack Start, Vite, Hono, Drizzle)
কোন প্যাকেজগুলোর নতুন মেজর ভার্সন এসেছে তা দেখতে ইন্টারঅ্যাকটিভ মোডে চালান:
```bash
pnpm update -r -i --latest
```
*(স্পেসবার চেপে প্রয়োজনীয় প্যাকেজ সিলেক্ট করে Enter দিন)*

### গ. Cloudflare Workers টাইপ আপডেট
`wrangler.jsonc`-এ নতুন কোনো D1, KV, R2 বা Environment Variable যোগ করলে টাইপ জেনারেট করতে:
```bash
pnpm --filter api wrangler types
```

---

## ৩. নতুন শেয়ার্ড প্যাকেজ তৈরি করার নিয়ম (`packages/`)
নতুন কোনো শেয়ার্ড প্যাকেজ (যেমন `@repo/utils`) বানালে অবশ্যই নিচের ৩টি ফাইল রাখবেন:
1. `package.json`: যেখানে `"name": "@repo/utils"`, `"check-types": "tsc --noEmit"`, এবং `"lint": "eslint ."` স্ক্রিপ্ট থাকবে।
2. `tsconfig.json`: যা `@repo/typescript-config/base.json` এক্সটেন্ড করবে।
3. `eslint.config.js`: যা `@repo/eslint-config/base` ব্যবহার করবে।

---

## ৪. আপডেট শেষে ভেরিফিকেশন চেকলিস্ট
যেকোনো আপডেট বা পরিবর্তনের পর টেমপ্লেটটি ঠিক আছে কি না তা নিশ্চিত করতে রুট ফোল্ডার থেকে নিচের ৩টি কমান্ড রান করুন:

```bash
# ১. সব অ্যাপ ও প্যাকেজের TypeScript এরর চেক
pnpm turbo run check-types

# ২. কোড ফরম্যাটিং ও ESLint চেক (জিরো ওয়ার্নিং)
pnpm turbo run lint -- --max-warnings 0

# ৩. প্রোডাকশন বিল্ড টেস্ট (Web + API)
pnpm turbo run build
```

---

## ৫. নতুন প্রজেক্টে এই স্টার্টার ক্লোন করার পর করণীয়
1. রুট থেকে `pnpm install` চালান।
2. `apps/api/.dev.vars.example` কপি করে `apps/api/.dev.vars` বানান এবং আসল `BETTER_AUTH_SECRET` দিন।
3. `apps/web/.env.example` কপি করে `apps/web/.env.local` বানান।
4. `apps/api/wrangler.jsonc` ফাইলে আসল Cloudflare D1 `database_id` বসান।
