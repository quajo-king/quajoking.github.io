<script setup lang="ts">
import { computed, ref } from 'vue'
import { site } from '~/data/site'
import { getPublishedProjects } from '~/utils/projects'
const projects = getPublishedProjects()
const categories = ['All', ...new Set(projects.map(project => project.category))]
const active = ref('All')
const filtered = computed(() => active.value === 'All' ? projects : projects.filter(project => project.category === active.value))
useSeoMeta({ title: 'Selected Work — Kingsley Osei Opoku', description: 'Selected software projects and engineering work by Kingsley Osei Opoku.' })
useHead({ link: [{ rel: 'canonical', href: `${site.url}/work` }] })
</script>

<template>
  <div class="container-main py-16 md:py-24">
    <header>
      <p class="eyebrow">PORTFOLIO</p>
      <h1 class="page-headline mt-5">Selected Work</h1>
      <p class="mt-6 max-w-162.5 text-lg leading-8 muted">A collection of software projects, systems and engineering work focused on solving real-world problems.</p>
    </header>
    <div v-if="categories.length > 2" class="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      <button v-for="category in categories" :key="category" type="button" class="min-h-10 rounded-lg border px-4 text-sm transition-ui" :class="active === category ? 'border-accent-border bg-accent-muted text-accent' : 'border-border text-secondary'" :aria-pressed="active === category" @click="active = category">{{ category }}</button>
    </div>
    <div v-if="filtered.length" class="mt-10 grid md:grid-cols-2 gap-5">
      <ProjectCard v-for="project in filtered" :key="project.slug" :project="project" />
    </div>
    <div v-else class="mt-10 surface-card p-8 muted">No projects are currently published in this category.</div>
  </div>
</template>
