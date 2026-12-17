<script setup lang="ts">
defineProps<{ to?: string; href?: string; variant?: 'primary' | 'secondary' }>()
</script>
<template>
  <NuxtLink v-if="to" :to="to" v-bind="$attrs" class="inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-ui" :class="variant === 'secondary' ? 'border border-[var(--color-border-strong)] hover:border-[var(--color-text-muted)]' : 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-hover)]'">
    <slot />
  </NuxtLink>
  <a v-else-if="href" :href="href" v-bind="$attrs" class="inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-ui" :class="variant === 'secondary' ? 'border border-[var(--color-border-strong)] hover:border-[var(--color-text-muted)]' : 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-hover)]'">
    <slot />
  </a>
</template>
