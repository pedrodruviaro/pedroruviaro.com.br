<script setup lang="ts"></script>

<template>
  <NuxtLink
    external
    href="https://www.wire.art.br/"
    target="_blank"
    rel="noreferrer"
    aria-label="Conheça a wire e transforme sua presença digital"
    id="banner"
    class="block bg-accent py-3 sm:py-2.5 group"
  >
    <BaseContainer class="flex items-center justify-between gap-2">
      <span
        class="microcopy text-accent-fg underline-offset-4 group-hover:underline"
      >
        <span class="md:hidden">Impulsione sua marca com a gente.</span>
        <span class="hidden md:block">
          Conheça a wire e transforme sua presença digital
        </span>
      </span>

      <div class="max-w-14">
        <img
          src="/images/wire.svg"
          alt="wire"
          aria-hidden="true"
          width="50"
          height="15"
        />
      </div>
    </BaseContainer>
  </NuxtLink>
</template>

