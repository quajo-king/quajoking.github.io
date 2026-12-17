<script setup lang="ts">
import { site } from '~/data/site'
useSeoMeta({ title: 'Engineering Philosophy — Kingsley Osei Opoku', description: 'Kingsley Osei Opoku’s approach to architecture, databases, performance, maintainability, security and practical engineering.' })
useHead({ link: [{ rel: 'canonical', href: `${site.url}/engineering` }] })
const topics = [
  { number: '01', title: 'Architecture and design', text: 'I start with the problem, expected change and operational constraints. Clear boundaries and understandable responsibilities are more valuable than a pattern adopted without a reason.' },
  { number: '02', title: 'Database engineering', text: 'Relational design, appropriate indexing, referential integrity and efficient querying make application behavior predictable. Schema changes should be deliberate and reversible where practical.' },
  { number: '03', title: 'Performance', text: 'Measure before optimizing. Effective data retrieval, sensible caching, background processing and modest resource use often matter more than premature architectural distribution.' },
  { number: '04', title: 'Maintainability', text: 'Software should remain understandable after its initial development. Consistent conventions, clear naming, meaningful documentation and testable code reduce the cost of change.' },
  { number: '05', title: 'Reliability and security', text: 'Authentication, authorization, input validation, secure configuration and structured error handling are part of the core design. Logging and deployment practices should make failures diagnosable.' },
  { number: '06', title: 'Practical engineering', text: 'Real-world engineering balances correctness, urgency and operating cost. The goal is a solution that can be delivered, understood and maintained—not complexity for its own sake.' }
]
</script>

<template>
  <div class="container-main py-16 md:py-24">
    <header class="max-w-[900px]">
      <p class="eyebrow">ENGINEERING</p>
      <h1 class="page-headline mt-5">Good software is more than working code.</h1>
      <p class="mt-7 max-w-[680px] text-lg leading-8 muted">A practical approach to building systems that are understandable, dependable and fit for the problems they address.</p>
    </header>
    <div class="mt-16 grid md:grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-border)]">
      <article v-for="topic in topics" :key="topic.number" class="bg-[var(--color-background)] p-6 md:p-8">
        <p class="font-mono text-xs text-[var(--color-text-muted)]">{{ topic.number }}</p>
        <h2 class="mt-5 text-xl md:text-[22px] font-semibold">{{ topic.title }}</h2>
        <p class="mt-4 text-[15px] leading-7 muted">{{ topic.text }}</p>
      </article>
    </div>
  </div>
</template>
