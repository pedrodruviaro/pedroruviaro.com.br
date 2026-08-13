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
          class="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-surface/60 transition-colors duration-200 hover:border-brand/40 hover:bg-surface dark:border-border/10"
        >
          <img
            :src="`/images/${link.icon}`"
            alt=""
            aria-hidden="true"
            width="18"
            height="18"
            class="h-[18px] w-[18px] dark:invert"
          />
        </NuxtLink>
      </BaseTooltip>
    </li>
  </ul>
</template>
