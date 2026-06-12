<script setup lang="ts"></script>

<template>
  <section class="space-y-4 lg:space-y-5">
    <div>
      <slot name="header" />
    </div>
    <div
      class="space-y-2 leading-relaxed text-text-muted lg:space-y-3 [&_strong]:font-semibold [&_strong]:text-text [&_a]:text-brand [&_a]:transition-opacity hover:[&_a]:opacity-80"
    >
      <slot />
    </div>
  </section>
</template>
