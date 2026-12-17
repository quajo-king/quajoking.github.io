# Kingsley Osei Opoku Portfolio

A static, accessible personal portfolio for Kingsley Osei Opoku, Software Engineer and Systems Builder.

## Technology

- Nuxt 4 and Vue 3
- TypeScript
- Tailwind CSS v4
- `@nuxtjs/seo`
- Static Site Generation
- Lucide package available for interface icons

## Prerequisites

- Node.js 20 or newer
- npm

## Local development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

```text
app/
  assets/css/       Global design tokens and Tailwind entry
  components/       Shared layout, UI and project components
  data/             Central site, project, repository and experience content
  layouts/          Default application layout
  pages/            Public routes and project dynamic route
  types/            Shared TypeScript models
  utils/            Content lookup helpers
public/             Static images and robots configuration
```

## Content management

Site details are in `app/data/site.ts`. Project records are in `app/data/projects.ts`; experience records are in `app/data/experience.ts`; repository cards are in `app/data/repositories.ts`.

### Add or publish a project

1. Add a unique `slug` and typed project record.
2. Set `visibility: 'published'` only after public disclosure is approved.
3. Add any overview, problem, contribution, challenge and outcome sections with verified information.
4. Add an explicit prerender route in `nuxt.config.ts` if the project must be generated statically.
5. Do not publish private, confidential or unreleased work.

Use `draft` or `private` until disclosure is approved. Utilities and prerender routes only expose published records.

## Images

Place project images or social assets in `public/images`. Missing project images use a consistent technical fallback. Use descriptive filenames and alternative text. Keep images optimized and dimensioned.

## SEO

Global metadata is configured in `nuxt.config.ts` and `app/data/site.ts`. Individual pages set titles, descriptions and canonical URLs. Project case studies add relevant structured data. Public routes are indexed through the generated sitemap and robots configuration.

## Static generation

```powershell
npm run generate
```

Generated static output is written by Nuxt under `.output/public`. Public routes and published project routes are explicitly prerendered.

## Build validation

```powershell
npm run typecheck
npm run generate
npm run build
npm run preview
```

Use the generated output for production and responsive testing rather than relying only on development mode.

## Cloudflare Pages

In Cloudflare Pages:

- Framework preset: Nuxt
- Build command: `npm run generate`
- Build output directory: `.output/public`
- Node.js: 20 or newer

Configure the custom domain and ensure direct navigation and refresh support the generated route files.
