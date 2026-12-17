<script setup lang="ts">
      import type { NuxtError } from '#app'

      const props = defineProps<{ error: NuxtError }>();
      useTheme();
</script>

<template>
      <div class="container-main min-h-140 py-20 flex items-center">
            <div>
                  <p class="eyebrow">{{ error.status }}</p>
                  <h1 class="page-headline mt-5">This page doesn't exist or is no longer available.</h1>
                  <BaseButton to="/" class="mt-8">Return home</BaseButton>
            </div>
      </div>
</template>