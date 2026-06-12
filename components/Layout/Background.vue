<script setup lang="ts"></script>

<template>
  <!--
    Fundo decorativo: glow no topo + 2 blobs orgânicos azul/roxo, muito sutis.
    Sem JS, sem interação, theme-aware pelos tokens de cor.
  -->
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <!-- Glow superior central -->
    <div
      class="absolute left-1/2 top-[-18rem] h-[34rem] w-[44rem] -translate-x-1/2 rounded-full opacity-50 blur-3xl dark:opacity-40"
      style="
        background: radial-gradient(
          closest-side,
          rgb(var(--brand) / 0.5),
          rgb(var(--brand) / 0) 70%
        );
      "
    />

    <!-- Blob azul (esquerda) -->
    <div
      class="absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full opacity-40 blur-3xl dark:opacity-25"
      style="
        background: radial-gradient(
          closest-side,
          rgb(var(--brand) / 0.45),
          rgb(var(--brand) / 0) 70%
        );
      "
    />

    <!-- Blob roxo (direita) -->
    <div
      class="absolute -right-32 top-2/3 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl dark:opacity-25"
      style="
        background: radial-gradient(
          closest-side,
          rgb(var(--brand-2) / 0.45),
          rgb(var(--brand-2) / 0) 70%
        );
      "
    />

    <!-- Véu para suavizar/uniformizar -->
    <div class="absolute inset-0 bg-bg/30 dark:bg-bg/40" />
  </div>
</template>
