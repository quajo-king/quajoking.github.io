# Agent Instructions

## Architecture

- Use Nuxt 4 conventions under `app/`.
- Keep content in `app/data/` and presentation in components and pages.
- Use `<script setup lang="ts">` and explicit TypeScript types.
- Use Nuxt auto-imports only for framework APIs and data imports that remain clear.
- Keep the site static: do not add authentication, CMS, database or runtime APIs.

## Design

- Use the centralized CSS custom properties in `app/assets/css/main.css`.
- Use Tailwind utilities for layout and the editorial design tokens for colors and typography.
- Preserve the dark, restrained visual system. Do not add unrelated branding or decorative effects.
- Support 360, 390, 768, 1024, 1280 and 1440px widths.
- Respect `prefers-reduced-motion` and visible keyboard focus.

## Content and disclosure

- Never invent employment, education, certifications, ownership, metrics or outcomes.
- Publicly publish only approved project and professional information.
- Do not publish eSchool Ghana, EPSSP or restricted/proprietary project details unless explicitly approved.
- Only `visibility: 'published'` project records may appear publicly.
- Keep private email, phone and customer information out of public content.

## SEO and accessibility

- Every public page needs a unique title, description and canonical URL.
- Public project routes need only published content and appropriate structured data.
- Use semantic HTML, descriptive links, alternative text and accessible mobile controls.
- Do not use color alone to communicate status or category.

## Validation

- `npm run typecheck`
- `npm run generate`
- `npm run build`
- `npm run preview`

Static output belongs in `.output/public`. Test public routes, unknown slugs, mobile navigation and external links before delivery.
