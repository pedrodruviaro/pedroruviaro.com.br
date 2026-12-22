<script setup lang="ts">
/**
 * No modo robô, mostra o JSON-LD da página: é o mesmo objeto que vai no
 * <script type="application/ld+json"> do <head>.
 */
const props = defineProps<{ data: Record<string, unknown> }>()

const { robot } = useRobotView()
const json = computed(() => JSON.stringify(props.data, null, 2))
</script>

<template>
  <section v-if="robot" class="lp-schema" aria-hidden="true">
    <BaseContainer size="lg" class="py-16">
      <span class="lp-tag">&lt;script type="application/ld+json"&gt; schema</span>
      <pre class="mt-4 overflow-x-auto whitespace-pre text-sm leading-relaxed">{{ json }}</pre>
    </BaseContainer>
  </section>
</template>
