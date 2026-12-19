<script setup lang="ts">
  import { site } from '~/data/site'
  import { experiences } from '~/data/experience'
  import { repositories } from '~/data/repositories'
  import { getPublishedProjects } from '~/utils/projects'

  const projects = getPublishedProjects()
  const publishedExperiences = experiences.filter(item => item.visibility === 'published')
  const focusAreas = [
    'Backend engineering',
    'Full-stack development',
    'Software architecture',
    'Database design',
    'API development',
    'Infrastructure & deployment'
  ]
  const toolsets = ['PHP • Laravel', 'Vue.js • Nuxt.js', 'React & React Native', 'TypeScript', 'MySQL • SQLite', 'APIs • Integrations']
  const principles = [
    {
      number: '01',
      title: 'Understand the problem',
      text: 'Start with the real workflow, constraints and people the software needs to serve.'
    },
    {
      number: '02',
      title: 'Choose a clear shape',
      text: 'Design sensible boundaries and data structures before adding complexity.'
    },
    {
      number: '03',
      title: 'Build for what\'s next',
      text: 'Keep implementation dependable and understandable as the software changes.'
    }
  ]

  useSeoMeta({
    title: 'Kingsley Osei Opoku — Software Engineer & Systems Builder',
    description: site.description,
    ogTitle: 'Kingsley Osei Opoku — Software Engineer & Systems Builder',
    ogDescription: site.description,
    ogType: 'profile',
    ogUrl: site.url,
    ogImage: `${site.url}${site.socialImage}`,
    twitterCard: 'summary_large_image'
  })

  useHead({
    link: [{ rel: 'canonical', href: site.url }],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        url: site.url,
        jobTitle: 'Software Engineer',
        address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
        sameAs: [site.github, site.linkedin, site.facebook, site.instagram],
        image: {
          '@type': 'ImageObject',
          url: `${site.url}/images/kingsley.png`,
          width: 450,
          height: 450
        }
      })
    }]
  })
</script>

<template>
  <div>
    <section
      class="container-wide grid gap-12 py-16 sm:py-20 md:grid-cols-[1.15fr_.85fr] md:items-center md:gap-16 md:py-28">
      <div>
        <p class="eyebrow flex items-center gap-3">
          <span class="size-2 rounded-full bg-accent" aria-hidden="true"></span>
          Software engineer <span aria-hidden="true">/</span> Accra, Ghana
        </p>
        <h1 class="mt-7 max-w-[11ch] text-[clamp(3.35rem,9vw,7.25rem)] font-semibold leading-[.91] tracking-[-.08em]">
          Building software <span class="text-accent">that works.</span>
        </h1>
        <p class="mt-7 max-w-xl text-lg leading-8 text-secondary sm:text-xl sm:leading-9">
          I'm {{ site.name }}, a software engineer focused on clear, dependable systems for real-world workflows.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <BaseButton :to="`${site.whatsappLink}`">Let's talk <span class="ml-2" aria-hidden="true">↗</span>
          </BaseButton>
          <BaseButton to="/work" variant="secondary">Explore my work</BaseButton>
        </div>
        <div class="mt-9 flex flex-wrap gap-x-5 gap-y-3 text-sm text-secondary">
          <a :href="site.github" target="_blank" rel="noopener noreferrer"
            class="transition-ui hover:text-accent">GitHub <span aria-hidden="true">↗</span></a>
          <a :href="site.linkedin" target="_blank" rel="noopener noreferrer"
            class="transition-ui hover:text-accent">LinkedIn <span aria-hidden="true">↗</span></a>
          <NuxtLink to="/about" class="transition-ui hover:text-accent">More about me <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-116 md:ml-auto">
        <div class="absolute -inset-3 rounded-4xl border border-border sm:-inset-5" aria-hidden="true"></div>
        <div class="relative overflow-hidden rounded-3xl border border-border bg-elevated p-3 sm:p-4">
          <img :src="site.portrait" :alt="`Portrait of ${site.name}`" width="640" height="720" fetchpriority="high"
            class="aspect-4/4.5 w-full rounded-[1.1rem] object-cover">
          <div class="flex items-center justify-between gap-4 px-2 pb-1 pt-4 sm:px-3 sm:pt-5">
            <div>
              <p class="font-medium">{{ site.name }}</p>
              <p class="muted mt-1 text-sm">{{ site.title }}</p>
            </div>
            <span
              class="shrink-0 rounded-full border border-accent-border bg-accent-muted px-3 py-1.5 font-mono text-[10px] text-accent">
              ACCRA, GH
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-border bg-elevated">
      <div class="container-wide grid gap-6 py-8 md:grid-cols-[10rem_1fr] md:items-center md:py-10">
        <p class="eyebrow">Areas of focus</p>
        <ul class="flex flex-wrap gap-2">
          <li v-for="area in focusAreas" :key="area"
            class="rounded-full border border-border px-3.5 py-2 text-sm text-secondary sm:px-4">
            {{ area }}
          </li>
        </ul>
      </div>
    </section>

    <section class="container-wide py-20 sm:py-24 md:py-32">
      <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p class="eyebrow">Selected work</p>
          <h2 class="section-heading mt-4">Useful software, built with care.</h2>
        </div>
        <NuxtLink to="/work"
          class="inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
          View all work <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
      <div v-if="projects.length" class="mt-9 grid gap-5 sm:grid-cols-2">
        <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
      </div>
      <p v-else class="muted mt-8 border-t border-border py-8">New work will be shared here as it is
        ready to publish.</p>
    </section>

    <section class="border-y border-border bg-elevated">
      <div class="container-wide grid gap-12 py-20 sm:py-24 md:grid-cols-[.8fr_1.2fr] md:py-28">
        <div>
          <p class="eyebrow">How I approach the work</p>
          <h2 class="section-heading mt-4">Good engineering is a practice.</h2>
          <p class="muted mt-5 max-w-sm text-sm leading-7">
            Clear decisions, sound foundations and respect for the people who use and maintain the software.
          </p>
          <NuxtLink to="/engineering"
            class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
            My engineering approach <span aria-hidden="true">↗</span>
          </NuxtLink>
          <div class="mt-8 flex flex-wrap gap-2">
            <span v-for="toolset in toolsets" :key="toolset"
              class="rounded-full border border-border px-3 py-1.5 font-mono text-[10px] text-secondary">
              {{ toolset }}
            </span>
          </div>
        </div>
        <div class="border-t border-border">
          <article v-for="principle in principles" :key="principle.number"
            class="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
            <span class="font-mono text-xs text-subtle">{{ principle.number }}</span>
            <div>
              <h3 class="font-medium">{{ principle.title }}</h3>
              <p class="muted mt-2 max-w-xl text-sm leading-6">{{ principle.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="experience" class="container-wide grid gap-10 py-20 sm:py-24 md:grid-cols-[.8fr_1.2fr] md:py-28">
      <div>
        <p class="eyebrow">Experience</p>
        <h2 class="section-heading mt-4">Building software with people.</h2>
        <NuxtLink to="/experience"
          class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
          Professional experience <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
      <div class="border-t border-border">
        <article v-for="experience in publishedExperiences" :key="experience.organization"
          class="grid gap-2 border-b border-border py-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6">
          <div>
            <h3 class="font-medium">{{ experience.title }}</h3>
            <p class="muted mt-1 text-sm">{{ experience.organization }}</p>
          </div>
          <div class="flex flex-col gap-1 sm:items-end">
            <p v-if="experience.startDate" class="eyebrow">
              {{ experience.startDate }} – {{ experience.current ? 'Present' : experience.endDate }}
            </p>
            <p class="eyebrow">{{ experience.location }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="container-wide pb-20 sm:pb-24 md:pb-28">
      <div class="grid gap-8 border-t border-border pt-10 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <p class="eyebrow">Around the web</p>
          <h2 class="section-heading mt-4">Open-source projects.</h2>
          <a :href="site.github" target="_blank" rel="noopener noreferrer"
            class="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <a v-for="repo in repositories" :key="repo.name" :href="repo.url" target="_blank" rel="noopener noreferrer"
            class="surface-card p-5 transition-ui hover:border-border-strong hover:bg-(--color-surface)">
            <p class="font-medium">{{ repo.name }} <span class="text-accent" aria-hidden="true">↗</span>
            </p>
            <p class="muted mt-2 text-sm leading-6">{{ repo.description }}</p>
            <p class="mt-5 font-mono text-[11px] text-subtle">{{ repo.technology }}</p>
          </a>
        </div>
      </div>
    </section>

    <section class="container-wide pb-12">
      <div class="relative overflow-hidden rounded-2xl border border-border bg-elevated px-6 py-9 sm:px-10 sm:py-12">
        <div class="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full border border-border"
          aria-hidden="true"></div>
        <div class="pointer-events-none absolute -right-4 -top-12 size-40 rounded-full border border-border"
          aria-hidden="true"></div>
        <div class="relative max-w-2xl">
          <p class="eyebrow">Have a good problem to solve?</p>
          <h2 class="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-.065em]">
            Let's make something useful.
          </h2>
          <p class="muted mt-4 max-w-xl leading-7">
            I'm open to meaningful engineering work, thoughtful collaboration and
            conversations about building better software.
          </p>
          <BaseButton :to="`${site.whatsappLink}`" external class="mt-7">
            Get in touch <span class="ml-2" aria-hidden="true">↗</span></BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>
