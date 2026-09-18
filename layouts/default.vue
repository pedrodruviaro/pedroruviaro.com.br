<script setup lang="ts"></script>

<template>
  <LayoutHeader />
  <main class="mt-14 lg:mt-20 pt-24 main-content">
    <slot />
  </main>
  <LayoutFooter />
</template>

<style scoped>
.main-content {
  min-height: calc(100vh - 55px);
}
</style>
