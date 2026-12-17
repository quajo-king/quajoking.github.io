# Personal Portfolio — Complete Implementation Specification

## Kingsley Osei Opoku | Software Engineer & Systems Builder

**Document type:** Product, Design & Engineering Implementation Specification  
**Implementation owner:** GitHub Copilot (AI Coding Agent)  
**Project:** Personal Developer Portfolio  
**Primary domain:** `https://kingsley.softviewghana.com`  
**Rendering strategy:** Static Site Generation (SSG)  
**Status:** Approved implementation direction

---

# 1. Project Overview

## 1.1 Objective

Build a complete, premium-quality personal portfolio website for Kingsley Osei Opoku.

This is not a generic developer portfolio. It should communicate the identity of an engineer who designs, builds, maintains and improves real-world software systems.

The website must demonstrate:

- Software engineering capabilities.
- Backend and full-stack development expertise.
- Software architecture and system design thinking.
- Experience building business applications and operational platforms.
- Understanding of databases, integrations, infrastructure and deployment.
- Commitment to maintainable, scalable and reliable software.
- Professional experience and selected project accomplishments.

The finished website should feel like the professional portfolio of an experienced software engineer rather than a collection of technology badges and GitHub links.

## 1.2 Primary positioning

**Name:** Kingsley Osei Opoku

**Professional title:** Software Engineer | Systems Builder

**Primary headline:**

> Software Engineer. Systems Builder.

**Supporting statement:**

> I build software systems that solve real operational problems — from business platforms and SaaS products to applications that support complex workflows.

This positioning should guide the entire website, including the homepage, project descriptions, biography, navigation and SEO metadata.

## 1.3 Target audience

The portfolio should communicate effectively to:

1. Technical recruiters.
2. Engineering managers.
3. Software development companies.
4. Potential employers.
5. Technology partners.
6. Clients looking for serious software engineering expertise.
7. Other software engineers interested in engineering approaches and implementation decisions.

The website should be understandable to non-technical visitors while retaining enough technical depth to interest experienced developers.

## 1.4 Product principles

The following principles are mandatory:

- Professional rather than promotional.
- Technical rather than decorative.
- Content-driven rather than animation-driven.
- Minimalist rather than visually crowded.
- Credible rather than exaggerated.
- Maintainable rather than over-engineered.
- Accessible rather than dependent on visual effects.
- Fast rather than dependent on heavy client-side JavaScript.

---

# 2. Technology Stack

The user will scaffold the Nuxt project and install the required dependencies before handing it to the coding agent.

**Do not recreate the project scaffold or unnecessarily reinstall dependencies.**

Inspect the existing project and use its installed versions.

| Technology       | Responsibility                       |
| ---------------- | ------------------------------------ |
| Nuxt 4           | Application framework                |
| Vue 3            | Component architecture               |
| TypeScript       | Type safety                          |
| Tailwind CSS v4  | Styling                              |
| Nuxt Fonts       | Font management                      |
| Nuxt Image       | Image optimization                   |
| Nuxt SEO         | SEO metadata and structured data     |
| Lucide           | Interface icons                      |
| Geist            | Primary typography                   |
| CSS              | Custom design system and transitions |
| Cloudflare Pages | Static hosting                       |

### 2.1 Framework requirements

Use Nuxt 4 conventions.

- Use the Nuxt 4 `app/` directory structure.
- Use Vue Single File Components.
- Use TypeScript for application logic.
- Prefer `<script setup lang="ts">`.
- Use composables only when shared behavior justifies them.
- Use Nuxt auto-imports appropriately.
- Use server-side/static-compatible APIs.
- Avoid unnecessary plugins and global state.

### 2.2 Rendering requirements

The website must use Static Site Generation.

Configure the project to generate all public pages at build time.

Requirements:

- Pre-render the homepage.
- Pre-render the about page.
- Pre-render the project listing.
- Pre-render every published project case study.
- Pre-render other published content pages.
- Ensure dynamic project routes are explicitly included in prerendering.
- Avoid depending on runtime server APIs.
- Ensure the generated website works on Cloudflare Pages.

The website must remain functional when JavaScript is unavailable or disabled, wherever practical.

### 2.3 Dependency policy

The coding agent must:

1. Inspect `package.json`.
2. Inspect `nuxt.config.ts`.
3. Inspect the existing Tailwind integration.
4. Reuse installed packages.
5. Avoid introducing duplicate libraries.
6. Avoid adding UI component libraries.
7. Avoid introducing a CMS or database.
8. Avoid installing animation libraries for simple CSS transitions.

If an essential dependency is missing, explain why before introducing it.

---

# 3. Design System

## 3.1 Design direction

**Design concept: Editorial Engineering.**

The visual identity should combine:

- Dark editorial layouts.
- Large expressive typography.
- Minimal technical details.
- Structured information presentation.
- Restrained accent colors.
- Fine borders and subtle backgrounds.
- Carefully composed project imagery.
- Generous spacing.
- Purposeful interactions.

Avoid the appearance of a generic SaaS landing page.

The portfolio should feel personal, sophisticated and technically mature.

## 3.2 Color system

Use a dark-first color scheme.

Define the following CSS custom properties centrally.

### Core palette

| Token                         | Value     | Purpose              |
| ----------------------------- | --------- | -------------------- |
| `--color-background`          | `#0B0D10` | Main background      |
| `--color-background-elevated` | `#111419` | Elevated sections    |
| `--color-surface`             | `#15191F` | Cards and panels     |
| `--color-surface-hover`       | `#1B2028` | Interactive surfaces |
| `--color-surface-muted`       | `#101318` | Muted areas          |
| `--color-border`              | `#252B33` | Standard borders     |
| `--color-border-strong`       | `#343C47` | Stronger separators  |

### Typography palette

| Token                    | Value     | Purpose                   |
| ------------------------ | --------- | ------------------------- |
| `--color-text-primary`   | `#F1F3F5` | Main headings and content |
| `--color-text-secondary` | `#A0A8B3` | Supporting content        |
| `--color-text-muted`     | `#747E8B` | Secondary metadata        |
| `--color-text-inverse`   | `#0B0D10` | Text on accent surfaces   |

### Accent palette

Use a restrained lime accent.

| Token                   | Value     | Purpose                  |
| ----------------------- | --------- | ------------------------ |
| `--color-accent`        | `#B7E36B` | Primary accent           |
| `--color-accent-hover`  | `#C9EF86` | Hover state              |
| `--color-accent-muted`  | `#26351B` | Subtle accent background |
| `--color-accent-border` | `#526B35` | Accent borders           |

### Semantic colors

| Token             | Value     |
| ----------------- | --------- |
| `--color-success` | `#67C995` |
| `--color-warning` | `#E9B86A` |
| `--color-danger`  | `#E47B7B` |
| `--color-info`    | `#80B7E8` |

Semantic colors must only be used when their meaning is relevant.

Do not introduce unnecessary colorful elements.

### Color implementation

Define design tokens in the global CSS entry point.

Use semantic token names rather than scattering hexadecimal values throughout components.

Tailwind v4 theme variables should expose the design tokens where appropriate.

Do not hardcode a new color every time a component is created.

## 3.3 Typography

### Primary font

Use Geist.

### Font responsibilities

| Font       | Responsibility                                       |
| ---------- | ---------------------------------------------------- |
| Geist Sans | Main interface and content                           |
| Geist Mono | Technical metadata, code references and small labels |

Use Nuxt Fonts if already configured.

### Typography hierarchy

| Element         | Desktop | Mobile  |
| --------------- | ------- | ------- |
| Hero headline   | 64–88px | 42–56px |
| Page headline   | 52–68px | 38–46px |
| Section heading | 32–42px | 28–34px |
| Card heading    | 21–26px | 19–23px |
| Body text       | 16–18px | 15–17px |
| Metadata        | 12–14px | 12–13px |

These are target ranges, not rigid values.

Use responsive typography and avoid excessive line lengths.

### Typography rules

- Use a clear typographic hierarchy.
- Avoid excessive font weights.
- Use medium and semibold weights for important headings.
- Maintain comfortable line height.
- Keep paragraphs readable.
- Avoid uppercase text for entire paragraphs.
- Use uppercase sparingly for technical labels and metadata.

## 3.4 Layout system

Use a consistent layout system.

Recommended values:

| Token                      | Value           |
| -------------------------- | --------------- |
| Main container             | `1200px`        |
| Wide container             | `1320px`        |
| Article container          | `800px`         |
| Desktop horizontal padding | `32px`          |
| Tablet horizontal padding  | `24px`          |
| Mobile horizontal padding  | `20px`          |
| Section spacing            | `112px` desktop |
| Section spacing mobile     | `72px`          |
| Card radius                | `14px`          |
| Large panel radius         | `20px`          |
| Small control radius       | `8px`           |

Use a consistent spacing scale based on Tailwind spacing utilities.

Avoid arbitrary spacing values when a shared scale already provides an appropriate option.

## 3.5 Visual effects

Use:

- Subtle background gradients.
- Restrained radial accent lighting.
- Fine borders.
- Gentle hover transitions.
- Subtle opacity transitions.
- Small translation effects where useful.
- Carefully controlled shadows.

Do not use:

- Excessive glassmorphism.
- Heavy glowing effects.
- Large animated backgrounds.
- Constantly moving elements.
- Unnecessary parallax.
- Particle effects.
- Excessive rounded pill layouts.
- Decorative gradients on every section.

The design must remain visually strong without animation.

---

# 4. Website Information Architecture

The portfolio should contain the following public routes.

| Route          | Page                          |
| -------------- | ----------------------------- |
| `/`            | Homepage                      |
| `/about`       | About                         |
| `/work`        | Selected Projects             |
| `/work/[slug]` | Individual Project Case Study |
| `/engineering` | Engineering Philosophy        |
| `/experience`  | Professional Experience       |
| `/contact`     | Contact                       |

The homepage should provide an overview and link to deeper content.

Do not duplicate entire sections unnecessarily between pages.

The navigation should remain simple.

### Main navigation

- Home
- About
- Work
- Engineering
- Experience
- Contact

On desktop, use a compact horizontal navigation.

On mobile, use an accessible mobile navigation menu.

Include a small personal wordmark:

`KINGSLEY OSEI OPOKU`

The wordmark should be typography-driven rather than a newly invented corporate logo.

---

# 5. Homepage Specification

The homepage is the most important page.

It must communicate the engineer's identity within a few seconds.

## 5.1 Navigation

Create a minimal navigation bar.

Requirements:

- Personal wordmark on the left.
- Main navigation on the right.
- Subtle active-page indication.
- Contact link with restrained accent styling.
- Mobile menu button.
- Optional subtle sticky behavior.
- Accessible keyboard interaction.
- Proper focus states.

Do not make the navigation excessively tall.

## 5.2 Hero section

This is the primary visual statement.

### Content

Eyebrow:

`SOFTWARE ENGINEER / GHANA`

Main headline:

`Software Engineer.`

`Systems Builder.`

Supporting statement:

`I build software systems that solve real operational problems — from business platforms and SaaS products to applications that support complex workflows.`

Primary action:

`Explore My Work`

Secondary action:

`Get in Touch`

Optional availability indicator:

Only display an availability statement if the user has explicitly provided an accurate current status. Never assume the user is available for employment or freelance work.

### Layout

Use an editorial two-column or asymmetrical layout on larger screens if it improves composition.

One side should emphasize typography and introduction.

The other side may contain a restrained technical visual.

Possible technical visual:

- A carefully designed code-inspired composition.
- A small architecture-inspired graphic.
- A structured engineering metadata panel.
- An abstract visual representing systems and connected components.

The technical visual must be original and decorative only.

Do not fabricate live system statistics or production monitoring data.

On mobile, prioritize the headline and introduction.

## 5.3 Engineering snapshot

Create a compact section that communicates engineering focus.

Suggested categories:

- Backend Engineering
- Full-stack Development
- Software Architecture
- Database Design
- API Development & Integrations
- Infrastructure & Deployment

These should be presented as areas of focus, not skill ratings.

Avoid progress bars and percentage-based skill assessments.

## 5.4 Selected work

Display selected public projects.

Each project card should contain:

- Project title.
- Short description.
- Project category.
- Relevant technology stack.
- Project image or visual preview where available.
- Link to its case study.
- External project link where publicly available and authorized.

Use a carefully designed project grid.

Cards should have consistent visual structure while allowing their content to breathe.

Do not create artificial metrics such as:

- Number of users.
- Revenue generated.
- Percentage performance improvements.
- Number of organizations served.

Only display measurable results when verified.

Show a link to `/work` for all published projects.

## 5.5 Engineering philosophy preview

Introduce the engineering philosophy.

Suggested heading:

`Engineering beyond the code.`

Suggested themes:

1. Architecture before unnecessary complexity.
2. Data integrity and sound database design.
3. Performance and operational reliability.
4. Maintainability over short-term convenience.
5. Practical solutions to real problems.

Each theme should have a concise explanation.

Link to `/engineering`.

## 5.6 Experience preview

Display a concise summary of professional experience.

Include only verified positions, organizations, roles and dates.

Use a restrained timeline or structured list.

Do not fabricate employment history.

Link to `/experience`.

## 5.7 Open-source preview

Show selected public GitHub repositories.

GitHub profile:

`https://github.com/quajo-king`

Use curated repository information.

Do not fetch GitHub data dynamically at runtime.

Repository information should be stored locally in structured content files and updated when necessary.

Only include repositories worth presenting professionally.

Include:

- Repository name.
- Description.
- Primary technology.
- GitHub link.

Do not display fabricated stars, contribution numbers or repository activity.

Link to the GitHub profile.

## 5.8 Contact preview

Heading:

`Have something worth building?`

Supporting text:

`I'm interested in meaningful engineering work, thoughtful collaboration and opportunities to build useful software.`

Primary action:

`Get in Touch`

Include verified contact information and relevant professional links.

## 5.9 Footer

The footer should contain:

- Personal name.
- Short professional descriptor.
- Main navigation links.
- GitHub.
- LinkedIn, if a verified profile URL is available.
- Email, if a verified public address is available.
- Copyright year.

Use the current year dynamically.

Do not introduce business branding into the personal portfolio footer.

---

# 6. About Page

Route: `/about`

Purpose: Communicate the person behind the engineering work.

### Required structure

1. Page introduction.
2. Professional background.
3. Engineering interests.
4. Development philosophy.
5. Technical interests.
6. Professional links.
7. Contact CTA.

### Suggested introduction

`I'm Kingsley Osei Opoku, a software engineer interested in building reliable, maintainable software systems that solve practical problems.`

The rest of the biography must be developed from verified existing portfolio content and user-approved information.

Do not invent:

- Educational qualifications.
- Certifications.
- Employment dates.
- Years of experience.
- Awards.
- Professional memberships.
- Personal achievements.

### Writing style

The biography should sound natural, thoughtful and professional.

Avoid exaggerated claims such as:

- World-class engineer.
- Industry-leading developer.
- Revolutionary technology expert.
- Best-in-class software architect.

Let the work demonstrate competence.

---

# 7. Work / Project Listing

Route: `/work`

Purpose: Present selected engineering work.

### Page introduction

Heading:

`Selected Work`

Supporting text:

`A collection of software projects, systems and engineering work focused on solving real-world problems.`

### Project categories

Support categorization using structured metadata.

Suggested categories:

- Business Applications
- SaaS & Platforms
- Enterprise Systems
- Web Applications
- Mobile Applications
- Open Source

Categories must be assigned based on actual project characteristics.

### Project listing requirements

Each project must have:

- Unique slug.
- Title.
- Short description.
- Full description.
- Category.
- Technology stack.
- Project status.
- Visibility.
- Featured status.
- Thumbnail.
- Optional external URL.
- Optional repository URL.
- Optional publication date.

### Filtering

Provide lightweight client-side category filtering if there are enough published projects to justify it.

If there are only a few projects, avoid introducing unnecessary filtering.

Filtering must be accessible and functional.

---

# 8. Project Case Studies

Route: `/work/[slug]`

Case studies are one of the most important differentiators of this portfolio.

The purpose is to show how the engineer approaches real software problems.

A project card alone is insufficient.

## 8.1 Case study structure

Every published case study should support the following sections.

### A. Project introduction

- Project name.
- Short description.
- Category.
- Project image.
- Project status.
- Relevant external links.

### B. Overview

Explain what the software does and who it serves.

### C. Problem

Explain the operational or technical problem the project addresses.

### D. My contribution

Describe the actual work performed by Kingsley.

Clearly distinguish:

- Individual contributions.
- Team contributions.
- Existing functionality.
- New functionality implemented.

Never claim sole authorship of an entire system unless that is accurate.

### E. Engineering challenges

Explain the significant challenges.

Examples may include:

- Complex business workflows.
- Database relationships.
- Data integrity.
- Multi-tenant architecture.
- API integrations.
- Background processing.
- Performance.
- Authentication and authorization.
- Operational reliability.

Only include challenges that actually applied to the project.

### F. Architecture and decisions

Explain relevant architectural decisions.

Where appropriate, discuss:

- Application architecture.
- Database design.
- Service boundaries.
- API design.
- Caching.
- Integration strategy.
- Deployment.
- Security considerations.

Avoid disclosing confidential architecture or proprietary implementation details.

### G. Implementation

Discuss selected technical implementation details.

Use code snippets only when they add meaningful value.

Code blocks should:

- Specify language.
- Have readable formatting.
- Avoid excessive length.
- Contain no credentials or private information.

### H. Outcome

Describe verified results.

If quantitative outcomes are unavailable, explain the delivered functionality or technical accomplishment without inventing numbers.

### I. Technology stack

List only technologies actually used in the project.

### J. Related work

Display links to other relevant projects.

## 8.2 Case study navigation

Each case study should have:

- Back to Work.
- Previous project.
- Next project.
- Related projects.
- Contact CTA.

Handle missing previous/next projects gracefully.

## 8.3 Project visibility

Support the following publication states:

- `draft`
- `published`
- `private`

Only `published` projects may appear publicly.

The listing and dynamic routes must exclude draft and private projects.

A visitor accessing an unpublished project route should receive a proper 404 response.

Do not expose private project content through generated pages, search results, structured data or metadata.

---

# 9. Engineering Philosophy Page

Route: `/engineering`

This page should communicate how Kingsley approaches software development.

It is not a technology catalog.

### Suggested headline

`Good software is more than working code.`

### Required topics

#### 9.1 Architecture and design

Explain the importance of understanding the problem before selecting implementation patterns.

Emphasize:

- Clear boundaries.
- Appropriate abstractions.
- Separation of responsibilities.
- Understandable code organization.
- Avoiding unnecessary complexity.

#### 9.2 Database engineering

Explain the importance of:

- Proper relational design.
- Appropriate indexing.
- Referential integrity.
- Efficient querying.
- Data consistency.
- Thoughtful schema evolution.

#### 9.3 Performance

Discuss:

- Query optimization.
- Efficient data retrieval.
- Caching where appropriate.
- Background processing.
- Resource utilization.
- Measuring before optimizing.

#### 9.4 Maintainability

Explain why software must remain understandable and manageable after its initial development.

Emphasize:

- Consistent conventions.
- Clear naming.
- Meaningful documentation.
- Testable code.
- Practical architecture.
- Controlled technical debt.

#### 9.5 Reliability and security

Discuss:

- Authentication.
- Authorization.
- Input validation.
- Secure configuration.
- Error handling.
- Logging.
- Backup considerations.
- Deployment practices.

#### 9.6 Practical engineering

Explain the difference between engineering for real-world requirements and introducing complexity for its own sake.

The tone should be thoughtful rather than preachy.

Do not present personal opinions as universal industry standards.

---

# 10. Professional Experience Page

Route: `/experience`

Present verified professional experience in chronological order.

### Structure

- Page introduction.
- Professional timeline.
- Responsibilities.
- Technologies and areas of work.
- Relevant accomplishments.
- Selected related projects.

### Data requirements

Every experience record should support:

- Organization.
- Job title.
- Start date.
- End date or current status.
- Description.
- Responsibilities.
- Technologies.
- Location, if appropriate.
- Visibility.

Do not invent or infer employment information.

### Confidentiality

Do not disclose:

- Internal company information.
- Confidential project names.
- Restricted source code.
- Internal infrastructure details.
- Private customer data.
- Proprietary business processes.

Only include information that can legitimately be made public.

If an experience record is not suitable for public display, omit it or use a generalized description only when approved.

---

# 11. Contact Page

Route: `/contact`

Keep the contact page simple and professional.

### Content

Heading:

`Let's talk about building something useful.`

Supporting text:

`For professional opportunities, engineering discussions and meaningful collaborations, feel free to reach out.`

### Contact methods

Use verified information only:

- Public email address.
- GitHub profile.
- LinkedIn profile, if available.
- Other explicitly approved professional channels.

### Contact functionality

Prefer a functional `mailto:` link over introducing a backend contact system.

The email link should:

- Use a verified address.
- Have a clear accessible label.
- Work on desktop and mobile.

Do not create a contact form that silently discards messages.

Do not create a fake submission success state.

---

# 12. Technical Skills and Technologies

Present technical expertise in meaningful groups.

Do not use percentage-based skill bars.

Suggested groups:

### Backend

- PHP
- Laravel
- REST API development

### Frontend

- JavaScript
- TypeScript
- Vue.js
- Nuxt
- React

### Mobile

- React Native, where supported by verified project experience.

### Database and storage

- MySQL
- SQLite
- Redis

### Infrastructure and deployment

- Linux
- Cloudflare
- Web server configuration
- Deployment and application operations

### Development practices

- Software architecture
- Relational database design
- API integrations
- Performance optimization
- Authentication and authorization
- Maintainable application development

**Important:** These are candidate technologies and engineering areas based on known public profile context. Inspect the existing portfolio and GitHub profile information, retain only relevant and supportable skills, and do not imply equal expertise across all technologies.

Avoid presenting every technology ever encountered as a core competency.

---

# 13. Content Management Architecture

This is a static personal portfolio.

There is no need for a database or administrative dashboard.

Content must be maintained through structured local files.

## 13.1 Recommended content structure

Use TypeScript-compatible structured data or Markdown content.

Suggested organization:

```text
content/
├── site.ts
├── navigation.ts
├── about.ts
├── skills.ts
├── experience.ts
├── projects/
│   ├── index.ts
│   └── case-studies/
│       ├── project-one.md
│       └── project-two.md
└── repositories.ts
```

The actual implementation may use Nuxt Content if it is already installed and justified. Otherwise, prefer Nuxt's native content and file-handling capabilities rather than adding an unnecessary dependency.

## 13.2 Central site configuration

Create a centralized site configuration.

It should contain:

- Full name.
- Professional title.
- Site URL.
- Default description.
- Public email, if verified.
- GitHub URL.
- LinkedIn URL, if verified.
- Social sharing image.
- Copyright information.

Avoid repeating personal information throughout components.

## 13.3 Project data model

Create a reusable TypeScript interface.

Conceptual structure:

```ts
interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;

  category: string;

  status: "completed" | "active" | "archived";

  visibility: "draft" | "published" | "private";

  featured: boolean;

  thumbnail?: string;

  technologies: string[];

  role?: string;

  externalUrl?: string;

  repositoryUrl?: string;

  publishedAt?: string;

  sections: ProjectSection[];
}
```

Define a corresponding section model that supports:

- Text.
- Headings.
- Lists.
- Images.
- Code examples.
- Architecture explanations.

Use a type-safe content structure.

Validate project slugs for uniqueness.

Do not allow unpublished projects to be included in generated public pages.

## 13.4 Content quality

All public content must be:

- Grammatically correct.
- Professionally written.
- Consistent in tone.
- Accurate.
- Free from placeholder text.
- Free from fabricated claims.

Where the available information is insufficient, use existing verified public content or leave the content unpublished.

Do not fill gaps with invented stories.

---

# 14. Project and Image Assets

Use actual project screenshots when available and authorized.

Recommended directory:

```text
public/
├── favicon.ico
├── favicon.svg
├── images/
│   ├── profile/
│   ├── projects/
│   ├── architecture/
│   └── social/
└── fonts/
```

Adjust this organization to match Nuxt conventions.

### Image requirements

- Use descriptive filenames.
- Use modern image formats such as WebP or AVIF when appropriate.
- Optimize images before deployment.
- Define image dimensions.
- Provide useful alternative text.
- Avoid oversized images.
- Use appropriate aspect ratios.
- Prevent layout shifts.
- Use lazy loading for below-the-fold imagery.
- Do not lazy-load the primary hero image if it is important to initial rendering.

### Missing images

If a real screenshot is unavailable:

- Use a restrained custom visual treatment.
- Use an abstract technical composition.
- Use typography-driven project artwork.

Do not use random stock photos as project screenshots.

Do not generate fake software interfaces and present them as actual products.

---

# 15. Component Architecture

Build reusable components with clear responsibilities.

Suggested structure:

```text
app/
├── app.vue
├── assets/
│   └── css/
│       └── main.css
├── components/
│   ├── layout/
│   │   ├── AppHeader.vue
│   │   ├── AppFooter.vue
│   │   ├── AppNavigation.vue
│   │   └── MobileNavigation.vue
│   ├── home/
│   │   ├── HeroSection.vue
│   │   ├── EngineeringSnapshot.vue
│   │   ├── FeaturedProjects.vue
│   │   ├── EngineeringPreview.vue
│   │   ├── ExperiencePreview.vue
│   │   ├── OpenSourcePreview.vue
│   │   └── ContactPreview.vue
│   ├── projects/
│   │   ├── ProjectCard.vue
│   │   ├── ProjectGrid.vue
│   │   ├── ProjectHeader.vue
│   │   ├── ProjectMetadata.vue
│   │   ├── ProjectSection.vue
│   │   └── RelatedProjects.vue
│   ├── experience/
│   │   └── ExperienceTimeline.vue
│   ├── ui/
│   │   ├── BaseButton.vue
│   │   ├── SectionHeading.vue
│   │   ├── Container.vue
│   │   ├── TechnologyTag.vue
│   │   ├── SocialLinks.vue
│   │   └── StatusIndicator.vue
│   └── seo/
│       └── StructuredData.vue
├── composables/
├── layouts/
│   └── default.vue
├── pages/
│   ├── index.vue
│   ├── about.vue
│   ├── work/
│   │   ├── index.vue
│   │   └── [slug].vue
│   ├── engineering.vue
│   ├── experience.vue
│   └── contact.vue
├── types/
│   ├── project.ts
│   ├── experience.ts
│   └── content.ts
└── utils/
    ├── projects.ts
    └── formatting.ts
```

This is a suggested organization, not an instruction to create empty abstractions.

Only create files that have a genuine implementation responsibility.

### Component rules

- Components should have a clear purpose.
- Avoid oversized components containing entire pages.
- Avoid splitting every small HTML element into its own component.
- Keep shared logic in composables only when necessary.
- Prefer explicit typed props.
- Avoid unnecessary watchers.
- Avoid global state when local state is sufficient.
- Avoid excessive component nesting.
- Keep content separate from presentation.

---

# 16. Interaction and Animation

Interactions should improve usability without becoming the focus.

### Required interactions

- Navigation links.
- Mobile navigation toggle.
- Active navigation indication.
- Project navigation.
- Project category filtering, where justified.
- External links.
- Contact email action.
- Accessible button states.
- Keyboard navigation.

### Animation principles

Use CSS transitions for:

- Navigation hover states.
- Button interactions.
- Project card hover states.
- Link transitions.
- Subtle section entrance effects, if justified.

Respect `prefers-reduced-motion`.

Avoid introducing an animation dependency unless there is a demonstrable need.

All content must remain visible if animations fail or are disabled.

---

# 17. Responsive Design

The website must be designed mobile-first.

Support:

- Small mobile devices.
- Standard mobile devices.
- Tablets.
- Small laptops.
- Desktop monitors.
- Wide desktop displays.

### Responsive rules

#### Mobile

- Compact navigation.
- Single-column content.
- Readable headline wrapping.
- Appropriate touch targets.
- No horizontal overflow.
- Proper image scaling.
- Comfortable paragraph width.
- Simplified technical visuals where necessary.

#### Tablet

- Balanced two-column layouts where appropriate.
- Properly adjusted project grids.
- Responsive typography and spacing.

#### Desktop

- Editorial two-column compositions.
- Structured project grids.
- Generous whitespace.
- Appropriate maximum content width.

Never assume that a desktop layout will automatically work on mobile.

Test actual breakpoints and intermediate widths.

---

# 18. SEO and Metadata

SEO is required for every public route.

Use Nuxt SEO capabilities already installed.

### Global metadata

Site name:

`Kingsley Osei Opoku`

Default title:

`Kingsley Osei Opoku — Software Engineer & Systems Builder`

Default description:

`Portfolio of Kingsley Osei Opoku, a software engineer building maintainable software systems, business applications and modern web platforms.`

### Page-specific metadata

Every page must have:

- Unique title.
- Unique description.
- Canonical URL.
- Appropriate Open Graph metadata.
- Twitter/X card metadata.
- Relevant social image.

### Structured data

Implement appropriate JSON-LD structured data.

Use:

1. `Person` for the portfolio owner.
2. `WebSite` for the portfolio website.
3. `WebPage` for individual public pages.
4. `SoftwareApplication` only for relevant public project pages where the classification is accurate.
5. `BreadcrumbList` for project case studies.

The Person entity may include:

- Name.
- URL.
- Job title.
- Image, if available.
- SameAs links to verified public profiles.
- Relevant professional descriptions.

Do not invent certifications, employer relationships or other structured-data properties.

### Sitemap and robots

Generate a sitemap containing only public routes.

Exclude:

- Draft projects.
- Private projects.
- Internal implementation routes.
- Non-public resources.

Configure robots metadata appropriately.

### Social sharing

Create a branded Open Graph image.

Suggested composition:

`KINGSLEY OSEI OPOKU`

`SOFTWARE ENGINEER. SYSTEMS BUILDER.`

Use the established visual identity.

Recommended dimensions: 1200 × 630.

---

# 19. Accessibility

Accessibility is a development requirement.

Implement:

- Semantic HTML.
- Correct heading hierarchy.
- Descriptive link text.
- Accessible navigation.
- Keyboard-accessible controls.
- Visible focus indicators.
- Sufficient color contrast.
- Alternative text for meaningful images.
- Appropriate ARIA attributes.
- Reduced-motion support.
- Accessible mobile navigation.
- Proper form and input labeling if any form is introduced.

Do not use clickable `div` elements when semantic buttons or links are appropriate.

Do not use color as the only indicator of meaning.

Target WCAG 2.2 AA.

---

# 20. Performance and Optimization

Performance is important because the website is intended to be statically hosted.

### Requirements

- Prefer static HTML generation.
- Minimize JavaScript shipped to the browser.
- Avoid unnecessary client-side hydration.
- Optimize images.
- Use appropriate font loading.
- Avoid layout shifts.
- Avoid unnecessary third-party scripts.
- Avoid oversized dependencies.
- Keep CSS organized.
- Use lazy loading appropriately.
- Avoid unnecessary runtime API requests.

### Performance targets

Aim for:

| Metric                    | Target            |
| ------------------------- | ----------------- |
| Lighthouse Performance    | 95+               |
| Lighthouse Accessibility  | 95+               |
| Lighthouse Best Practices | 95+               |
| Lighthouse SEO            | 95+               |
| CLS                       | Below 0.1         |
| LCP                       | Below 2.5 seconds |
| INP                       | Below 200ms       |

These are optimization targets, not permission to compromise accessibility or functionality.

Test production builds rather than relying exclusively on development-server results.

---

# 21. Security and Privacy

Although this is a static portfolio, apply sensible security practices.

- Never commit secrets.
- Do not expose private email addresses.
- Do not expose confidential project information.
- Do not embed private API tokens.
- Do not expose internal environment variables.
- Do not include private customer information.
- Do not publish private source code.
- Avoid unnecessary tracking scripts.
- Avoid collecting visitor information without a clear purpose.
- Use safe external link attributes where appropriate.
- Configure appropriate security headers through the hosting configuration where supported.

Do not introduce authentication or user accounts.

There is no need for a backend.

---

# 22. Cloudflare Pages Deployment

The project will be deployed to Cloudflare Pages.

### Deployment requirements

- Use Nuxt's static generation.
- Configure the correct static output directory.
- Ensure all public routes are generated.
- Ensure assets resolve correctly.
- Avoid server-only runtime dependencies.
- Avoid reliance on Node.js server execution after deployment.
- Ensure trailing slash behavior is consistent.
- Ensure deep project URLs work after direct browser navigation and refresh.

Inspect the installed Nuxt version and its generated output before deciding the final build configuration.

Do not assume a deployment directory without verifying the actual Nuxt output.

### Build validation

The agent must execute the project's production build and static generation commands.

Resolve all build errors and warnings that indicate actual problems.

---

# 23. Testing and Quality Assurance

The deliverable must be tested.

### Functional testing

Verify:

- Homepage loads.
- Navigation works.
- Mobile navigation works.
- All public pages load.
- Project listing works.
- Project case studies work.
- Unpublished projects are inaccessible.
- External links work.
- Contact links work.
- Footer links work.
- 404 handling works.
- No broken images exist.

### Responsive testing

Test at representative widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1280px.
- 1440px.

### Accessibility testing

Verify:

- Keyboard navigation.
- Focus states.
- Semantic structure.
- Contrast.
- Image alternatives.
- Mobile navigation accessibility.
- Reduced-motion behavior.

### Technical validation

Run:

- Type checking.
- Linting.
- Production build.
- Static generation.
- Any existing automated tests.

Do not claim that a test passed unless it was actually executed.

---

# 24. Content Integrity and Public Disclosure Rules

This section is particularly important.

The portfolio is a personal professional website. It must not become an advertisement for unrelated businesses or an uncontrolled publication of private development work.

### Identity separation

The portfolio must represent Kingsley Osei Opoku personally.

Do not introduce:

- Corporate branding.
- Business slogans.
- Business service catalogs.
- Business pricing.
- Business registration information.
- Unrelated company marketing.
- Corporate product sales CTAs.

Do not add Softview Ghana branding or make the portfolio a business website.

### Project disclosure

A project appearing in previous conversations, development plans or private repositories does not automatically qualify for public presentation.

Before publishing project information:

1. Inspect the existing public portfolio.
2. Review existing publicly disclosed project information.
3. Identify what can legitimately remain public.
4. Avoid publishing confidential or unreleased projects.
5. Do not reveal proprietary implementation details.
6. Do not fabricate a project narrative to fill a case study.

In particular, do not automatically add private or restricted work, including eSchool Ghana, EPSSP or other projects that have not been explicitly approved for public disclosure.

Existing public portfolio entries should not automatically be treated as authorization to disclose additional details beyond what they already reveal.

### Professional credibility

Never invent:

- Job titles.
- Employment history.
- Years of experience.
- Education.
- Certifications.
- Project ownership.
- Customer names.
- Revenue figures.
- Performance improvements.
- User statistics.
- Project outcomes.

Accuracy takes priority over completeness.

---

# 25. Error Handling and Empty States

Implement graceful handling for missing content.

Examples:

- No published projects: display a deliberate empty state or omit the section.
- Missing project image: use a consistent visual fallback.
- Missing social profile: omit the corresponding link.
- Missing previous project: omit previous navigation.
- Missing contact email: do not generate a non-functional email link.
- Unknown project slug: display a proper 404 page.

Avoid rendering empty headings, broken placeholders or undefined values.

Create a custom 404 page that follows the established design system.

Suggested message:

`This page doesn't exist or is no longer available.`

Provide a link back to the homepage.

---

# 26. Maintainability and Code Quality

Maintainability is a core product requirement.

The project must be straightforward for another developer or AI coding agent to understand.

### Code organization

- Use consistent naming conventions.
- Keep business-independent presentation logic separate from content.
- Keep project content structured.
- Use strict TypeScript where practical.
- Avoid `any` unless genuinely necessary.
- Avoid duplicated content.
- Avoid unnecessary abstractions.
- Avoid excessively large components.
- Avoid tightly coupled components.
- Use meaningful component names.
- Document non-obvious decisions.

### Documentation

Provide:

`README.md`

The README must explain:

1. Project overview.
2. Technology stack.
3. Prerequisites.
4. Local development.
5. Project structure.
6. Content management.
7. How to add a project.
8. How to publish or unpublish a project.
9. Image requirements.
10. SEO configuration.
11. Static generation.
12. Cloudflare Pages deployment.
13. Build and validation commands.

Also provide:

`AGENTS.md`

This should contain concise project-specific instructions for future AI coding agents.

It must document:

- Architecture conventions.
- Design tokens.
- Component conventions.
- Content management rules.
- SEO requirements.
- Accessibility requirements.
- Public disclosure restrictions.
- Build and testing commands.

Do not duplicate the entire README inside AGENTS.md.

---

# 27. Implementation Phases

The coding agent should implement the complete portfolio in the following sequence.

## Phase 1 — Project inspection and foundation

- Inspect the existing scaffold.
- Inspect dependencies.
- Inspect Nuxt configuration.
- Inspect Tailwind configuration.
- Identify existing reusable assets.
- Establish the application architecture.
- Create the global design tokens.
- Configure typography.
- Establish the default layout.

Deliverable: Working design foundation.

## Phase 2 — Shared components

Implement:

- Header.
- Navigation.
- Footer.
- Container.
- Buttons.
- Section headings.
- Technology tags.
- Project cards.
- Reusable metadata components.

Deliverable: Reusable UI foundation.

## Phase 3 — Homepage

Implement every homepage section:

- Hero.
- Engineering snapshot.
- Selected work.
- Engineering philosophy preview.
- Experience preview.
- Open-source preview.
- Contact preview.
- Footer.

Deliverable: Complete homepage.

## Phase 4 — Content architecture

Implement:

- Central site configuration.
- Project data structures.
- Experience data structures.
- Skills.
- Repository data.
- Content visibility.
- Content validation.
- Project lookup utilities.

Deliverable: Maintainable content system.

## Phase 5 — Internal pages

Implement:

- About.
- Work listing.
- Project case studies.
- Engineering philosophy.
- Professional experience.
- Contact.
- 404.

Deliverable: Complete public website.

## Phase 6 — SEO and accessibility

Implement:

- Metadata.
- Canonical URLs.
- Open Graph.
- Structured data.
- Sitemap.
- Robots.
- Keyboard navigation.
- Accessibility improvements.

Deliverable: Search-engine-ready and accessible portfolio.

## Phase 7 — Optimization

Implement:

- Responsive refinements.
- Image optimization.
- Font optimization.
- Performance improvements.
- Motion preferences.
- Production configuration.

Deliverable: Production-ready implementation.

## Phase 8 — Testing and documentation

- Run linting.
- Run type checking.
- Generate the static website.
- Validate all routes.
- Test mobile layouts.
- Test interactions.
- Review generated HTML.
- Review SEO metadata.
- Write README.
- Write AGENTS.md.
- Produce a final implementation report.

Deliverable: Complete, documented and validated portfolio.

---

# 28. Definition of Done

The implementation is complete only when all the following conditions are satisfied.

## Product

- [ ] Complete homepage.
- [ ] About page.
- [ ] Project listing.
- [ ] Individual project case studies.
- [ ] Engineering philosophy page.
- [ ] Experience page.
- [ ] Contact page.
- [ ] Custom 404 page.
- [ ] Consistent navigation and footer.

## Design

- [ ] Design tokens implemented.
- [ ] Typography implemented.
- [ ] Consistent spacing.
- [ ] Responsive layouts.
- [ ] Dark editorial aesthetic.
- [ ] Consistent interactive states.
- [ ] No generic template appearance.
- [ ] No unnecessary decorative effects.

## Engineering

- [ ] Nuxt 4 conventions respected.
- [ ] TypeScript implemented.
- [ ] Tailwind CSS v4 used correctly.
- [ ] Reusable components.
- [ ] Structured content.
- [ ] Project visibility enforced.
- [ ] No unnecessary backend.
- [ ] No unnecessary dependencies.
- [ ] Maintainable code organization.

## SEO and performance

- [ ] Page-specific metadata.
- [ ] Canonical URLs.
- [ ] Open Graph.
- [ ] Structured data.
- [ ] Sitemap.
- [ ] Robots configuration.
- [ ] Optimized images.
- [ ] Static generation.
- [ ] Production build successful.

## Quality

- [ ] No broken links.
- [ ] No missing images.
- [ ] No console errors.
- [ ] No fabricated content.
- [ ] No confidential information.
- [ ] No horizontal overflow.
- [ ] Accessibility reviewed.
- [ ] Responsive testing completed.
- [ ] README completed.
- [ ] AGENTS.md completed.

---

# 29. Final Instructions to GitHub Copilot

You are responsible for implementing this entire portfolio from the existing scaffold to a finished production-ready deliverable.

You are not being asked to produce a prototype, a design proposal or a partially implemented homepage.

You must deliver the complete website.

Follow these instructions:

1. Read this specification completely before implementation.
2. Inspect the existing project before modifying anything.
3. Respect the installed dependencies and existing project configuration.
4. Do not recreate the scaffold.
5. Do not ask the user to make ordinary implementation decisions already covered by this specification.
6. Make reasonable engineering decisions within the established architecture and design direction.
7. Prioritize visual quality, content accuracy, responsiveness and maintainability equally.
8. Implement every required public page.
9. Do not leave placeholder components, empty pages or non-functional controls.
10. Do not fabricate project content or professional accomplishments.
11. Respect all public disclosure restrictions.
12. Do not introduce business branding.
13. Do not introduce unnecessary backend functionality.
14. Do not introduce unnecessary dependencies.
15. Ensure the website is fully compatible with static generation.
16. Validate the implementation using actual build and test commands.
17. Document the completed architecture and maintenance procedures.

### Working methodology

Work phase by phase, but do not stop after producing a plan.

Continue implementation through all phases.

Before making architectural changes, inspect the existing project and reuse appropriate existing functionality.

If a specific piece of content is unavailable, use verified public content where possible. Otherwise, leave that content unpublished rather than inventing it.

If a missing piece of information prevents a truthful public presentation, record it in the final report as a content item requiring owner input.

Do not block implementation of unrelated sections because one content item is missing.

### Final deliverable

At completion, provide a concise report containing:

- Implemented pages.
- Implemented components.
- Content architecture.
- Design system implementation.
- SEO implementation.
- Static generation configuration.
- Dependencies introduced, if any.
- Tests and commands executed.
- Build results.
- Remaining issues.
- Content requiring owner approval.
- Cloudflare Pages deployment instructions.

**The final result must be a complete, polished, maintainable personal software engineering portfolio that accurately represents Kingsley Osei Opoku as a software engineer and systems builder.**

---

# END OF IMPLEMENTATION SPECIFICATION
