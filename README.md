This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Landing Page Assets

- Background: place the supplied landscape at `public/background.jpg`. The grain overlay is defined in `app/globals.css`.
- Typography: the official `geist` package locally serves Geist Sans and Geist Serif Regular.
- Set `NEXT_PUBLIC_APP_URL` to the application URL. Until configured, the start links point to the repository README.
- Set `NEXT_PUBLIC_DEMO_VIDEO_URL` to a direct video URL (for example `/demo.mp4` with a file in `public/`). Without it, the demo frame displays an explicit coming-soon state.
- Restart the development server or rebuild after changing environment variables.

### Full Landing Page

The page follows the reference's sequence: hero and demo, AI platform strip, four feature previews, prompt comparison, pricing, FAQ, and footer. The hero retains the landscape and grain treatment; the remaining sections use a dark theme.

- `app/product-sections.tsx`: integration strip, feature content, and before/after comparison.
- `app/feature-previews.tsx`: interactive, local-only workspace and prompt-refinement examples. These do not call an AI service or save user data.
- `app/pricing-section.tsx`: monthly/annual pricing preview. Prices and plan allowances are design content, not active subscriptions. The trial button opens an explanatory dialog; no checkout or payment collection is implemented.
- `app/site-header.tsx`: desktop anchor navigation and a keyboard-accessible mobile menu.
- `app/site-footer.tsx`: expandable FAQs and footer links.

The original landscape file and demo video must be supplied separately. The page deliberately does not reproduce the reference site's user counts, ratings, or security certifications.

The root `types/` directory contains legacy generated Next.js files. TypeScript and ESLint exclude those copies; current generated route validation still runs from `.next/types/`.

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
