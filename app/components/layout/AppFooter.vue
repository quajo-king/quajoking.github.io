<script setup lang="ts">
import { site } from '~/data/site'
import FacebookIcon from '~/components/icons/FacebookIcon.vue'
import GithubIcon from '~/components/icons/GithubIcon.vue'
import WhatsAppIcon from '~/components/icons/WhatsAppIcon.vue'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-24 border-t border-border">
    <div class="container-main grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <NuxtLink to="/" class="text-sm font-semibold tracking-[.08em]">{{ site.name }}</NuxtLink>
        <p class="muted mt-2 text-sm">{{ site.title }}</p>
      </div>
      <nav class="muted flex flex-wrap gap-x-6 gap-y-3 text-sm" aria-label="Footer navigation">
        <NuxtLink to="/about" class="transition-ui hover:text-ink">About</NuxtLink>
        <NuxtLink to="/work" class="transition-ui hover:text-ink">Work</NuxtLink>
        <NuxtLink to="/engineering" class="transition-ui hover:text-ink">Engineering</NuxtLink>
        <NuxtLink to="/experience" class="transition-ui hover:text-ink">Experience</NuxtLink>
        <a :href="`mailto:${site.email}`" class="transition-ui hover:text-ink">Email</a>
      </nav>
    </div>
    <div class="container-main flex items-center justify-between gap-5 border-t border-border py-5">
      <p class="text-xs text-subtle">© {{ year }} {{ site.name }}</p>
      <nav class="flex items-center gap-2" aria-label="Social links">
        <a :href="site.github" target="_blank" rel="noopener noreferrer"
          class="flex size-9 items-center justify-center rounded-full border border-border text-secondary transition-ui hover:border-accent-border hover:text-accent"
          aria-label="GitHub">
          <GithubIcon classes="size-4" aria-hidden="true" />
        </a>
        <a :href="site.facebook" target="_blank" rel="noopener noreferrer"
          class="flex size-9 items-center justify-center rounded-full border border-border text-secondary transition-ui hover:border-accent-border hover:text-accent"
          aria-label="Facebook">
          <FacebookIcon class="size-4" aria-hidden="true" />
        </a>
        <a :href="site.whatsappLink" target="_blank" rel="noopener noreferrer"
          class="flex size-9 items-center justify-center rounded-full border border-border text-secondary transition-ui hover:border-accent-border hover:text-accent"
          aria-label="WhatsApp">
          <WhatsAppIcon classes="size-4" aria-hidden="true" />
        </a>
      </nav>
    </div>
  </footer>
</template>
