<script setup lang="ts">
import { WHATSAPP_NUMBER } from "~/constants/whatsapp"
import { captureAttribution } from "~/utils/attribution"

/**
 * Landing de consultoria SEO (tráfego pago, sobretudo no celular). A única
 * conversão é o clique no WhatsApp. Nenhuma outra página do site linka para
 * cá: o acesso vem dos anúncios e da busca orgânica.
 */
definePageMeta({ layout: "landing" })

const url = "https://pedroruviaro.com.br/consultoria-seo"
const title = "Consultoria SEO para Google e IAs | Pedro Ruviaro"
const description =
  "Consultoria SEO para pequenas empresas, B2B e agências. Do diagnóstico à implementação, para Google e IAs. Peça um diagnóstico inicial gratuito."
const ogImage = "https://pedroruviaro.com.br/og-consultoria-seo.png"
const ogImageAlt =
  "Consultoria SEO para Google e IAs, com Pedro Ruviaro: um campo de busca com a frase Seu cliente está pesquisando"

// JSON-LD só com o que está na página (sem avaliações nem preços). O mesmo
// objeto aparece no modo robô (LandingSchema).
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://pedroruviaro.com.br/#pedro-ruviaro",
      name: "Pedro Ruviaro",
      jobTitle: "Consultor SEO",
      description: "Desenvolvedor full stack. Trabalha com web desde 2021.",
      url: "https://pedroruviaro.com.br/",
      image: "https://pedroruviaro.com.br/images/pedro-ruviaro.webp",
      knowsAbout: ["SEO", "Performance", "Otimização para IAs"],
    },
    {
      "@type": "Service",
      "@id": `${url}#servico`,
      name: "Consultoria SEO para Google e IAs",
      serviceType: "Consultoria SEO",
      description,
      url,
      provider: { "@id": "https://pedroruviaro.com.br/#pedro-ruviaro" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Pequenas empresas, empresas B2B e agências",
      },
    },
  ],
}

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: url,
  ogType: "website",
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt,
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
  twitterImageAlt: ogImageAlt,
})

useHead({
  // O title já vem completo: sem o sufixo do titleTemplate do app.vue
  titleTemplate: "%s",
  link: [{ rel: "canonical", href: url }],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(schema) }],
})

onMounted(() => {
  captureAttribution()
  if (import.meta.dev && !WHATSAPP_NUMBER) {
    console.warn(
      "[consultoria-seo] TODO: o número do WhatsApp está vazio em constants/whatsapp.ts. Os links abrem o WhatsApp sem destinatário.",
    )
  }
})
</script>

<template>
  <div>
    <LandingHero />
    <LandingExperience />
    <LandingProblems />
    <LandingServices />
    <LandingAiSearch />
    <LandingProcess />
    <LandingAbout />
    <LandingAgencies />
    <LandingFinal />
    <LandingSchema :data="schema" />
  </div>
</template>
