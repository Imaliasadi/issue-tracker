This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Prisma and MySQL

Set `DATABASE_URL` in the root `.env` file to a MySQL database, for example:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/issue-tracker"
```

URL-encode any special characters in the username or password. Apply the checked-in migrations and generate Prisma Client before starting the app:

```bash
npx prisma migrate dev
npx prisma generate
npm run dev
```

Prisma CLI settings are in `prisma.config.ts`; the application connects through Prisma's MySQL/MariaDB driver adapter.

## OAuth sign-in

Configure `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` for Google sign-in, and
`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` for GitHub sign-in. Set the
GitHub OAuth app's callback URL to
`http://localhost:3000/api/auth/callback/github` for local development. For
production, use `https://<your-domain>/api/auth/callback/github`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
