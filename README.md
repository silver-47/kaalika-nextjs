# Kaalika Storefront

A modern, highly optimized e-commerce storefront for Kaalika, built with Next.js 15, Tailwind CSS v4, and Sanity CMS.

## Features
- **Sanity CMS Integration**: Pulls product data and images directly from the Sanity Edge CDN.
- **Incremental Static Regeneration (ISR)**: Next.js revalidates products every 60 seconds at the edge cache for lightning-fast TTFB.
- **Dynamic SEO**: Auto-generates OpenGraph metadata and `<title>` tags for individual product pages.
- **Optimized Assets**: Uses `next/font` with `swap` and Sanity LQIP (Low Quality Image Placeholders) for blurred loading states.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
