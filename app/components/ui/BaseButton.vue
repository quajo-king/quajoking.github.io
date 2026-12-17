<script setup lang="ts">
defineProps<{ to?: string; href?: string; variant?: 'primary' | 'secondary' }>()
</script>
<template>
  <NuxtLink v-if="to" :to="to" v-bind="$attrs" class="inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-ui" :class="variant === 'secondary' ? 'border border-border-strong hover:border-subtle' : 'bg-accent text-inverse hover:bg-accent-hover'">
    <slot />
  </NuxtLink>
  <a v-else-if="href" :href="href" v-bind="$attrs" class="inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-ui" :class="variant === 'secondary' ? 'border border-border-strong hover:border-subtle' : 'bg-accent text-inverse hover:bg-accent-hover'">
    <slot />
  </a>
</template>
