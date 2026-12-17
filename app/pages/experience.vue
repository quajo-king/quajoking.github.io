<script setup lang="ts">
import { site } from '~/data/site'
import { experiences } from '~/data/experience'

const publishedExperiences = experiences.filter(item => item.visibility === 'published')

useSeoMeta({
  title: 'Professional Experience — Kingsley Osei Opoku',
  description: 'Explore Kingsley Osei Opoku\'s published experience in backend and full-stack software engineering, application development and technical delivery.',
  ogTitle: 'Professional Experience — Kingsley Osei Opoku',
  ogDescription: 'Published software engineering roles and areas of responsibility.',
  ogType: 'profile'
})
useHead({ link: [{ rel: 'canonical', href: `${site.url}/experience` }] })
</script>

<template>
  <div class="container-wide">
    <header class="grid gap-8 border-b border-border py-16 sm:py-20 md:grid-cols-[1fr_.65fr] md:items-end md:gap-16 md:py-28">
      <div>
        <p class="eyebrow">Experience <span aria-hidden="true">/</span> {{ site.location }}</p>
        <h1 class="page-headline mt-6 max-w-[12ch]">Engineering work, <span class="text-accent">in context.</span></h1>
      </div>
      <div class="max-w-lg md:pb-2">
        <p class="text-lg leading-8 text-secondary">
          My professional work spans backend development, full-stack engineering and software delivery. Here’s a closer look at the roles and responsibilities I can share publicly.
        </p>
        <NuxtLink to="/work" class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-ui hover:text-accent-hover">
          See selected projects <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
    </header>

    <section class="grid gap-8 border-b border-border py-10 sm:grid-cols-[200px_1fr] sm:gap-12 sm:py-12" aria-label="Experience overview">
      <h2 class="eyebrow pt-1">Across my roles</h2>
      <ul class="flex flex-wrap gap-2.5">
        <li class="rounded-full border border-border px-4 py-2 text-sm text-secondary">Backend development</li>
        <li class="rounded-full border border-border px-4 py-2 text-sm text-secondary">Full-stack implementation</li>
        <li class="rounded-full border border-border px-4 py-2 text-sm text-secondary">APIs & integrations</li>
        <li class="rounded-full border border-border px-4 py-2 text-sm text-secondary">Technical delivery</li>
      </ul>
    </section>

    <section class="py-16 sm:py-20 md:py-24" aria-labelledby="roles-heading">
      <div class="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="eyebrow">Published roles</p>
          <h2 id="roles-heading" class="section-heading mt-3">What I’ve worked on.</h2>
        </div>
        <p class="muted text-sm">Role details are shared as publicly approved.</p>
      </div>

      <div v-if="publishedExperiences.length" class="grid gap-5">
        <article
          v-for="experience in publishedExperiences"
          :key="experience.organization"
          class="surface-card overflow-hidden"
        >
          <div class="grid md:grid-cols-[minmax(0,1.05fr)_minmax(18rem,.95fr)]">
            <div class="border-b border-border p-6 sm:p-8 md:border-b-0 md:border-r">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p class="eyebrow">{{ experience.organization }}</p>
                <div class="flex flex-wrap items-center gap-3">
                  <span v-if="experience.startDate" class="eyebrow">
                    {{ experience.startDate }} – {{ experience.current ? 'Present' : experience.endDate }}
                  </span>
                  <span v-if="experience.location" class="rounded-full border border-accent-border bg-accent-muted px-3 py-1 font-mono text-[10px] text-accent">
                    {{ experience.location }}
                  </span>
                </div>
              </div>
              <h3 class="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{{ experience.title }}</h3>
              <p class="muted mt-4 max-w-xl text-sm leading-7">{{ experience.description }}</p>

              <div class="mt-7">
                <h4 class="text-sm font-semibold">Areas and technologies</h4>
                <ul class="mt-3 flex flex-wrap gap-2">
                  <li
                    v-for="technology in experience.technologies"
                    :key="technology"
                    class="rounded-md border border-border px-3 py-1.5 font-mono text-[11px] text-secondary"
                  >
                    {{ technology }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="p-6 sm:p-8">
              <h4 class="eyebrow">Responsibilities</h4>
              <ul class="mt-5 divide-y divide-border">
                <li v-for="responsibility in experience.responsibilities" :key="responsibility" class="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                  <span class="text-sm leading-6">{{ responsibility }}</span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
      <p v-else class="surface-card muted p-6 sm:p-8">Professional experience will be shared here when approved for publication.</p>
    </section>

    <footer class="flex flex-col gap-5 border-t border-border py-9 sm:flex-row sm:items-center sm:justify-between sm:py-11">
      <div>
        <p class="font-medium">Interested in working together?</p>
        <p class="muted mt-1 text-sm">Let’s talk about the problem you’re solving.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a :href="`mailto:${site.email}`" class="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-inverse transition-ui hover:bg-accent-hover">
          Get in touch <span class="ml-2" aria-hidden="true">↗</span>
        </a>
        <NuxtLink to="/engineering" class="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium transition-ui hover:border-border-strong">
          Engineering approach
        </NuxtLink>
      </div>
    </footer>
  </div>
</template>
