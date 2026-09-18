<script setup lang="ts">
import { socialLinks } from "~/constants/social"
</script>

<template>
  <ul class="flex items-center gap-3">
    <li v-for="link in socialLinks" :key="link.href">
      <BaseTooltip :text="link.label">
        <NuxtLink
          :aria-label="link.label"
          :href="link.href"
          :target="link.target"
          :rel="link.rel"
          class="grid h-10 w-10 place-items-center rounded border border-border/20 transition-colors duration-200 hover:border-brand hover:bg-accent"
        >
          <img
            :src="`/images/${link.icon}`"
            alt=""
            aria-hidden="true"
            width="18"
            height="18"
            class="h-[18px] w-[18px]"
          />
        </NuxtLink>
      </BaseTooltip>
    </li>
  </ul>
</template>
