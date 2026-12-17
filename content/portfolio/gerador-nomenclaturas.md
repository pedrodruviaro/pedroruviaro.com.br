---
title: "Gerador de Nomenclaturas"
category: "Ferramenta interna"
group: "sistemas"
origin: "bowe"
order: 4
summary: "Ferramenta interna que gera nomenclaturas de campanha e UTMs padronizadas para mídia paga."
cover:
  src: "/images/portfolio/gerador-nomenclaturas/01-formulario.webp"
  alt: "Formulário do gerador com os campos de cliente, funil, produto, tipo e URL final"
stack: []
images:
  - src: "/images/portfolio/gerador-nomenclaturas/01-formulario.webp"
    alt: "Formulário do gerador com os campos de cliente, funil, produto, tipo e URL final"
    caption: "Gerador por plataforma"
  - src: "/images/portfolio/gerador-nomenclaturas/02-campos-gerados.webp"
    alt: "Cards com as nomenclaturas geradas e botão de copiar em cada campo"
    caption: "Campos gerados"
  - src: "/images/portfolio/gerador-nomenclaturas/03-historico.webp"
    alt: "Tabela com o histórico de UTMs salvas, ordenável por funil, produto e tipo"
    caption: "Histórico de UTMs"
---

<!-- Texto provisório, escrito a partir dos prints: revisar e completar (papel, stack, resultados). -->

## O que é

Ferramenta interna para padronizar os nomes de campanhas, grupos de anúncio e anúncios de mídia paga e montar a URL com UTMs. A ideia é que o time inteiro siga a mesma regra de nomes.

## Como funciona

- Um formulário por plataforma pede cliente, funil, produto, tipo de campanha e URL final.
- A ferramenta devolve cada campo pronto para colar na plataforma: nome da campanha e `UTM_CAMPAIGN`, grupo de anúncio, anúncio, `UTM_CONTENT`, `UTM_SOURCE`, `UTM_MEDIUM`, `UTM_TERM` e a URL parametrizada, cada um com botão de copiar.
- O **histórico** guarda as UTMs geradas, em tabela ordenável por funil, produto e tipo.
