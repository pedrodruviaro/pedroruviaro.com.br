<script setup lang="ts">
import { contactEmail } from "~/constants/social"

const description =
  "Como o site pedroruviaro.com.br trata os dados enviados pelo formulário de contato."

const title = "Política de privacidade e uso de dados"

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})

// Atualize junto com o texto sempre que a política mudar.
const UPDATED_AT = "15 de dezembro de 2026"
</script>

<template>
  <BaseContainer as="section">
    <BasePageHeader>
      <template #title>Política de<br />privacidade</template>
      <p>Última atualização: {{ UPDATED_AT }}.</p>
    </BasePageHeader>

    <div class="prose prose-lg max-w-3xl">
      <p>
        Esta política explica quais dados pessoais o site
        <strong>pedroruviaro.com.br</strong> coleta, para que eles são usados e
        quais são os seus direitos, nos termos da Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018, LGPD).
      </p>

      <h2>Quem é o responsável</h2>
      <p>
        O site é pessoal e mantido por Pedro Ruviaro, que é o controlador dos
        dados descritos aqui. Qualquer dúvida ou pedido sobre os seus dados pode
        ser enviado para
        <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>.
      </p>

      <h2>Quais dados são coletados</h2>
      <p>
        O único ponto de coleta é o <NuxtLink to="/contato">formulário de
        contato</NuxtLink>. Ao enviá-lo, você informa:
      </p>
      <ul>
        <li>o seu nome;</li>
        <li>o seu email;</li>
        <li>a mensagem que escreveu.</li>
      </ul>
      <p>
        O campo de email da página inicial e do rodapé não grava nada: ele só
        leva você ao formulário de contato com o email já preenchido. Nada é
        salvo até que o formulário seja enviado.
      </p>

      <h2>Para que os dados são usados</h2>
      <p>
        Exclusivamente para ler e responder a sua mensagem. Os dados não são
        usados para envio de newsletter, publicidade ou qualquer outra
        finalidade, e não são vendidos nem cedidos a terceiros. A base legal é o
        seu consentimento, dado no momento do envio (art. 7º, I, da LGPD).
      </p>

      <h2>Onde os dados ficam guardados</h2>
      <p>
        As mensagens são gravadas em uma planilha privada do Google Sheets, por
        meio do Google Apps Script. O Google atua como operador desses dados,
        segundo a sua própria
        <a href="https://policies.google.com/privacy?hl=pt-BR">política de
        privacidade</a>. O site é hospedado na Netlify, que, como qualquer
        servidor web, pode registrar dados técnicos de acesso (como endereço IP
        e navegador) para segurança e funcionamento do serviço.
      </p>

      <h2>Por quanto tempo</h2>
      <p>
        As mensagens são mantidas enquanto forem necessárias para a conversa
        iniciada por você e podem ser apagadas a qualquer momento, a seu pedido.
      </p>

      <h2>Cookies e rastreamento</h2>
      <p>
        Este site não usa cookies de rastreamento, ferramentas de analytics nem
        pixels de publicidade. As fontes tipográficas são servidas pelo próprio
        site, sem requisições a serviços externos durante a navegação.
      </p>

      <h2>Os seus direitos</h2>
      <p>
        Pelo art. 18 da LGPD, você pode, a qualquer momento, pedir a
        confirmação de que os seus dados são tratados, o acesso a eles, a
        correção de dados incompletos ou desatualizados, a eliminação dos dados
        e a revogação do consentimento. Basta escrever para
        <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>, e o pedido
        será atendido o quanto antes.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>
        Se a forma de tratar os dados mudar (por exemplo, com a criação de uma
        newsletter), esta página será atualizada e a data no topo, alterada.
      </p>
    </div>
  </BaseContainer>
</template>
