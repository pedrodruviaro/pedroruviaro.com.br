# Como nasceu o theme toggler do BMS Core

Todo projeto grande chega num dia em que alguém pede o tema escuro. No BMS Core esse dia veio depois de anos de telas escritas com cor fixa no `className`, tabelas pesadas, três idiomas e um design system que já tinha história. O pedido parecia pequeno: um botãozinho na barra superior. Na prática, o botão foi a última coisa que escrevi.

Este artigo é o registro das decisões que apareceram no caminho. Não é um tutorial de "como fazer dark mode em 5 minutos", porque o problema nunca é ligar a classe. O problema é tudo que acontece em volta.

## O ponto de partida: classe, não media query

A primeira escolha foi se o tema seguiria o sistema operacional do usuário ou uma preferência explícita dele.

Fui de preferência explícita, com uma classe `dark` no `<html>`. O motivo é bem prático: a migração das telas para o tema escuro é incremental, feita módulo por módulo, e existem times diferentes trabalhando em partes diferentes do app. Se eu tivesse ligado o tema no `prefers-color-scheme`, todo mundo que usa o sistema no escuro cairia num app meio migrado sem nunca ter pedido isso. Metade das telas bonitas, metade com blocos brancos no meio da noite.

No Tailwind v4 essa escolha precisa ser declarada:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Sem essa linha o Tailwind resolveria `dark:` pela media query do sistema e o botão simplesmente não teria efeito. O `:where()` está ali para manter a especificidade em zero, senão o variante começa a ganhar de utilities mais específicas por acidente e você passa a debugar cascata em vez de tema.

O valor padrão ficou em claro, com um comentário no código dizendo exatamente onde trocar quando a migração terminar. Ter esse ponteiro escrito vale mais do que parece: em seis meses ninguém lembra que a decisão era temporária.

## O flash branco que ninguém aceita

O primeiro bug real apareceu antes de qualquer refinamento. Quem escolhia o tema escuro, recarregava a página e via um flash branco. Faz sentido: o React só monta depois do bundle carregar, e até lá o `<html>` está sem a classe.

A solução é antiga e continua sendo a melhor. Um script bloqueante no `index.html`, antes de tudo:

```html
<script>
  try {
    var temaSalvo = localStorage.getItem('persist/tema')
    if (temaSalvo !== null && JSON.parse(temaSalvo) === 'escuro') {
      document.documentElement.classList.add('dark')
    }
  } catch (erro) {
    /* localStorage bloqueado ou valor corrompido: segue no tema claro. */
  }
</script>
```

São poucos microssegundos de bloqueio e eles compram a coisa mais visível do projeto todo.

O preço dessa solução é uma duplicação que não tem como evitar: a chave `'persist/tema'` existe aqui e existe de novo no contexto do React. O script roda antes do bundle, então não pode importar nada. Deixei o aviso nos dois lugares, em maiúsculas, dizendo que mudou aqui, muda lá. Duplicação documentada é dívida; duplicação silenciosa é armadilha.

Esse script também virou a base de outra coisa que eu não tinha previsto. Alguns componentes do app montam antes do provider de tema existir, como o loader do Keycloak e a tela de erro de autenticação. Chamar o hook de tema neles quebra. Mas o `dark:hidden` funciona, porque a classe já está aplicada no `<html>` desde antes do React. Um problema de ordem de montagem resolvido por CSS.

## Tokens antes do botão

Antes de escrever o toggler, o trabalho de verdade foi transformar cor em papel.

O app tinha `bg-white`, `text-gray-700`, `border-gray-400` e uns tantos hex cravados. Isso não tem tema escuro possível. Então todas as cores viraram tokens semânticos declarados duas vezes, uma em `:root` e uma em `.dark`, e expostos ao Tailwind:

```css
:root {
  color-scheme: light;
  --card: #ffffff;
}
.dark {
  color-scheme: dark;
  --card: #121619;
}
@theme {
  --color-card: var(--card);
}
```

Com isso, a regra que passou a valer para o time inteiro é curta: escreva o token, não escreva a cor. Se você usar `bg-card text-foreground border-border`, o tema escuro sai de graça e você não digita um único `dark:`.

```tsx
// antes
<div className="bg-white text-gray-700 border border-gray-400">

// depois, funciona nos dois temas
<div className="bg-card text-foreground border border-border">
```

Duas coisas que eu não esperava e que valeram o aprendizado.

A primeira é que `color-scheme` não é decorativo. É ele que faz o navegador pintar scrollbar, `input` e `select` nativos no esquema certo. Sem essa declaração, você monta um tema escuro impecável e a barra de rolagem continua branca.

A segunda é que nomear token por papel, e não por cor, muda a conversa. O fundo de campo de formulário no nosso design não é a superfície de card, é o fundo da página delimitado só por uma borda. No tema claro os dois são branco, então a diferença nunca apareceu. No escuro ela apareceu na hora. Quando alguém pergunta se usa `card` ou `background`, a pergunta certa não é "que cor é isso hoje", é "que papel essa superfície tem".

Também aceitei que o token não cobre tudo. Cores pastel viram blocos quase brancos no escuro e acentos muito escuros somem. Nesses casos o padrão que ficou é manter a classe clara intacta e adicionar o par escuro ao lado:

```tsx
'bg-orange-300 dark:bg-primary/15'
'text-gray-400 dark:text-foreground-muted'
```

Isso é intencional e virou item de checklist: migrar para o escuro não pode causar regressão no claro. O tema claro tem que ficar pixel a pixel como estava.

## A animação, e por que não foi um transition

Com os tokens no lugar, o toggler funcionava. Funcionava e era feio: a tela inteira trocava de cor num piscar seco.

A tentação óbvia é colocar `transition: background-color 300ms` em tudo. Testei e descartei rápido, por dois motivos.

O primeiro é custo. Transicionar cor em cada nó da página custa proporcionalmente ao número de nós, e nossas telas de tabela têm muitos nós. Dava para ver a lentidão.

O segundo é que `color-scheme` não anima. Então, no meio do fade, a scrollbar e os controles nativos trocariam de uma vez, sozinhos, fora do ritmo do resto. O efeito fica pior do que não ter efeito nenhum.

Fui de View Transitions API. O navegador tira uma foto da tela antes e outra depois, e eu animo só o recorte entre as duas. O custo é fixo, duas fotos, independente de quantos elementos existem na página.

```ts
export function animarTrocaDeTema(aplicar: () => void, origem?: OrigemTransicaoTema): void {
  if (!documento.startViewTransition || !origem || prefereMenosMovimento()) {
    aplicar()
    return
  }

  raiz.style.setProperty(VAR_X, `${origem.x}px`)
  raiz.style.setProperty(VAR_Y, `${origem.y}px`)
  raiz.style.setProperty(VAR_RAIO, `${calcularRaio(origem)}px`)
  raiz.classList.add(CLASSE_TRANSICAO)

  const transicao = documento.startViewTransition(aplicar)
  transicao.finished.then(limpar, limpar)
}
```

O efeito escolhido foi um círculo que cresce a partir do botão de tema, revelando a tela nova por cima da antiga.

```css
@keyframes revelar-tema {
  from {
    clip-path: circle(0 at var(--tema-origem-x, 50%) var(--tema-origem-y, 50%));
  }
  to {
    clip-path: circle(
      var(--tema-origem-raio, 150vmax) at var(--tema-origem-x, 50%) var(--tema-origem-y, 50%)
    );
  }
}
```

Três detalhes desse bloco custaram tempo e vale registrar.

O comportamento padrão da API é um cross-fade, com as duas camadas em `mix-blend-mode: plus-lighter` dentro de um grupo isolado. Nada disso serve para um reveal por recorte. Se você não desligar o blend, a borda do círculo clareia e fica um halo esquisito acompanhando a animação.

O raio não pode ser um número redondo qualquer. Ele precisa ser a distância da origem até o canto mais distante da viewport, senão um botão no topo à direita deixa o canto de baixo à esquerda sem revelar. É um `Math.hypot` e resolve.

E o easing ficou `linear` de propósito. Testei com ease-out e a animação parecia travar no fim, porque a borda do círculo ainda está atravessando a tela quando a velocidade já caiu quase a zero. Em velocidade constante o círculo chega e acaba.

Tudo isso está escopado numa classe `trocando-tema` que só existe durante a transição, para não sequestrar outras view transitions que o app venha a ter depois.

## Os detalhes que só aparecem no uso

A parte mais interessante do trabalho foi essa. Nenhum desses problemas estava no plano.

**O ícone do botão saltava no fim da animação.** A foto do "depois" é tirada no momento em que o callback retorna, e o estado do React ainda não tinha atualizado. Resultado: o círculo revelava a tela nova com o ícone antigo, e o ícone trocava depois, num salto. A saída foi aplicar a classe direto no DOM e forçar o React a acompanhar dentro do mesmo bloco síncrono.

```tsx
animarTrocaDeTema(() => {
  aplicarTemaNoDocumento(proximo)
  flushSync(() => definirTema(proximo))
}, origem)
```

**A origem do círculo vem do botão, não do clique.** Parece detalhe, mas quem aciona o botão pelo teclado não gera coordenadas de mouse. Pegando o retângulo do botão, o círculo sempre sai do centro do ícone, no mouse e no teclado.

**Abas ficavam fora de sincronia.** Quem trabalha com duas abas do app abertas trocava o tema numa e a outra continuava clara. O evento `storage` resolve, e resolve bem, porque ele só dispara nas outras abas. Não existe risco de laço com a própria escrita.

**Nem todo mundo quer animação.** Se o navegador não suporta a API, se não existe ponto de origem ou se o usuário pediu `prefers-reduced-motion: reduce`, a função só aplica o tema e volta. A troca acontece instantânea e ninguém fica sem tema por causa de um efeito.

**localStorage pode simplesmente não estar lá.** Modo privado, cookies de terceiros bloqueados, valor corrompido de uma versão anterior. Em todos esses casos a leitura cai no padrão em silêncio e a escrita falha em silêncio. O tema é cosmético; não é ele que vai derrubar a tela do usuário.

## O botão, finalmente

O componente ficou pequeno, e isso é o resultado esperado quando as decisões estão em outro lugar.

```tsx
const rotulo = t(estaEscuro ? traducao.tema.ativarClaro : traducao.tema.ativarEscuro)

const alternarComAnimacao = (evento: MouseEvent<HTMLButtonElement>) => {
  const { left, top, width, height } = evento.currentTarget.getBoundingClientRect()
  alternarTema({ x: left + width / 2, y: top + height / 2 })
}
```

Uma decisão de acessibilidade que eu gostei de tomar: o ícone e o texto dizem coisas diferentes, de propósito. O ícone mostra o tema que está ativo, sol no escuro e lua no claro, porque é o que o design pede e é o que a maioria dos apps faz. Já o `aria-label` e o tooltip descrevem a ação, "Ativar tema claro", porque para quem usa leitor de tela a informação útil é o que vai acontecer ao apertar, não o estado atual. O `aria-pressed` completa, contando o estado de forma programática.

## O que eu levo disso

O toggler de tema é um daqueles recursos que parecem uma tarde de trabalho e viram uma semana. O botão é a menor parte.

Três coisas que eu faria igual em outro projeto.

Começar pelos tokens, e nomear por papel em vez de cor. Isso não é preparação para o dark mode, é melhoria do código independente do tema. O dark mode só foi o que expôs a falta.

Escrever o motivo junto da decisão. Quase todo trecho que mostrei aqui tem um comentário no código explicando por que está daquele jeito, principalmente os estranhos, como o `isolation: auto` e o `linear`. Sem isso, o próximo a passar por ali "limpa" o código e reintroduz o bug.

Deixar tudo degradar sozinho. Sem suporte do navegador, sem localStorage, com movimento reduzido, com componente montando antes do provider. Em todos esses caminhos o usuário ainda tem um app com tema funcionando. A animação é o enfeite, não o recurso.

E a regra que mais economizou discussão em code review continua sendo a mais curta: escreva o token, não escreva a cor.
