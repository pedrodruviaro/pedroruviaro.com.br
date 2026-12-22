<script setup lang="ts">
import { prefersReducedMotion } from "~/utils/motion"

/**
 * Crachá pendurado em um cordão (usado em /sobre e em /consultoria-seo).
 *
 * Foto e textos saem completos do servidor, já na posição de repouso: o
 * movimento é só `transform`, então o bloco não muda de tamanho e não há
 * mudança de layout. A física é uma mola amortecida feita à mão (sem GSAP nem
 * motor de física):
 *   - o "pivô" (cordão + cartão) gira em torno do topo do cordão;
 *   - o cartão tem uma segunda articulação no clipe, que reage com atraso
 *     às acelerações do pivô (um pêndulo duplo leve);
 *   - uma mola vertical faz a queda de entrada e o "puxar e soltar".
 * Entrada: abaixo da dobra, o crachá cai do alto quando entra na tela. Se já
 * está na tela ao carregar (ex.: /sobre), ele não é escondido à espera do JS
 * (a foto seria o LCP atrasado): parte do repouso, dá o tranco da queda (o
 * cordão segura) e balança.
 * O laço de `requestAnimationFrame` dorme quando o crachá está parado ou
 * fora da tela. Com `prefers-reduced-motion` ele fica parado.
 */
const props = withDefaults(
  defineProps<{
    name: string
    role: string
    extra?: string
    photo: string
    alt: string
    photoWidth?: number
    photoHeight?: number
    /** Tag do nome: `h1` quando o crachá é o título da página */
    nameTag?: string
  }>(),
  {
    extra: undefined,
    photoWidth: 607,
    photoHeight: 607,
    nameTag: "p",
  },
)

const photoAttrs = computed(() => ({
  src: props.photo,
  alt: props.alt,
  width: props.photoWidth,
  height: props.photoHeight,
  class: "aspect-[5/4] w-full object-cover object-[50%_25%]",
}))

const root = ref<HTMLElement | null>(null)
const pivot = ref<HTMLElement | null>(null)
const card = ref<HTMLElement | null>(null)

let teardown: (() => void) | undefined

onMounted(() => {
  const rootEl = root.value
  const pivotEl = pivot.value
  const cardEl = card.value
  if (!rootEl || !pivotEl || !cardEl) return

  if (prefersReducedMotion()) return

  try {
    teardown = startPhysics(rootEl, pivotEl, cardEl)
  } catch {
    pivotEl.style.cssText = ""
    cardEl.style.cssText = ""
  }
})

onBeforeUnmount(() => teardown?.())

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

function startPhysics(
  rootEl: HTMLElement,
  pivotEl: HTMLElement,
  cardEl: HTMLElement,
) {
  // Já na tela ao montar: começa no repouso, visível (sem salto nem flash)
  const rect = rootEl.getBoundingClientRect()
  const startsOnScreen = rect.top < window.innerHeight && rect.bottom > 0

  // Pivô (graus, graus/s), cartão relativo ao clipe, deslocamento vertical (px)
  let angle = 0
  let angularVelocity = 0
  let cardAngle = 0
  let cardVelocity = 0
  let offsetY = startsOnScreen ? 0 : -90
  let velocityY = 0
  let opacity = startsOnScreen ? 1 : 0
  // Inclinação 3D e ângulo-alvo vindos da proximidade do mouse
  let target = 0
  let tiltX = 0
  let tiltY = 0
  let tiltTargetX = 0
  let tiltTargetY = 0

  let visible = false
  let dropped = false
  let frame = 0
  let last = 0

  // Arraste
  let dragging = false
  let pointerId = -1
  let grabOffset = 0
  let grabDistance = 0
  let lastDragAngle = 0
  let lastDragTime = 0

  const apply = () => {
    pivotEl.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0) rotate(${angle.toFixed(3)}deg)`
    pivotEl.style.opacity = opacity < 1 ? opacity.toFixed(3) : ""
    cardEl.style.transform = `perspective(900px) rotate(${cardAngle.toFixed(3)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
    // O brilho corre pelo cartão conforme ele gira ou inclina
    cardEl.style.setProperty(
      "--cracha-shine",
      `${clamp(50 + (angle + cardAngle) * 2.2 + tiltY * 3, -40, 140).toFixed(1)}%`,
    )
  }

  const atRest = () =>
    !dragging &&
    opacity >= 1 &&
    Math.abs(angle - target) < 0.02 &&
    Math.abs(angularVelocity) < 0.05 &&
    Math.abs(cardAngle) < 0.02 &&
    Math.abs(cardVelocity) < 0.05 &&
    Math.abs(offsetY) < 0.05 &&
    Math.abs(velocityY) < 0.05 &&
    Math.abs(tiltX - tiltTargetX) < 0.02 &&
    Math.abs(tiltY - tiltTargetY) < 0.02

  const step = (now: number) => {
    frame = 0
    // Passo limitado: uma aba em segundo plano não pode "explodir" a mola
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now

    let angularAcceleration = 0
    if (!dragging) {
      angularAcceleration = -40 * (angle - target) - 2.4 * angularVelocity
      angularVelocity += angularAcceleration * dt
      angle += angularVelocity * dt
    }

    // O cartão "atrasa" em relação ao pivô e volta sozinho para o prumo
    const cardAcceleration =
      -140 * cardAngle - 6 * cardVelocity - 0.35 * angularAcceleration
    cardVelocity += cardAcceleration * dt
    cardAngle = clamp(cardAngle + cardVelocity * dt, -25, 25)

    if (!dragging) {
      const accelerationY = -170 * offsetY - 11 * velocityY
      velocityY += accelerationY * dt
      offsetY += velocityY * dt
    }

    opacity = Math.min(1, opacity + dt * 5)
    const ease = 1 - Math.exp(-dt * 8)
    tiltX += (tiltTargetX - tiltX) * ease
    tiltY += (tiltTargetY - tiltY) * ease

    apply()
    if (atRest()) {
      angle = target
      cardAngle = 0
      offsetY = 0
      apply()
      return
    }
    schedule()
  }

  const schedule = () => {
    if (frame || !visible || !dropped) return
    last = performance.now()
    frame = requestAnimationFrame(step)
  }

  // Estado inicial: erguido e transparente, até entrar na tela
  apply()

  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting
      if (visible && !dropped) {
        dropped = true
        // Queda: a mola vertical segura o tranco e o impulso faz balançar.
        // Do repouso, o tranco é para baixo (o cordão estica e segura).
        velocityY = startsOnScreen ? 260 : 120
        angularVelocity = startsOnScreen ? 80 : 95
      }
      if (visible) schedule()
      else if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    },
    { threshold: 0.15 },
  )
  observer.observe(rootEl)

  // Ângulo do ponteiro em relação ao topo do cordão (0 = logo abaixo).
  // rotate(+θ) leva a ponta para a esquerda, daí o sinal invertido.
  const pivotOrigin = () => {
    const rect = rootEl.getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.top }
  }
  const pointerAngle = (event: PointerEvent) => {
    const origin = pivotOrigin()
    return (
      (-Math.atan2(event.clientX - origin.x, event.clientY - origin.y) * 180) /
      Math.PI
    )
  }
  const pointerDistance = (event: PointerEvent) => {
    const origin = pivotOrigin()
    return Math.hypot(event.clientX - origin.x, event.clientY - origin.y)
  }

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("a")) return
    dragging = true
    pointerId = event.pointerId
    cardEl.setPointerCapture(pointerId)
    grabOffset = angle - pointerAngle(event)
    grabDistance = pointerDistance(event)
    lastDragAngle = angle
    lastDragTime = performance.now()
    angularVelocity = 0
    rootEl.dataset.dragging = ""
    schedule()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (dragging && event.pointerId === pointerId) {
      const now = performance.now()
      angle = clamp(pointerAngle(event) + grabOffset, -55, 55)
      // Puxar para baixo estica um pouco, como um elástico
      offsetY = clamp((pointerDistance(event) - grabDistance) * 0.35, -10, 48)
      velocityY = 0
      const elapsed = (now - lastDragTime) / 1000
      if (elapsed > 0.008) {
        angularVelocity = (angle - lastDragAngle) / elapsed
        lastDragAngle = angle
        lastDragTime = now
      }
      schedule()
    }
  }

  const onPointerUp = (event: PointerEvent) => {
    if (!dragging || event.pointerId !== pointerId) return
    dragging = false
    angularVelocity = clamp(angularVelocity, -420, 420)
    if (cardEl.hasPointerCapture(pointerId)) cardEl.releasePointerCapture(pointerId)
    delete rootEl.dataset.dragging
    schedule()
  }

  cardEl.addEventListener("pointerdown", onPointerDown)
  cardEl.addEventListener("pointermove", onPointerMove)
  cardEl.addEventListener("pointerup", onPointerUp)
  // Com `touch-action: pan-y`, um gesto vertical no celular vira rolagem e o
  // navegador cancela o ponteiro: solta o crachá.
  cardEl.addEventListener("pointercancel", onPointerUp)

  // Desktop: o crachá se inclina na direção do mouse quando ele se aproxima
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
  const onWindowMove = (event: PointerEvent) => {
    if (dragging || !visible || event.pointerType !== "mouse") return
    const rect = cardEl.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const radius = 480
    const influence = Math.max(0, 1 - Math.hypot(dx, dy) / radius)
    target = -clamp(dx / radius, -1, 1) * 7 * influence
    tiltTargetY = clamp(dx / radius, -1, 1) * 12 * influence
    tiltTargetX = -clamp(dy / radius, -1, 1) * 9 * influence
    schedule()
  }
  if (finePointer.matches) {
    window.addEventListener("pointermove", onWindowMove, { passive: true })
  }

  return () => {
    if (frame) cancelAnimationFrame(frame)
    observer.disconnect()
    cardEl.removeEventListener("pointerdown", onPointerDown)
    cardEl.removeEventListener("pointermove", onPointerMove)
    cardEl.removeEventListener("pointerup", onPointerUp)
    cardEl.removeEventListener("pointercancel", onPointerUp)
    window.removeEventListener("pointermove", onWindowMove)
  }
}
</script>

<template>
  <div ref="root" class="cracha relative">
    <!-- Ponto de fixação do cordão, no topo do bloco (não gira) -->
    <span
      aria-hidden="true"
      class="absolute left-1/2 top-0 z-10 h-2 w-7 -translate-x-1/2 rounded-sm bg-text"
    />

    <div ref="pivot" class="cracha-pivot">
      <!-- Cordão: fita no accent com uma costura central -->
      <div aria-hidden="true" class="relative mx-auto h-16 w-3.5 bg-accent md:h-20">
        <span class="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent-dark" />
      </div>

      <!-- Clipe metálico que prende o cordão ao furo do cartão -->
      <div aria-hidden="true" class="relative z-10 mx-auto -mt-px h-5 w-6 rounded-sm border-2 border-text-muted bg-surface" />

      <div
        ref="card"
        class="cracha-card relative -mt-3 select-none overflow-hidden rounded-lg border border-border/50 bg-bg shadow-lg"
      >
        <!-- Faixa superior com o furo onde o clipe passa -->
        <div class="flex h-9 items-start justify-center bg-text pt-2.5">
          <span aria-hidden="true" class="h-2 w-10 rounded-sm bg-bg" />
        </div>

        <div class="p-4 pb-5">
          <div class="overflow-hidden rounded border border-border/50 bg-surface">
            <!-- Slot para quem precisa trocar o <img> (ex.: modo robô da landing) -->
            <slot name="photo" :attrs="photoAttrs">
              <img v-bind="photoAttrs" decoding="async" draggable="false" />
            </slot>
          </div>

          <Component
            :is="props.nameTag"
            class="mt-4 text-2xl font-medium leading-tight tracking-[-0.02em] text-text"
          >
            {{ props.name }}
          </Component>
          <p class="mt-0.5 text-text-muted">{{ props.role }}</p>

          <p
            v-if="props.extra"
            class="microcopy mt-4 border-t border-border/40 pt-3 text-text-muted"
          >
            {{ props.extra }}
          </p>

          <div class="mt-4 flex items-center gap-2" aria-hidden="true">
            <LogoMark size="sm" class="!size-5" />
            <span class="microcopy text-text-muted">pedroruviaro.com.br</span>
          </div>
        </div>

        <!-- Brilho discreto: reflexo branco que corre conforme a inclinação -->
        <span aria-hidden="true" class="cracha-shine pointer-events-none absolute inset-0" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.cracha-pivot {
  transform-origin: 50% 0;
  will-change: transform;
}

.cracha-card {
  --cracha-shine: 50%;
  /* Gira em torno do clipe (topo do cartão) */
  transform-origin: 50% 0;
  /* O gesto vertical continua rolando a página no celular */
  touch-action: pan-y;
  cursor: grab;
}

.cracha[data-dragging] .cracha-card {
  cursor: grabbing;
}

.cracha-shine {
  background: linear-gradient(
    105deg,
    transparent calc(var(--cracha-shine) - 22%),
    rgb(var(--bg) / 0.22) var(--cracha-shine),
    transparent calc(var(--cracha-shine) + 22%)
  );
  mix-blend-mode: screen;
}

@media (prefers-reduced-motion: reduce) {
  .cracha-card {
    cursor: auto;
  }
}
</style>
