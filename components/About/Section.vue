<script setup lang="ts"></script>

<template>
  <section class="space-y-6 lg:space-y-8">
    <div>
      <slot name="header" />
    </div>
    <div
      class="space-y-4 text-text-muted [&_strong]:font-medium [&_strong]:text-text [&_a]:text-text [&_a]:underline [&_a]:decoration-accent [&_a]:decoration-2 [&_a]:underline-offset-4 hover:[&_a]:decoration-brand"
    >
      <slot />
    </div>
  </section>
</template>
