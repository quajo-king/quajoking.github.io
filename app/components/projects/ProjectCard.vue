<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '~/types/project'

const props = defineProps<{ project: Project }>()
const projectUrl = computed(() => props.project.externalUrl ?? props.project.repositoryUrl)
const projectLinkLabel = computed(() => props.project.externalUrl
  ? `Open ${props.project.title} website`
  : `Open ${props.project.title} repository`)
</script>
<template>
  <article class="surface-card group overflow-hidden transition-ui hover:border-[var(--color-border-strong)]">
      <div class="relative aspect-[16/9] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-muted)]" aria-hidden="true">
        <div class="absolute inset-0" style="background: radial-gradient(ellipse at 74% 20%, color-mix(in srgb, var(--color-accent) 11%, transparent), transparent 42%), linear-gradient(140deg, var(--color-surface-muted), var(--color-surface) 75%);"></div>
        <div v-if="project.previewUrl" class="absolute inset-x-7 bottom-0 top-7 rounded-t-xl border border-[var(--color-border-strong)] bg-[var(--color-background-elevated)] p-3 transition-ui group-hover:-translate-y-1 sm:inset-x-10 sm:top-9 sm:p-4">
          <div class="flex items-center justify-between border-b border-[var(--color-border)] pb-2">
            <div class="flex items-center gap-2">
              <span class="size-1.5 rounded-full bg-[var(--color-accent)]"></span>
              <span class="font-mono text-[10px] tracking-wide text-secondary">{{ project.title }}</span>
            </div>
            <div class="flex gap-1.5">
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
            </div>
          </div>
          <div class="mt-2 h-[calc(100%-1.5rem)] overflow-hidden rounded-md border border-[var(--color-border)] bg-white">
            <iframe
              :src="project.previewUrl"
              :title="`${project.title} website preview`"
              sandbox="allow-scripts allow-same-origin"
              referrerpolicy="no-referrer"
              loading="lazy"
              tabindex="-1"
              class="pointer-events-none size-full border-0"
            ></iframe>
          </div>
        </div>
        <div v-else class="absolute inset-x-7 bottom-0 top-7 rounded-t-xl border border-[var(--color-border-strong)] bg-[var(--color-background-elevated)] p-4 transition-ui group-hover:-translate-y-1 sm:inset-x-10 sm:top-9 sm:p-5">
          <div class="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <div class="flex items-center gap-2">
              <span class="size-2 rounded-full bg-[var(--color-accent)]"></span>
              <span class="font-mono text-[10px] tracking-wide text-secondary">{{ project.title }}</span>
            </div>
            <div class="flex gap-1.5">
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
              <span class="size-1.5 rounded-full bg-[var(--color-border-strong)]"></span>
            </div>
          </div>
          <div class="mt-4 grid h-[calc(100%-2.5rem)] grid-cols-[.65fr_1.35fr] gap-3">
            <div class="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-2.5">
              <div class="h-1.5 w-1/2 rounded bg-[var(--color-border-strong)]"></div>
              <div class="mt-3 space-y-2">
                <div class="h-1 w-full rounded bg-[var(--color-border)]"></div>
                <div class="h-1 w-4/5 rounded bg-[var(--color-border)]"></div>
                <div class="h-1 w-full rounded bg-[var(--color-border)]"></div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div class="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5">
                <div class="size-4 rounded border border-[var(--color-accent-border)] bg-[var(--color-accent-muted)]"></div>
                <div class="mt-3 h-1 w-3/4 rounded bg-[var(--color-border-strong)]"></div>
              </div>
              <div class="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5">
                <div class="size-4 rounded border border-[var(--color-border-strong)]"></div>
                <div class="mt-3 h-1 w-2/3 rounded bg-[var(--color-border-strong)]"></div>
              </div>
              <div class="col-span-2 flex items-end gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2">
                <span class="h-3 w-1/6 rounded-t bg-[var(--color-accent-border)]"></span>
                <span class="h-5 w-1/6 rounded-t bg-[var(--color-accent)]"></span>
                <span class="h-4 w-1/6 rounded-t bg-[var(--color-accent-border)]"></span>
                <span class="h-7 w-1/6 rounded-t bg-[var(--color-accent)]"></span>
                <span class="h-4 w-1/6 rounded-t bg-[var(--color-accent-border)]"></span>
                <span class="h-6 w-1/6 rounded-t bg-[var(--color-accent)]"></span>
              </div>
            </div>
          </div>
        </div>
        <a
          v-if="projectUrl"
          :href="projectUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="projectLinkLabel"
          class="absolute inset-0 z-10 rounded-t-xl"
        ></a>
      </div>
      <div class="p-5 sm:p-6">
        <div class="flex items-center justify-between gap-4">
          <p class="eyebrow">{{ project.category }}</p>
          <span class="text-sm text-[var(--color-text-muted)] transition-ui group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true">↗</span>
        </div>
        <h3 class="mt-3 text-xl font-semibold tracking-tight">
          <a v-if="projectUrl" :href="projectUrl" target="_blank" rel="noopener noreferrer" class="transition-ui hover:text-accent">
            {{ project.title }} <span class="text-sm text-[var(--color-accent)]" aria-hidden="true">↗</span>
          </a>
          <span v-else>{{ project.title }}</span>
        </h3>
        <p class="muted mt-2 text-sm leading-7">{{ project.summary }}</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <span v-for="technology in project.technologies" :key="technology" class="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] text-secondary">{{ technology }}</span>
        </div>
      </div>
  </article>
</template>
