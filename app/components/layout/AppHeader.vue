<script setup lang="ts">
  import { AlignRight, BriefcaseBusiness, FolderKanban, Phone, UserRound } from '@lucide/vue'
  import { ref, watch } from 'vue'

  const route = useRoute()
  const open = ref(false)
  const { theme, toggleTheme } = useTheme()
  const links = [
    { label: 'About', to: '/about', icon: UserRound },
    { label: 'Experience', to: '/experience', icon: BriefcaseBusiness },
    { label: 'Projects', to: '/work', icon: FolderKanban }
  ]
  watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border/80 bg-background/92 backdrop-blur-xl">
    <a href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-60 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-inverse">
      Skip to content
    </a>
    <nav class="container-wide flex h-20 items-center justify-between" aria-label="Primary navigation">
      <NuxtLink to="/" class="hidden items-center gap-3 text-[12px] font-semibold tracking-[.11em] xl:flex"
        aria-label="Kingsley Osei Opoku, home">
        <span class="size-2 rounded-full bg-accent" aria-hidden="true"></span>
        KINGSLEY OSEI OPOKU
      </NuxtLink>
      <div class="hidden items-center gap-2 lg:flex">
        <div
          class="flex items-center gap-1 rounded-full border border-border bg-elevated/95 p-1.5 shadow-[0_8px_32px_rgba(7,11,26,.08)]">
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to"
            class="inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm text-secondary transition-ui hover:bg-surface hover:text-ink"
            :class="{ 'bg-accent-muted text-accent!': route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)) }"
            :aria-current="route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)) ? 'page' : undefined">
            <component :is="link.icon" class="size-4" aria-hidden="true" />
            <span>{{ link.label }}</span>
          </NuxtLink>
          <NuxtLink to="/contact"
            class="inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium text-secondary transition-ui hover:bg-surface hover:text-ink"
            :class="{ 'bg-accent-muted text-accent!': route.path === '/contact' }"
            :aria-current="route.path === '/contact' ? 'page' : undefined">
            <Phone class="size-4" aria-hidden="true" />
            <span>Contact</span>
          </NuxtLink>
        </div>
        <button type="button"
          class="inline-flex size-11 items-center justify-center rounded-full border border-border bg-elevated text-secondary transition-ui hover:border-border-strong hover:text-ink"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" @click="toggleTheme">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
            class="size-4.5" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path stroke-linecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-4.5"
            aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
          </svg>
        </button>
      </div>
      <div class="ml-auto flex items-center lg:hidden">
        <button type="button"
          class="mr-2 inline-flex size-10 items-center justify-center rounded-full border border-border text-secondary transition-ui hover:border-border-strong hover:text-ink lg:hidden"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" @click="toggleTheme">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
            class="size-4.5" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path stroke-linecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-4.5"
            aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
          </svg>
        </button>
        <button type="button"
          class="inline-flex size-11 items-center justify-center rounded-lg border border-border transition-ui hover:border-border-strong lg:hidden"
          :aria-expanded="open" aria-controls="mobile-menu"
          :aria-label="open ? 'Close navigation menu' : 'Open navigation menu'" @click="open = !open">
          <AlignRight class="transition-ui"></AlignRight>
        </button>
      </div>
    </nav>
    <div v-if="open" id="mobile-menu" class="border-t border-border bg-background lg:hidden">
      <div class="container-main grid py-3">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to"
          class="flex items-center gap-3 border-b border-border py-3 text-sm text-secondary transition-ui hover:text-ink"
          :class="{ 'text-accent!': route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)) }">
          <component :is="link.icon" class="size-4.5" aria-hidden="true" />
          <span>{{ link.label }}</span>
        </NuxtLink>
        <NuxtLink to="/contact"
          class="mt-4 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-inverse">
          <Phone class="size-4.5" aria-hidden="true" />
          <span>Contact</span>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
