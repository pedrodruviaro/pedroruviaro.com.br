<script setup lang="ts">
import { whatsappUrl, type WhatsappLocation } from "~/constants/whatsapp"
import { trackWhatsappClick } from "~/utils/attribution"

/**
 * Único tipo de CTA da landing: um <a> para o WhatsApp, em nova aba. O clique
 * dispara a medição sem esperar por ela (o link abre normalmente).
 *   primary   -> botão escuro (hover accent), o mesmo BaseButton do site
 *   inverse   -> botão claro, para fundos escuros
 *   outline   -> só contorno, para CTAs secundários (agências)
 */
// Multi-raiz (etiqueta do robô + link): classes vão para o link
defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    location: WhatsappLocation
    variant?: "primary" | "inverse" | "outline"
    block?: boolean
  }>(),
  { variant: "primary", block: false },
)

const href = computed(() => whatsappUrl(props.location))
const track = () => trackWhatsappClick(props.location)
</script>

<template>
  <LandingTag label="a href=&quot;wa.me/…&quot;" />
  <BaseButton
    v-if="props.variant !== 'outline'"
    v-bind="$attrs"
    :to="href"
    external
    arrow
    :block="props.block"
    :variant="props.variant"
    data-cta
    :data-cta-location="props.location"
    @click="track"
  >
    <slot />
  </BaseButton>
  <a
    v-else
    v-bind="$attrs"
    :href="href"
    target="_blank"
    rel="noopener"
    data-cta
    :data-cta-location="props.location"
    class="microcopy group inline-flex min-h-11 items-center justify-center gap-6 rounded border border-text px-5 py-3 text-text transition-colors duration-200 hover:bg-text hover:text-bg"
    @click="track"
  >
    <span><slot /></span>
    <span
      aria-hidden="true"
      class="text-sm leading-none transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >↗</span
    >
  </a>
</template>
