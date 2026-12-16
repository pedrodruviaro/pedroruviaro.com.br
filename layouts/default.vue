<script setup lang="ts"></script>

<template>
  <LayoutHeader />
  <main class="main-content pt-12 lg:pt-16">
    <slot />
  </main>
  <LayoutFooter />
</template>

<style scoped>
.main-content {
  min-height: calc(100vh - 4rem);
}
</style>
