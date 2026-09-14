<script setup lang="ts"></script>

<template>
  <!-- Sem cards: os posts são linhas de um índice, separadas por filetes.
       Sem régua antes do primeiro item: a lista começa direto no texto. -->
  <div class="border-b border-border/20 divide-y divide-border/20">
    <slot />
  </div>
</template>
