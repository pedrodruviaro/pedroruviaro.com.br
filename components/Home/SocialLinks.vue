<script setup lang="ts">
const links = [
  {
    label: "Github",
    iconPath: "github-logo.svg",
    href: "https://github.com/pedrodruviaro",
    target: "_blank",
    rel: "nofollow",
  },
  {
    label: "Linkedin",
    iconPath: "linkedin-logo.svg",
    href: "https://www.linkedin.com/in/pedroruviaro/",
    target: "_blank",
    rel: "nofollow",
  },
  {
    label: "Codepen",
    iconPath: "codepen-logo.svg",
    href: "https://codepen.io/pedrodruviaro/",
    target: "_blank",
    rel: "nofollow",
  },
  {
    label: "Email",
    iconPath: "email-logo.svg",
    href: "mailto:pedrodruviaro@gmail.com",
    target: "_self",
    rel: "nofollow",
  },
]
</script>

<template>
  <section>
    <ul class="flex gap-4 items-center">
      <li v-for="link in links" :key="link.href">
        <BaseTooltip :text="link.label">
          <NuxtLink
            :aria-label="link.label"
            :href="link.href"
            :target="link.target"
            :rel="link.rel"
            class="group h-11 w-11 rounded-full border border-border/60 dark:border-border/10 bg-surface/60 grid place-items-center backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-surface hover:shadow-glow"
          >
            <img
              :src="`/images/${link.iconPath}`"
              alt=""
              aria-hidden="true"
              width="20"
              height="20"
              class="h-5 w-5 opacity-70 transition-opacity group-hover:opacity-100 dark:invert"
            />
          </NuxtLink>
        </BaseTooltip>
      </li>
    </ul>
  </section>
</template>
