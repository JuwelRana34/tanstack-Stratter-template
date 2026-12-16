This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



ডিপ্লয়ের সময় তোমাকে শুধু প্রোডাকশন URL ও সিক্রেটগুলো সেট করতে হবে—আর তোমার import.meta.env.DEV কোডগুলো অটোমেটিক প্রোডাকশন মোডে সুইচ হয়ে যাবে।

নিচের ৫ ধাপের Deploy Checklist ফলো করবে:
১. লোকাল IP ও localhost পরিষ্কার করা

    packages/auth/src/server.ts: trustedOrigins-এ শুধু [env.FRONTEND_URL] রাখবে (192.168.0.109 বা localhost মুছে দেবে)।

    apps/api/src/config/cors.ts: localhost:3000 / 3001 সরিয়ে শুধু c.env.FRONTEND_URL রাখবে।

    apps/web/src/routes/__root.tsx: <TanStackDevtools ... />-কে {import.meta.env.DEV && <TanStackDevtools ... />} দিয়ে র‍্যাপ করবে।