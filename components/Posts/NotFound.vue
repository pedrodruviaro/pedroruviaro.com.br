<template>
  <div class="w-full h-full calc-h grid place-items-center">
    <div>
      <h1
        class="font-display text-3xl md:text-4xl font-normal leading-[1.15] text-balance mx-auto text-center text-text"
      >
        Parece que esse insight não existe
      </h1>
      <span class="w-full max-w-20 block bg-brand h-px mx-auto my-8"></span>
      <NuxtLink
        to="/insights"
        class="microcopy group mx-auto flex max-w-max items-center gap-1.5 rounded border border-brand px-6 py-3 text-text transition-colors duration-200 hover:bg-accent"
      >
        <span
          class="transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
          >←</span
        >
        Voltar para os insights
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.calc-h {
  min-height: calc(100vh - (75px + 56px));
}
</style>
