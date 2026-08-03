<script setup lang="ts">
const props = defineProps<{
  title: string
  subtitle: string
  content: string[]
  infos?: string
}>()
</script>

<template>
  <li
    class="grid gap-x-10 gap-y-3 py-7 first:pt-0 last:pb-0 md:grid-cols-[9.5rem_1fr] lg:py-8"
  >
    <!-- Período: coluna própria no desktop, linha acima do título no mobile -->
    <p
      class="text-xs font-medium uppercase tracking-[0.12em] text-text-muted md:pt-1.5"
    >
      {{ props.subtitle }}
    </p>

    <div>
      <BaseTitle
        as="h3"
        size="sm"
        :label="props.title"
        :bold="false"
        class="!text-text"
      />

      <ul v-if="props.content.length" class="mt-3 space-y-2">
        <li
          v-for="exp in props.content"
          :key="exp"
          class="flex gap-2.5 text-sm text-text-muted"
        >
          <span
            class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{{ exp }}</span>
        </li>
      </ul>

      <p
        v-if="!!props.infos"
        class="mt-4 border-l-2 border-accent/50 pl-3 text-sm text-text-muted"
      >
        Stack de trabalho:
        <span class="font-medium text-text">{{ props.infos }}</span>
      </p>
    </div>
  </li>
</template>
