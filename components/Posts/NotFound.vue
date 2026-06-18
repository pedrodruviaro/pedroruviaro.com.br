<template>
  <div class="w-full h-full calc-h grid place-items-center">
    <div>
      <h1
        class="font-display text-3xl lg:text-4xl text-balance mx-auto text-center text-text"
      >
        Parece que esse insight não existe
      </h1>
      <span
        class="w-full max-w-20 block bg-gradient-to-r from-brand to-brand-2 h-px mx-auto my-6"
      ></span>
      <NuxtLink
        to="/insights"
        class="group mx-auto flex max-w-max items-center gap-1.5 rounded-full border border-border/60 dark:border-border/10 bg-surface/60 px-5 py-2.5 text-sm font-medium text-text transition-all duration-200 hover:border-brand/40 hover:shadow-glow"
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
