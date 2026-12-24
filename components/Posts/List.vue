<script setup lang="ts"></script>

<template>
  <ul v-reveal="{ group: true, y: 20, stagger: 0.06 }" class="border-t border-border/40">
    <slot />
  </ul>
</template>
