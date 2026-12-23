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
const title = "Consultoria SEO com diagnóstico gratuito | Pedro Ruviaro"
const description =
  "Consultoria SEO para o seu negócio ser encontrado no Google. Eu aponto o que melhorar e faço as mudanças. Peça o diagnóstico gratuito pelo WhatsApp."
const ogImage = "https://pedroruviaro.com.br/og-consultoria-seo.png"
// Descreve o PNG como ele é (campo de busca com a frase e a chamada do rodapé)
const ogImageAlt =
  "Consultoria SEO, com Pedro Ruviaro: um campo de busca com a frase Seu cliente está pesquisando e a chamada diagnóstico inicial gratuito"

// JSON-LD só com o que está na página (sem avaliações nem preços).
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
      name: "Consultoria SEO",
      serviceType: "Consultoria SEO",
      description,
      url,
      provider: { "@id": "https://pedroruviaro.com.br/#pedro-ruviaro" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Pequenas e médias empresas, autônomos e MEIs",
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
    <LandingProblems />
    <LandingServices />
    <LandingAiSearch />
    <LandingProcess />
    <LandingExperience />
    <LandingFinal />
  </div>
</template>
