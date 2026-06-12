<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  titleTemplate: (chunk) => {
    return chunk ? `${chunk} - pedroruviaro` : "pedroruviaro"
  },
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtLoadingIndicator :height="3" color="rgb(129 140 248)" />
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
