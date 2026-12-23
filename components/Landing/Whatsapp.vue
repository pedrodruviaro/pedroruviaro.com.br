<script setup lang="ts">
import { whatsappUrl, type WhatsappLocation } from "~/constants/whatsapp"
import { trackWhatsappClick } from "~/utils/attribution"

/**
 * Único tipo de CTA da landing: o BaseButton do site como link para o
 * WhatsApp, em nova aba. O clique dispara a medição sem esperar por ela (o
 * link abre normalmente). `inverse` é para fundos escuros.
 */
const props = withDefaults(
  defineProps<{
    location: WhatsappLocation
    variant?: "primary" | "inverse" | "accent"
    block?: boolean
  }>(),
  { variant: "primary", block: false },
)

const href = computed(() => whatsappUrl(props.location))
const track = () => trackWhatsappClick(props.location)
</script>

<template>
  <BaseButton
    :to="href"
    external
    arrow
    :block="props.block"
    :variant="props.variant"
    @click="track"
  >
    <slot />
  </BaseButton>
</template>
