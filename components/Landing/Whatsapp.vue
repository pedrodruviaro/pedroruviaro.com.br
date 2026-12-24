<script setup lang="ts">
import { whatsappUrl, type WhatsappLocation } from "~/constants/whatsapp"
import { trackWhatsappClick } from "~/utils/attribution"

/** O clique dispara a medição sem esperar por ela. `inverse`: fundos escuros. */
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
