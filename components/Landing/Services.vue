<script setup lang="ts">
import { loadSvgMotion } from "~/utils/motion"

// O que eu faço: à esquerda, o desenho de um site; à direita, a lista dos
// cinco itens. Uma linha verde circula a parte do desenho que cada item
// corrige, a parte muda (antes -> depois) e a divisória do item fica verde.
// A sequência toca uma vez, quando metade do desenho aparece, e termina com o
// site pronto. Depois, passar o mouse ou tocar num item repete só a mudança dele.
//
// O HTML do servidor é o estado final (site corrigido, linha em volta dele):
// sem JS ou com menos movimento fica assim. Com movimento, o script monta o
// estado inicial e tudo é revertido ao desmontar. Sem ScrollTrigger aqui: a
// largada é um IntersectionObserver.
const services = [
  {
    title: "O Google entende suas páginas",
    text: "Páginas sem título ou com erro confundem o Google. Eu acho esses problemas e corrijo.",
  },
  {
    title: "Seu site fala o que seu cliente procura",
    text: "Troco frases genéricas, como “Bem-vindo ao nosso site”, pelas palavras que seu cliente digita.",
  },
  {
    title: "Seu site abre rápido no celular",
    text: "Vejo o que deixa o site lento e resolvo, para o cliente não desistir antes de ele abrir.",
  },
  {
    title: "A visita sabe como chamar você",
    text: "Deixo claro como pedir orçamento ou falar com você. Se faltar uma página para isso, eu crio.",
  },
  {
    title: "As correções vão ao ar",
    text: "Se você quiser, eu mesmo coloco no ar. Sou desenvolvedor.",
  },
] as const

interface Caixa {
  x: number
  y: number
  w: number
  h: number
}

/** Área que a linha circula em cada item (coordenadas do viewBox): x, y, largura, altura */
const ALVOS = [
  [28, 20, 178, 40],
  [26, 86, 292, 92],
  [418, 110, 176, 320],
  [26, 236, 278, 74],
  [3, 3, 594, 428],
] as const

const caixa = (i: number): Caixa => {
  const [x, y, w, h] = ALVOS[i]!
  return { x, y, w, h }
}

/** Retângulo arredondado; os cantos se ajustam ao tamanho do alvo */
const traco = ({ x, y, w, h }: Caixa) => {
  const r = Math.min(h / 2, 30)
  const R = x + w
  const B = y + h
  return `M${x + r} ${y}L${R - r} ${y}Q${R} ${y} ${R} ${y + r}L${R} ${B - r}Q${R} ${B} ${R - r} ${B}L${x + r} ${B}Q${x} ${B} ${x} ${B - r}L${x} ${y + r}Q${x} ${y} ${x + r} ${y}`
}

/** Estado final, o mesmo no servidor e no cliente: a linha em volta do site inteiro */
const LACO_FINAL = traco(caixa(4))

const titleId = useId()
const root = ref<HTMLElement>()

useLandingMotion(root, ({ gsap, root: el }) => {
  let alive = true
  let ctx: gsap.Context | undefined
  let stop: (() => void) | undefined

  function one<T extends Element>(selector: string, scope: ParentNode = el): T {
    const found = scope.querySelector<T>(selector)
    if (!found) throw new Error(`[LandingServices] ${selector} não encontrado`)
    return found
  }

  function build(context: gsap.Context) {
    const laco = one<SVGPathElement>(".laco")
    const itens = Array.from(el.querySelectorAll<HTMLLIElement>(".lista > li"))
    const parte = itens.map((_, i) => one(`[data-p="${i}"]`))
    const antes = parte.map((p) => one(".antes", p))
    const depois = parte.map((p) => one(".depois", p))
    const pos = caixa(0)
    const desenha = () => laco.setAttribute("d", traco(pos))
    const giro = gsap.to(one(".giro"), {
      rotation: 360,
      svgOrigin: "506 270",
      duration: 0.9,
      ease: "none",
      repeat: -1,
      paused: true,
    })
    let ativo = -1
    let abertura = true

    // ---------- estado inicial: o site antes ----------
    gsap.set(antes, { opacity: 1 })
    gsap.set(depois, { opacity: 0 })
    gsap.set(itens, { "--l": 0, "--o": "left" })
    gsap.set(laco, { drawSVG: "0%" })
    desenha()

    // Aponta (a linha vai até a parte) e muda (antes -> depois)
    const passo = (t: gsap.core.Timeline, i: number, at: number) => {
      t.call(
        () => {
          ativo = i
          if (i === 2) giro.play()
        },
        undefined,
        at,
      )
        .to(pos, { ...caixa(i), duration: 0.6, ease: "power3.inOut", onUpdate: desenha }, at)
        .set(itens[i]!, { "--o": "left" }, at)
        .to(itens[i]!, { "--l": 1, duration: 0.6, ease: "power3.inOut" }, at)
        .to(antes[i]!, { opacity: 0, y: -8, duration: 0.22, ease: "power2.in" }, at + 0.75)
        .fromTo(
          depois[i]!,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false },
          at + 0.95,
        )
      if (i === 2) t.call(() => giro.pause(), undefined, at + 1)
      itens.forEach((o, k) => {
        if (k !== i)
          t.set(o, { "--o": "right" }, at).to(
            o,
            { "--l": 0, duration: 0.45, ease: "power3.inOut" },
            at,
          )
      })
    }

    // Abertura: toca uma vez, corrigindo o site inteiro
    let tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        abertura = false
      },
    })
    tl.to(laco, { drawSVG: "100%", duration: 0.7, ease: "power2.inOut" }, 0)
    itens.forEach((_, i) => passo(tl, i, i * 1.55))

    // Começa quando metade do desenho está visível, para não tocar fora da tela
    const olho = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          olho.disconnect()
          if (abertura) tl.play()
        }
      },
      { threshold: 0.5 },
    )
    olho.observe(one(".site"))

    // Depois: passar o mouse ou tocar num item repete a mudança dele. Criado
    // fora da montagem (num evento), por isso entra no contexto com `add`:
    // assim o revert também desfaz o que o hover deixou.
    const repete = (i: number) => {
      if (i === ativo || (abertura && !tl.progress())) return
      abertura = false
      tl.kill()
      giro.pause()
      context.add(() => {
        gsap.set(laco, { drawSVG: "100%" })
        gsap.set(antes, { opacity: 0, y: 0 })
        gsap.set(depois, { opacity: 1, y: 0 })
        gsap.set(antes[i]!, { opacity: 1 })
        gsap.set(depois[i]!, { opacity: 0 })
        ativo = i
        tl = gsap.timeline()
        passo(tl, i, 0)
      })
    }

    // Espera 90 ms e só aceita movimento real do mouse: a página rolando sob
    // o cursor parado também dispara pointermove, mas sem movementX/Y.
    let espera: ReturnType<typeof setTimeout> | undefined
    const ouve = itens.map((li, i) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType === "mouse" && (e.movementX || e.movementY)) {
          clearTimeout(espera)
          espera = setTimeout(repete, 90, i)
        }
      }
      const toca = () => repete(i)
      li.addEventListener("pointermove", move)
      li.addEventListener("click", toca)
      return () => {
        li.removeEventListener("pointermove", move)
        li.removeEventListener("click", toca)
      }
    })

    return () => {
      olho.disconnect()
      clearTimeout(espera)
      tl.kill()
      giro.kill()
      ouve.forEach((f) => f())
    }
  }

  function teardown() {
    stop?.()
    stop = undefined
    ctx?.revert()
    ctx = undefined
    // A linha é desenhada por setAttribute (fora do GSAP): volta ao estado final
    el.querySelector(".laco")?.setAttribute("d", LACO_FINAL)
    // O revert devolve os valores de partida como `style` inline (vazios ou
    // iguais ao CSS). O template desta seção não tem `style`: limpa tudo.
    el.querySelectorAll("[style]").forEach((n) => n.removeAttribute("style"))
  }

  // DrawSVG vem num chunk à parte (o mesmo da seção de dores). Se a seção
  // desmontar antes de ele chegar, não monta nada.
  loadSvgMotion()
    .then(() => {
      if (!alive || !el.isConnected) return
      const context = gsap.context(() => {}, el)
      ctx = context
      try {
        context.add(() => {
          stop = build(context)
        })
      } catch {
        // Falhou no meio: volta para o estado final do servidor
        teardown()
      }
    })
    .catch(() => {})

  return () => {
    alive = false
    teardown()
  }
})
</script>

<template>
  <section ref="root" :aria-labelledby="titleId">
    <BaseContainer size="lg" class="muda">
      <h2 :id="titleId" class="text-text">
        Eu aponto o que mudar e faço a mudança.
      </h2>

      <div class="site">
        <svg viewBox="0 0 602 436" preserveAspectRatio="xMinYMin" aria-hidden="true">
          <rect class="papel borda" x="14" y="14" width="500" height="380" rx="14" />
          <path class="linha" d="M14 66H514" />

          <!-- 0. Título da página -->
          <g data-p="0">
            <text class="antes fraco" x="42" y="47">Sem título</text>
            <text class="depois" x="42" y="47">Conserto de ar</text>
          </g>

          <!-- 4. Selo: rascunho -> no ar -->
          <g data-p="4">
            <g class="antes">
              <rect class="soft" x="374" y="24" width="122" height="32" rx="16" />
              <text class="fraco" x="435" y="47" text-anchor="middle">Rascunho</text>
            </g>
            <g class="depois">
              <rect class="verde" x="404" y="24" width="92" height="32" rx="16" />
              <text class="branco" x="450" y="47" text-anchor="middle">No ar</text>
            </g>
          </g>

          <!-- 1. Chamada principal -->
          <g data-p="1">
            <g class="antes fraco">
              <text class="tit fraco" x="42" y="124">Bem-vindo ao</text>
              <text class="tit fraco" x="42" y="164">nosso site</text>
            </g>
            <g class="depois">
              <text class="tit" x="42" y="124">Conserto de</text>
              <text class="tit" x="42" y="164">ar-condicionado</text>
            </g>
          </g>

          <g class="soft">
            <rect x="42" y="190" width="320" height="10" rx="5" />
            <rect x="42" y="212" width="250" height="10" rx="5" />
            <rect x="42" y="330" width="160" height="40" rx="8" />
            <rect x="218" y="330" width="160" height="40" rx="8" />
          </g>

          <!-- 3. Contato -->
          <g data-p="3">
            <text class="antes fraco" x="42" y="280">fale conosco</text>
            <g class="depois">
              <rect class="verde" x="42" y="246" width="246" height="54" rx="10" />
              <text class="branco" x="165" y="280" text-anchor="middle">Chamar no WhatsApp</text>
            </g>
          </g>

          <!-- 2. Celular: carregando -> página pronta -->
          <g data-p="2">
            <rect class="papel tela" x="430" y="122" width="152" height="296" rx="24" />
            <g class="antes">
              <circle class="anel" cx="506" cy="270" r="22" />
              <path class="giro" d="M506 248A22 22 0 0 1 528 270" />
            </g>
            <g class="depois">
              <rect class="tinta" x="450" y="150" width="96" height="13" rx="6.5" />
              <rect class="tinta" x="450" y="171" width="70" height="13" rx="6.5" />
              <rect class="soft" x="450" y="200" width="112" height="96" rx="8" />
              <rect class="papel risco" x="468" y="222" width="76" height="28" rx="5" />
              <path class="risco" d="M476 242H536M484 260v12M506 260v18M528 260v12" />
              <rect class="soft" x="450" y="312" width="112" height="9" rx="4.5" />
              <rect class="soft" x="450" y="329" width="80" height="9" rx="4.5" />
              <rect class="verde" x="450" y="358" width="112" height="32" rx="8" />
            </g>
          </g>

          <path class="laco" :d="LACO_FINAL" />
        </svg>
      </div>

      <ul class="lista">
        <li v-for="service in services" :key="service.title">
          <h3 class="text-text">{{ service.title }}</h3>
          <p class="text-text-muted">{{ service.text }}</p>
        </li>
      </ul>
    </BaseContainer>
  </section>
</template>

<style scoped>
.muda {
  padding-block: clamp(48px, 9vh, 96px);
  display: grid;
  grid-template: auto 1fr / minmax(0, 1fr) minmax(0, 1fr);
  column-gap: clamp(32px, 7vw, 130px);
}

.muda h2 {
  grid-area: 1 / 1;
  margin: 0 0 clamp(20px, 4vh, 40px);
  font-size: clamp(2rem, 3.5vw, 3.75rem);
  line-height: 1.04;
  letter-spacing: -0.04em;
  font-weight: 500;
  text-wrap: balance;
}

.site {
  grid-area: 2 / 1;
}
.site svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 52vh;
  overflow: visible;
}

/* As linhas da grade esticam: os itens ocupam a altura toda da lista, sem
   vãos que não respondam ao mouse */
.lista {
  grid-column: 2;
  grid-row: 1 / 3;
  display: grid;
  list-style: none;
  margin: 0;
  padding: 0;
}
.lista li {
  position: relative;
  display: grid;
  align-content: center;
  padding: clamp(13px, 2vh, 20px) 0;
  border-bottom: 1px solid rgb(var(--border) / 0.7);
}
.lista li:first-child {
  padding-top: 4px;
}
/* Divisória verde do item ativo: --l (0 a 1) e --o (lado de onde cresce)
   vêm do script */
.lista li::after {
  content: "";
  position: absolute;
  inset: auto 0 -2px;
  height: 3px;
  border-radius: 3px;
  background: rgb(var(--accent));
  transform: scaleX(var(--l, 0));
  transform-origin: var(--o, left);
}
.lista h3 {
  margin: 0;
  font-size: clamp(1.25rem, 1.75vw, 1.8rem);
  line-height: 1.2;
  letter-spacing: -0.025em;
  font-weight: 500;
}
.lista p {
  margin: 5px 0 0;
  font-size: 17px;
  line-height: 1.4;
}

/* ---------- SVG ---------- */
.site text {
  font-family: inherit;
  font-size: 21px;
  font-weight: 500;
  letter-spacing: -0.02em;
  fill: rgb(var(--text));
}
.site .tit {
  font-size: 35px;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.site .fraco {
  fill: rgb(var(--text-muted));
}
.site .branco {
  fill: rgb(var(--accent-fg));
}
/* Estado do servidor: o site já corrigido */
.site .antes {
  opacity: 0;
}

.papel {
  fill: rgb(var(--bg));
}
.borda {
  stroke: rgb(var(--border) / 0.7);
  stroke-width: 2;
}
.linha {
  stroke: rgb(var(--border) / 0.7);
  stroke-width: 2;
}
/* Tons do --border (não são cinzas novos), como na seção de dores */
.soft {
  fill: rgb(var(--border) / 0.3);
}
.tinta {
  fill: rgb(var(--text));
}
.tela {
  stroke: rgb(var(--text));
  stroke-width: 4;
}
/* Fundos com texto branco: o verde escuro mantém o contraste (o mesmo da
   seção de dores) */
.verde {
  fill: rgb(var(--accent-dark));
}
.anel {
  fill: none;
  stroke: rgb(var(--border) / 0.3);
  stroke-width: 6;
}
.giro {
  fill: none;
  stroke: rgb(var(--text-muted));
  stroke-width: 6;
  stroke-linecap: round;
}
.risco {
  stroke: rgb(var(--text-muted));
  stroke-width: 2.5;
  stroke-linecap: round;
}
path.risco {
  fill: none;
}
.laco {
  fill: none;
  stroke: rgb(var(--accent));
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 767px) {
  .muda {
    display: block;
  }
  .site {
    margin-bottom: 20px;
  }
  .lista li:first-child {
    padding-top: 13px;
  }
}
</style>
