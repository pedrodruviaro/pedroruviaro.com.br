<script setup lang="ts"></script>

<template>
  <LayoutBackground />
  <LayoutHeader />
  <main class="my-10 lg:my-16 pt-24 lg:pt-28 main-content">
    <slot />
  </main>
  <LayoutFooter />
</template>

<style scoped>
.main-content {
  min-height: calc(100vh - 55px);
}
</style>
