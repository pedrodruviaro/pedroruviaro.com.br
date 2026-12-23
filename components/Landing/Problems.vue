<script setup lang="ts">
import { fontsReady, loadSvgMotion } from "~/utils/motion"

// Dores: três frases que o dono do negócio reconhece, cada uma com a resposta
// e uma cena em SVG. Uma linha verde só atravessa as três cenas: a seção fica
// fixa (pin) e a rolagem leva cada cena da dor à solução.
//   1. campo de busca: a pesquisa é digitada e "Seu site" entra em 2º lugar;
//   2. caminho único "Indicação" até "Seu site": surgem Google, Bing e IA;
//   3. novelo cercado de jargão: desfaz-se na pauta do que foi feito.
//
// O HTML do servidor é o estado final: as três dores empilhadas e resolvidas.
// Sem JS ou com menos movimento fica assim (sem pin). Com movimento, o script
// liga a classe `anim` na raiz (as três cenas passam a ocupar o mesmo lugar)
// e monta o estado inicial. Tudo é revertido ao desmontar.
//
// Os três SVGs têm o mesmo viewBox e a mesma posição. A linha de uma cena
// sempre vira a reta RETA antes da troca, e a da próxima começa nessa mesma
// reta: é isso que faz parecer uma linha só.
const scenes = [
  {
    pain: "Meu concorrente aparece no Google e eu não.",
    answer: "Descubro o que seu cliente digita e preparo seu site para isso.",
  },
  {
    pain: "Meus clientes só chegam por indicação.",
    answer: "Deixo seu site pronto para quem ainda não conhece você.",
  },
  {
    pain: "Já paguei por site e não entendi o que recebi.",
    answer: "Explico cada mudança em português claro: o que foi feito, por quê e o que mudou.",
  },
] as const

/** Forma de passagem entre as cenas */
const RETA = "M0 240H640"
/** O caminho da indicação, já reto, na altura da reta */
const INDICACAO = "M150 240H430"

/** Curva embolada: entra pela esquerda na reta e sai pela direita nela */
function novelo() {
  const p: [number, number][] = [[0, 240]]
  const n = 64
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const a = t * Math.PI * 2
    const e = Math.sin(Math.PI * t) ** 0.35
    p.push([
      110 + 420 * t + 150 * e * Math.sin(a * 5),
      240 + 160 * e * Math.sin(a * 7 + 0.6) * Math.cos(a * 1.5),
    ])
  }
  p.push([640, 240])
  let d = `M${p[0]}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i]!
    const b = p[i]!
    const c = p[i + 1]!
    const e = p[i + 2] || c
    d += `C${[
      b[0] + (c[0] - a[0]) / 6,
      b[1] + (c[1] - a[1]) / 6,
      c[0] - (e[0] - b[0]) / 6,
      c[1] - (e[1] - b[1]) / 6,
      c[0],
      c[1],
    ].map((v) => v.toFixed(1))}`
  }
  return d
}

const titleId = useId()
const root = ref<HTMLElement>()

useLandingMotion(root, ({ gsap, ScrollTrigger, SplitText, root: el, below }) => {
  let alive = true
  let ctx: gsap.Context | undefined
  const undo: (() => void)[] = []

  /** Valor de um token de cor (triplet RGB do main.css) que o GSAP sabe interpolar */
  const token = (name: string) =>
    `rgb(${getComputedStyle(el).getPropertyValue(name).trim().split(/\s+/).join(",")})`

  function one<T extends Element>(selector: string, scope: ParentNode = el): T {
    const found = scope.querySelector<T>(selector)
    if (!found) throw new Error(`[LandingProblems] ${selector} não encontrado`)
    return found
  }
  const all = <T extends Element>(selector: string, scope: ParentNode = el) =>
    Array.from(scope.querySelectorAll<T>(selector))

  function build() {
    const section = one<HTMLElement>(".dores")
    const dores = all<HTMLElement>(".dor")
    const fio = dores.map((d) => one<SVGPathElement>(".fio", d))
    const fim = fio.map((f) => f.getAttribute("d") ?? "")
    const svg = dores.map((d) => one<SVGSVGElement>("svg", d))
    const quotes = dores.map((d) => one<HTMLElement>("blockquote", d))
    const fala = quotes.map((q) => new SplitText(q, { type: "words" }))
    const resp = dores.map((d) => new SplitText(one("p", d), { type: "words" }))
    // Sem o `.dores`, o título fica fora do escopo de outra seção com h2
    const titulo = new SplitText(one("h2", section), {
      type: "words,chars",
      mask: "chars",
      charsClass: "c",
    })
    undo.push(() => [...fala, ...resp, titulo].forEach((s) => s.revert()))

    const busca = one<SVGTextElement>(".busca")
    const cursor = one<SVGPathElement>(".cursor")
    const frase = busca.textContent ?? ""
    const tecla = { n: 0 }
    const digita = () => {
      busca.textContent = frase.slice(0, Math.round(tecla.n))
      gsap.set(cursor, { x: 62 + (tecla.n ? busca.getComputedTextLength() : 0) })
    }

    // Pessoas chegando por cada canal (círculos criados aqui, removidos no undo)
    const gente = one<SVGGElement>(".gente")
    const accent = token("--accent")
    const bg = token("--bg")
    const bola = (x: number, y: number) => {
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle")
      c.setAttribute("r", "11")
      c.setAttribute("fill", accent)
      c.setAttribute("stroke", bg)
      c.setAttribute("stroke-width", "5")
      gsap.set(c, { x, y })
      gente.append(c)
      return c
    }
    const ponto = (p: SVGGeometryElement, k: number) =>
      p.getPointAtLength(p.getTotalLength() * k)
    const base = bola(270, 240)
    const pBase = ponto(fio[1]!, 0.42)
    const novas = all<SVGPathElement>(".canal").flatMap((c, i) =>
      [0.32, 0.68].map((k) => ({ c, k: k + [0, 0.06, -0.05][i]!, el: bola(150, 0) })),
    )
    undo.push(() => {
      gente.replaceChildren()
      busca.textContent = frase
      fio.forEach((f, i) => f.setAttribute("d", fim[i]!))
    })

    const r1 = one(".r1")
    const r2 = one(".r2")
    const r3 = one(".r3")
    const seu = one(".seu")
    const ind = one(".ind")
    const casa = one(".casa")
    const canais = all(".canal")
    const canaisTexto = all(".canais text")
    const jargao = one(".jargao")
    const claro = all(".claro text")

    // ---------- estado inicial: a dor ----------
    gsap.set(dores.slice(1), { opacity: 0 })
    gsap.set(fala.slice(1).flatMap((s) => s.words), { opacity: 0, y: 18 })
    gsap.set(resp.flatMap((s) => s.words), { opacity: 0, y: 12 })
    gsap.set(r1, { y: 0 })
    gsap.set(r2, { y: 110 })
    gsap.set(r3, { y: 220, opacity: 1 })
    gsap.set(seu, { y: 360, opacity: 0 })
    gsap.set(cursor, { opacity: 1 })
    digita()
    gsap.set(fio.slice(1), { attr: { d: RETA } })
    gsap.set(canaisTexto, { opacity: 0 })
    gsap.set(canais, { drawSVG: "0%" })
    gsap.set(ind, { y: 60, opacity: 0 })
    gsap.set(casa, { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" })
    gsap.set([base, ...novas.map((o) => o.el)], { scale: 0, transformOrigin: "50% 50%" })
    gsap.set(claro, { opacity: 0, y: 14 })

    // ---------- entrada, uma vez, quando a seção aparece ----------
    // Só no que ainda está abaixo da tela (como no resto da landing): o que
    // já está à vista ao montar não some para entrar de novo.
    const intro = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: section, start: "top 70%", once: true },
    })
    const entra = (targets: Element[], vars: gsap.TweenVars, at: number) => {
      const list = targets.filter(below)
      if (list.length) intro.from(list, vars, at)
    }
    entra(titulo.chars, { yPercent: 115, duration: 0.8, stagger: 0.014 }, 0)
    entra([fio[0]!], { drawSVG: "0%", duration: 1.3, ease: "power2.inOut" }, 0.25)
    entra([one(".entrada")], { opacity: 0, y: 30, duration: 0.7 }, 0.9)
    entra([quotes[0]!], { opacity: 0, y: 20, duration: 0.7 }, 0.5)

    // ---------- rolagem ----------
    // scrub .7, 4,5 telas e o snap `labelsDirectional` sem inércia: sem isso
    // o snap pula cenas.
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 1 },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * 4.5}`,
        pin: true,
        scrub: 0.7,
        invalidateOnRefresh: false,
        // O pin foi criado depois dos gatilhos das seções de baixo (ele
        // espera a fonte): calcula primeiro, para eles contarem o espaço dele
        refreshPriority: 1,
        snap: {
          snapTo: "labelsDirectional",
          inertia: false,
          duration: { min: 0.25, max: 0.9 },
          delay: 0.12,
          ease: "power1.inOut",
        },
      },
    })

    const muted = token("--text-muted")
    const responde = (i: number, at: number) =>
      tl
        .to(quotes[i]!, { color: muted }, at)
        .to(resp[i]!.words, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power2.out" }, at)

    // Cena i -> reta -> cena i+1
    const passa = (i: number, dor: string, at: number) => {
      const resto = Array.from(svg[i]!.children).filter((e) => e !== fio[i])
      tl.to(resto, { opacity: 0, duration: 0.6 }, at)
        .to([...fala[i]!.words, ...resp[i]!.words], { opacity: 0, y: -14, duration: 0.5, stagger: 0.01 }, at)
        .to(fio[i]!, { morphSVG: { shape: RETA, shapeIndex: 0 }, duration: 1 }, at + 0.2)
        .set(dores[i]!, { opacity: 0 }, at + 1.2)
        .set(dores[i + 1]!, { opacity: 1 }, at + 1.2)
        .to(fio[i + 1]!, { morphSVG: { shape: dor, shapeIndex: 0 }, duration: 1.1 }, at + 1.2)
        .to(fala[i + 1]!.words, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, at + 1.3)
    }

    tl.addLabel("dor1", 0)
    // 1. o cliente digita, seu site entra na lista
    tl.to(tecla, { n: frase.length, duration: 1.4, ease: "none", onUpdate: digita }, 0.3)
      .to(cursor, { opacity: 0, duration: 0.1 }, 1.8)
      .to(r3, { y: 330, opacity: 0, duration: 0.4 }, 1.6)
      .to(r2, { y: 220, duration: 0.6 }, 1.7)
      .to(seu, { opacity: 1, duration: 0.2 }, 2)
      .to(seu, { y: 110, duration: 0.9, ease: "back.out(1.2)" }, 2)
    responde(0, 1.5)
    tl.addLabel("sol1", 3.1)
    passa(0, INDICACAO, 3.7)

    // 2. um caminho só vira quatro
    tl.to(ind, { opacity: 1, duration: 0.5 }, 5.3)
      .to(casa, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, 5.3)
      .to(base, { scale: 1, duration: 0.4 }, 5.7)
      .addLabel("dor2", 6.4)
      .to(fio[1]!, { morphSVG: { shape: fim[1]!, shapeIndex: 0 } }, 6.8)
      .to(ind, { y: 0 }, 6.8)
      .to(base, { x: pBase.x, y: pBase.y }, 6.8)
      .to(canais, { drawSVG: "100%", duration: 1, stagger: 0.15 }, 7.1)
      .to(canaisTexto, { opacity: 1, duration: 0.4, stagger: 0.15 }, 7.1)
    novas.forEach((o, i) => {
      const p = { k: 0 }
      const at = 7.6 + i * 0.1
      const anda = () => {
        const q = ponto(o.c, p.k)
        gsap.set(o.el, { x: q.x, y: q.y })
      }
      anda()
      tl.to(o.el, { scale: 1, duration: 0.3 }, at).to(
        p,
        { k: o.k, duration: 1, ease: "power2.out", onUpdate: anda },
        at,
      )
    })
    responde(1, 7.6)
    tl.addLabel("sol2", 9.3)
    passa(1, novelo(), 9.9)

    // 3. o novelo se desfaz e vira pauta
    tl.to(jargao, { opacity: 1, duration: 0.5 }, 11.7)
      .addLabel("dor3", 12.6)
      .to(jargao, { opacity: 0, duration: 0.5 }, 13)
      .to(fio[2]!, { morphSVG: { shape: fim[2]!, shapeIndex: 0 }, duration: 1.7 }, 13)
      .to(claro, { opacity: 1, y: 0, duration: 0.5, stagger: 0.2, ease: "power2.out" }, 14.2)
    responde(2, 14.2)
    tl.addLabel("sol3", 15.4).to({}, { duration: 0.5 }, 15.4)

    // O pin acrescentou 4,5 telas: as seções de baixo recalculam seus gatilhos
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }

  function teardown() {
    ctx?.revert()
    ctx = undefined
    undo.splice(0).reverse().forEach((fn) => fn())
    // O revert devolve os valores de partida como `style` inline (vazios ou
    // iguais ao CSS). O template desta seção não tem `style`: limpa tudo.
    el.querySelectorAll(".dores [style]").forEach((n) => n.removeAttribute("style"))
    el.classList.remove("anim")
  }

  // Monta depois da fonte final (larguras do texto, cursor da busca) e dos
  // plugins de SVG. Se a seção desmontar antes, não monta nada.
  Promise.all([fontsReady(), loadSvgMotion()])
    .then(() => {
      if (!alive || !el.isConnected) return
      el.classList.add("anim")
      ctx = gsap.context(() => {}, el)
      try {
        ctx.add(build)
      } catch {
        // Falhou no meio: volta para as dores empilhadas, sem pin
        teardown()
        ScrollTrigger.refresh()
      }
    })
    .catch(() => {})

  return () => {
    alive = false
    const mounted = !!ctx
    teardown()
    // Troca de preferência com a página aberta: sem o pin, as seções de baixo
    // sobem 4,5 telas. Na saída da página o elemento já não está no DOM.
    if (mounted)
      requestAnimationFrame(() => {
        if (el.isConnected) ScrollTrigger.refresh()
      })
  }
})
</script>

<template>
  <!-- A raiz fica por fora do elemento fixado: o ScrollTrigger envolve a
       <section> num pin-spacer, e o Vue continua desmontando a div que criou -->
  <div ref="root">
    <section class="dores" :aria-labelledby="titleId">
      <BaseContainer size="lg" class="dores-box">
        <h2
          :id="titleId"
          class="mb-[clamp(20px,4vh,48px)] text-balance text-[clamp(2rem,5vw,5rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-text"
        >
          Isso acontece com o seu negócio?
        </h2>

        <div class="palco">
          <article v-for="(scene, index) in scenes" :key="index" class="dor">
            <div class="fala">
              <blockquote
                class="text-balance text-[clamp(1.6rem,3vw,3rem)] font-medium leading-[1.14] tracking-[-0.035em] text-text"
              >
                “{{ scene.pain }}”
              </blockquote>
              <p
                class="mt-[clamp(14px,3vh,32px)] max-w-[26em] text-pretty text-[clamp(1.15rem,1.9vw,1.9rem)] font-medium leading-[1.35] tracking-[-0.015em] text-accent-dark"
              >
                {{ scene.answer }}
              </p>
            </div>

            <!-- 1. Campo de busca: "Seu site" em 2º lugar -->
            <svg v-if="index === 0" viewBox="-4 0 648 480" aria-hidden="true">
              <!-- O <g> de fora é o que a rolagem esconde; o .entrada, o que a
                   entrada anima. Se os dois animassem o mesmo elemento, os
                   concorrentes sumiriam ao rolar de volta. -->
              <g>
                <g class="entrada">
                  <g class="r1">
                    <rect class="soft" x="20" y="130" width="600" height="92" rx="12" />
                    <circle class="mid" cx="68" cy="176" r="18" />
                    <text x="106" y="170">Seu concorrente</text>
                    <rect class="mid" x="106" y="188" width="330" height="9" rx="4.5" />
                  </g>
                  <g class="r2" transform="translate(0 220)">
                    <rect class="soft" x="20" y="130" width="600" height="92" rx="12" />
                    <circle class="mid" cx="68" cy="176" r="18" />
                    <text x="106" y="170">Outro concorrente</text>
                    <rect class="mid" x="106" y="188" width="270" height="9" rx="4.5" />
                  </g>
                  <g class="r3" opacity="0" transform="translate(0 330)">
                    <rect class="soft" x="20" y="130" width="600" height="92" rx="12" />
                    <circle class="mid" cx="68" cy="176" r="18" />
                    <text x="106" y="170">Mais um concorrente</text>
                    <rect class="mid" x="106" y="188" width="300" height="9" rx="4.5" />
                  </g>
                </g>
              </g>
              <g class="seu" transform="translate(0 110)">
                <rect class="verde" x="4" y="126" width="632" height="100" rx="12" />
                <circle class="claro-fill" cx="68" cy="176" r="18" />
                <path class="check" d="M60 176l6 7 11-13" />
                <text class="branco" x="106" y="170">Seu site</text>
                <rect class="claro-fill" x="106" y="188" width="380" height="9" rx="4.5" opacity=".55" />
              </g>
              <text class="busca" x="60" y="66">conserto de ar-condicionado</text>
              <path class="cursor" d="M0 42V72" opacity="0" />
              <path
                class="fio"
                d="M20 56C20 36 36 20 56 20H584C604 20 620 36 620 56C620 76 604 92 584 92H56C36 92 20 76 20 56"
              />
            </svg>

            <!-- 2. Indicação + Google, Bing e IA chegando ao site -->
            <svg v-else-if="index === 1" viewBox="-4 0 648 480" aria-hidden="true">
              <g class="canais">
                <path class="canal" d="M150 60C310 60 280 240 430 240" />
                <path class="canal" d="M150 300C290 300 300 240 430 240" />
                <path class="canal" d="M150 420C310 420 280 240 430 240" />
                <text x="0" y="69">Google</text>
                <text x="0" y="309">Bing</text>
                <text x="0" y="429">IA</text>
              </g>
              <text class="ind" x="0" y="189">Indicação</text>
              <path class="fio" d="M150 180C290 180 300 240 430 240" />
              <g class="gente" />
              <g class="casa">
                <rect class="tinta" x="430" y="184" width="206" height="112" rx="12" />
                <text class="branco" x="533" y="249" text-anchor="middle">Seu site</text>
              </g>
            </svg>

            <!-- 3. Novelo cercado de jargão vira pauta -->
            <svg v-else viewBox="-4 0 648 480" aria-hidden="true">
              <g class="jargao" opacity="0">
                <text class="cinza" x="0" y="40">schema markup</text>
                <text class="cinza" x="640" y="66" text-anchor="end">plugin de cache</text>
                <text class="cinza" x="24" y="462">certificado SSL</text>
                <text class="cinza" x="640" y="440" text-anchor="end">DNS apontado</text>
              </g>
              <path class="fio" d="M70 130H570C650 130 650 260 570 260H70C-10 260 -10 390 70 390H600" />
              <g class="claro">
                <text class="grande" x="70" y="106">O que foi feito</text>
                <text class="grande" x="70" y="236">Por que foi feito</text>
                <text class="grande" x="70" y="366">O que mudou</text>
              </g>
            </svg>
          </article>
        </div>
      </BaseContainer>
    </section>
  </div>
</template>

<style scoped>
.dores {
  padding-block: clamp(28px, 6vh, 72px);
}

/* A máscara do SplitText (criada pelo script, sem o atributo do scoped): a
   folga embaixo impede o corte do "g" de "negócio" */
.dores h2 :deep(.c-mask) {
  padding-bottom: 0.2em;
  margin-bottom: -0.2em;
}

.dor {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: clamp(24px, 6vw, 110px);
  align-items: center;
  margin-bottom: 80px;
}

.dor blockquote {
  margin: 0;
}

.dor svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

/* ---------- SVG ---------- */
.fio {
  fill: none;
  stroke: rgb(var(--accent));
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.canal {
  fill: none;
  stroke: rgb(var(--accent));
  stroke-width: 3;
  stroke-linecap: round;
}
svg text {
  font-family: inherit;
  font-size: 27px;
  font-weight: 500;
  letter-spacing: -0.02em;
  fill: rgb(var(--text));
}
svg .cinza {
  fill: rgb(var(--text-muted));
}
svg .branco {
  fill: rgb(var(--accent-fg));
}
svg .grande {
  font-size: 38px;
  font-weight: 600;
}
/* Resultados dos concorrentes: tons do --border (não são cinzas novos) */
.soft {
  fill: rgb(var(--border) / 0.3);
}
.mid {
  fill: rgb(var(--border) / 0.7);
}
/* O cartão "Seu site" leva texto branco: o verde escuro mantém o contraste */
.verde {
  fill: rgb(var(--accent-dark));
}
.claro-fill {
  fill: rgb(var(--accent-fg));
}
.check {
  fill: none;
  stroke: rgb(var(--accent-dark));
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cursor {
  stroke: rgb(var(--text));
  stroke-width: 2.5;
}
.tinta {
  fill: rgb(var(--text));
}

/* ---------- modo animado: as três dores ocupam o mesmo lugar ----------
   `anim` é ligada pelo script na raiz do componente (por fora do pin-spacer) */
.anim .dores {
  height: 100vh;
  height: 100svh;
}
.anim .dores-box {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.anim .palco {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
}
.anim .dor {
  grid-area: 1 / 1;
  margin: 0;
  min-height: 0;
}
.anim .dor svg {
  height: 100%;
  max-height: min(60vh, 600px);
}

/* Header fixo da landing (md+, 5rem): o título não fica embaixo dele no pin */
@media (min-width: 768px) {
  .anim .dores {
    padding-top: calc(5rem + clamp(16px, 4vh, 56px));
  }
}

@media (max-width: 767px) {
  .dor {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .anim .dor {
    grid-template-rows: auto minmax(0, 1fr);
    align-items: start;
  }
  .anim .dor svg {
    height: auto;
    max-height: 100%;
  }
  .anim .dor .fala {
    min-height: 11.5rem;
  }
  /* Botão do WhatsApp que flutua embaixo no celular: a cena não fica atrás dele */
  .anim .dores {
    padding-bottom: calc(clamp(28px, 6vh, 72px) + 4rem);
  }
}
</style>
