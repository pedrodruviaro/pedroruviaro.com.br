<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Problemas: o título atravessa a largura toda, vazado (só o contorno), e se
// preenche da esquerda para a direita ao entrar na tela. Nos pares, a frase
// "antes" é uma situação que o dono do negócio reconhece (dita por ele), riscada
// em verde como uma correção à caneta, e a frase "depois" é o que eu faço a
// respeito. Tudo está sempre no HTML; sem JS ou com menos movimento, o título
// já vem preenchido e os pares já vêm corrigidos.
const pairs = [
  {
    before: "Meu concorrente aparece no Google e eu não.",
    after: "Descubro o que seu cliente digita e preparo seu site para isso.",
  },
  {
    before: "Meus clientes só chegam por indicação.",
    after: "Deixo seu site pronto para quem ainda não conhece você.",
  },
  {
    before: "Já paguei por site e não entendi o que recebi.",
    after: "Explico tudo em português claro.",
  },
]
</script>

<template>
  <section class="py-24 lg:py-32">
    <BaseContainer size="lg">
      <div v-inview="{ threshold: 0.5, pending: true }" class="lp-title-wrap">
        <h2
          class="lp-hollow text-[2.4rem] font-medium leading-[0.95] tracking-[-0.045em] text-text sm:text-6xl lg:text-[5.25rem] xl:text-[6rem]"
        >
          Isso acontece com o seu negócio?
        </h2>
      </div>

      <ol class="mt-16 space-y-12 md:mt-20 md:space-y-14">
        <li
          v-for="(pair, index) in pairs"
          :key="pair.before"
          v-inview="0.6"
          class="lp-pair grid gap-3 md:gap-4 lg:grid-cols-12 lg:gap-10"
        >
          <p
            class="lp-before text-balance text-2xl font-medium leading-[1.1] tracking-[-0.03em] md:text-4xl lg:col-span-7 lg:text-[2.75rem]"
            :class="index % 2 ? 'lg:col-start-6' : ''"
          >
            <s class="lp-strike no-underline">“{{ pair.before }}”</s>
          </p>
          <p
            class="lp-after flex gap-3 text-lg leading-snug text-text md:text-xl lg:col-span-5 lg:pt-2"
            :class="index % 2 ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8'"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="mt-[0.2em] size-[1em] shrink-0 text-accent"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
            <span>{{ pair.after }}</span>
          </p>
        </li>
      </ol>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Título vazado: contorno na tinta, preenchimento por um fundo recortado no
   texto que cresce da esquerda para a direita. O estado final (sem JS, com
   menos movimento ou depois da animação) é o texto cheio. */
@supports (-webkit-background-clip: text) or (background-clip: text) {
  .lp-hollow {
    color: transparent;
    -webkit-text-stroke: 1.5px rgb(var(--text));
    background-image: linear-gradient(rgb(var(--text)), rgb(var(--text)));
    background-repeat: no-repeat;
    background-size: 100% 100%;
    -webkit-background-clip: text;
    background-clip: text;
  }

  @media (prefers-reduced-motion: no-preference) {
    .lp-hollow {
      transition: background-size 1.6s cubic-bezier(0.65, 0, 0.35, 1) 0.3s;
    }
    .lp-title-wrap[data-inview="out"] .lp-hollow,
    html.js .lp-title-wrap[data-inview="pending"] .lp-hollow {
      background-size: 0% 100%;
    }
    html.js .lp-title-wrap[data-inview="pending"] .lp-hollow {
      animation: lp-hollow-failsafe 0.01s 3s forwards;
    }
  }
}

@keyframes lp-hollow-failsafe {
  to {
    background-size: 100% 100%;
  }
}

/* O título também sobe e aparece. Ele é `v-inview` pendente: o servidor já o
   marca `pending` (no celular ele aparece logo abaixo do hero na abertura e
   entra como o último passo da entrada). Esse estado só vale com JS ativo, e o
   failsafe (no próprio wrap, é o que o v-inview confere) mostra tudo em 3s se
   o JS não chegar. */
@media (prefers-reduced-motion: no-preference) {
  .lp-title-wrap {
    transition:
      opacity 0.8s ease,
      transform 1s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .lp-title-wrap[data-inview="out"],
  html.js .lp-title-wrap[data-inview="pending"] {
    opacity: 0;
    transform: translateY(1.5rem);
  }
  html.js .lp-title-wrap[data-inview="pending"] {
    animation: lp-title-failsafe 0.01s 3s forwards;
  }
}

@keyframes lp-title-failsafe {
  to {
    opacity: 1;
    transform: none;
  }
}

/* Risco de caneta: um traço no accent que cresce da esquerda para a direita
   e, em frases de várias linhas, corre linha a linha (box-decoration slice) */
.lp-strike {
  text-decoration: none;
  background-image: linear-gradient(rgb(var(--accent)), rgb(var(--accent)));
  background-repeat: no-repeat;
  background-position: 0 56%;
  background-size: 100% 0.09em;
}

.lp-before {
  color: rgb(var(--text-muted));
}

@media (prefers-reduced-motion: no-preference) {
  .lp-strike {
    transition: background-size 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.15s;
  }
  .lp-before {
    transition: color 0.6s ease 0.6s;
  }
  .lp-after {
    transition:
      opacity 0.7s ease 0.85s,
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.85s;
  }

  .lp-pair[data-inview="out"] .lp-strike {
    background-size: 0% 0.09em;
  }
  .lp-pair[data-inview="out"] .lp-before {
    color: rgb(var(--text));
  }
  .lp-pair[data-inview="out"] .lp-after {
    opacity: 0;
    transform: translateY(1rem);
  }
}
</style>
