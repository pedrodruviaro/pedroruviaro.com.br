<script setup lang="ts"></script>

<template>
  <LayoutHeader />
  <main class="pt-16 lg:pt-28 main-content">
    <slot />
  </main>
  <LayoutFooter />
</template>

<style scoped>
.main-content {
  min-height: calc(100vh - 55px);
}
</style>
