<script setup lang="ts">
import { ArrowUpRight, Mail, Phone } from '@lucide/vue'
import { site } from '~/data/site'
import FacebookIcon from '~/components/icons/FacebookIcon.vue'
import GithubIcon from '~/components/icons/GithubIcon.vue'
import WhatsAppIcon from '~/components/icons/WhatsAppIcon.vue'

const contactMethods = [
  {
    label: 'Telephone',
    value: site.telephone,
    description: 'Call me directly',
    href: site.telephoneLink,
    external: false,
    icon: Phone
  },
  {
    label: 'WhatsApp',
    value: site.telephone,
    description: 'Message me on WhatsApp',
    href: site.whatsappLink,
    external: true,
    icon: WhatsAppIcon
  },
  {
    label: 'Email',
    value: site.email,
    description: 'For thoughtful enquiries',
    href: `mailto:${site.email}`,
    external: false,
    icon: Mail
  }
]

const socialLinks = [
  { label: 'GitHub', href: site.github, mark: 'github' },
  { label: 'LinkedIn', href: site.linkedin, mark: 'linkedin' },
  { label: 'Facebook', href: site.facebook, mark: 'facebook' },
  { label: 'Instagram', href: site.instagram, mark: 'instagram' },
  { label: 'WhatsApp', href: site.whatsappLink, mark: 'whatsapp' }
]

useSeoMeta({
  title: 'Contact — Kingsley Osei Opoku',
  description: `Get in touch with ${site.name} by phone, WhatsApp, email or social media.`,
  ogTitle: 'Contact — Kingsley Osei Opoku',
  ogDescription: `Get in touch with ${site.name} by phone, WhatsApp, email or social media.`,
  ogType: 'website',
  ogUrl: `${site.url}/contact`
})

useHead({
  link: [{ rel: 'canonical', href: `${site.url}/contact` }]
})
</script>

<template>
  <div class="container-main py-20 md:py-28">
    <header class="max-w-3xl">
      <p class="eyebrow">Contact</p>
      <h1 class="page-headline mt-5">Good work starts with a conversation.</h1>
      <p class="muted mt-6 max-w-2xl text-lg leading-8">
        Have a project, a question, or an idea worth exploring? I'd be glad to hear from you.
      </p>
    </header>

    <section class="mt-14 grid gap-4 md:mt-16 md:grid-cols-3" aria-label="Ways to get in touch">
      <a
        v-for="method in contactMethods"
        :key="method.label"
        :href="method.href"
        :target="method.external ? '_blank' : undefined"
        :rel="method.external ? 'noopener noreferrer' : undefined"
        class="surface-card group flex min-h-52 flex-col justify-between p-6 transition-ui hover:border-accent-border hover:bg-(--color-surface) sm:p-7"
      >
        <div class="flex items-start justify-between">
          <component :is="method.icon" class="size-5 text-accent" aria-hidden="true" />
          <ArrowUpRight class="size-4 text-subtle transition-ui group-hover:text-accent" aria-hidden="true" />
        </div>
        <div class="mt-9">
          <p class="eyebrow">{{ method.label }}</p>
          <p class="mt-2 wrap-break-word text-lg font-medium tracking-[-.02em]">{{ method.value }}</p>
          <p class="muted mt-2 text-sm">{{ method.description }}</p>
        </div>
      </a>
    </section>

    <section class="mt-16 border-t border-border pt-8 md:mt-20 md:grid md:grid-cols-[1fr_2fr] md:gap-8">
      <div>
        <p class="eyebrow">Elsewhere</p>
        <h2 class="mt-3 text-xl font-semibold tracking-[-.04em]">Find me online.</h2>
      </div>
      <ul class="mt-6 grid gap-3 sm:grid-cols-2 md:mt-0">
        <li v-for="social in socialLinks" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between rounded-xl border border-border px-4 py-4 transition-ui hover:border-border-strong hover:bg-elevated"
          >
            <span class="flex items-center gap-3 text-sm font-medium">
              <GithubIcon v-if="social.mark === 'github'" classes="size-5" aria-hidden="true" />
              <svg
                v-else-if="social.mark === 'linkedin'"
                class="size-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.74H4.97V9.2h2.96v9.54ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.84h-2.96V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.49V9.2h2.84v1.3h.04c.39-.75 1.36-1.55 2.8-1.55 3 0 3.58 1.98 3.58 4.56v5.23Z" />
              </svg>
              <FacebookIcon v-else-if="social.mark === 'facebook'" class="size-5" aria-hidden="true" />
              <WhatsAppIcon v-else-if="social.mark === 'whatsapp'" classes="size-5" aria-hidden="true" />
              <svg
                v-else
                class="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
              </svg>
              {{ social.label }}
            </span>
            <ArrowUpRight class="size-4 text-subtle transition-ui group-hover:text-accent" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>
