<script setup lang="ts">
import { site } from '~/data/site'
import { experiences } from '~/data/experience'

const publishedExperiences = experiences.filter(item => item.visibility === 'published')

useSeoMeta({
  title: 'About — Kingsley Osei Opoku',
  description: 'Meet Kingsley Osei Opoku, a full-stack software engineer and systems builder in Accra, Ghana, focused on practical, maintainable software.',
  ogTitle: 'About — Kingsley Osei Opoku',
  ogDescription: 'Full-stack software engineer and systems builder focused on practical, maintainable software.',
  ogType: 'profile'
})
useHead({ link: [{ rel: 'canonical', href: `${site.url}/about` }] })
</script>

<template>
  <div class="container-wide">
    <header class="grid gap-8 border-b border-border py-16 sm:py-20 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:py-28">
      <div>
        <p class="eyebrow">About <span aria-hidden="true">/</span> {{ site.location }}</p>
        <h1 class="page-headline mt-6 max-w-[13ch]">
          I build software with the <span class="text-accent">whole system</span> in mind.
        </h1>
      </div>
      <p class="max-w-sm text-base leading-7 text-secondary sm:text-lg sm:leading-8">
        I’m {{ site.name }}, a full-stack engineer and systems builder. I care about how software fits real workflows, from the interface people use to the data and logic behind it.
      </p>
    </header>

    <section class="grid gap-8 border-b border-border py-12 sm:py-16 md:grid-cols-[200px_1fr] md:gap-12 md:py-20">
      <h2 class="eyebrow pt-1">My perspective</h2>
      <div class="max-w-3xl space-y-5 text-base leading-8 text-secondary sm:text-lg">
        <p>
          I’m interested in the complete shape of an application: understanding the need, modelling the information, building the backend and API, and making the interface clear to use.
        </p>
        <p>
          My work spans backend development and full-stack software, including business applications, database design and integrations. I prefer solutions that address the real requirement without making the system harder to understand or maintain.
        </p>
      </div>
    </section>

    <section class="grid gap-8 border-b border-border py-12 sm:py-16 md:grid-cols-[200px_1fr] md:gap-12 md:py-20">
      <div>
        <p class="eyebrow">Professional background</p>
        <h2 class="section-heading mt-4 text-3xl">The work, in context.</h2>
        <NuxtLink to="/experience" class="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
          Full experience <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
      <div>
        <article v-for="(experience, index) in publishedExperiences" :key="experience.organization" class="grid gap-5 py-7 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:gap-8" :class="{ 'border-t border-border': index > 0 }">
          <div>
            <div class="flex flex-wrap gap-x-4 gap-y-1">
              <p v-if="experience.startDate" class="eyebrow">
                {{ experience.startDate }} – {{ experience.current ? 'Present' : experience.endDate }}
              </p>
              <p class="eyebrow">{{ experience.location }}</p>
            </div>
            <h3 class="mt-2 text-xl font-semibold tracking-tight">{{ experience.title }}</h3>
            <p class="mt-1 text-secondary">{{ experience.organization }}</p>
            <p class="muted mt-4 max-w-2xl text-sm leading-7">{{ experience.description }}</p>
            <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-secondary">
              <li v-for="responsibility in experience.responsibilities" :key="responsibility" class="flex items-start gap-2">
                <span class="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                {{ responsibility }}
              </li>
            </ul>
          </div>
          <ul class="flex flex-wrap content-start gap-2 sm:max-w-56 sm:justify-end" :aria-label="`${experience.title} technologies and areas`">
            <li v-for="technology in experience.technologies" :key="technology" class="h-fit rounded-full border border-border px-3 py-1.5 font-mono text-[10px] text-secondary">
              {{ technology }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section class="grid gap-8 border-b border-border py-12 sm:py-16 md:grid-cols-[200px_1fr] md:gap-12 md:py-20">
      <h2 class="eyebrow pt-1">Outside the implementation</h2>
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <p class="max-w-2xl text-base leading-8 text-secondary sm:text-lg">
          Good engineering is a balance of clear design, dependable delivery and respect for the people who will use and maintain the result.
        </p>
        <NuxtLink to="/engineering" class="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
          My engineering approach <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
    </section>

    <footer class="flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
      <p class="text-lg font-medium tracking-tight">Have a thoughtful problem to work through?</p>
      <div class="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a :href="`mailto:${site.email}`" class="font-medium text-accent transition-ui hover:text-accent-hover">Email me <span aria-hidden="true">↗</span></a>
        <a :href="site.github" target="_blank" rel="noopener noreferrer" class="text-secondary transition-ui hover:text-ink">GitHub <span aria-hidden="true">↗</span></a>
        <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="text-secondary transition-ui hover:text-ink">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  </div>
</template>
