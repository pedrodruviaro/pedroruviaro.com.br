# AEO na prática: o que a auditoria acusou e o que era problema de verdade

Quando escrevi sobre a migração do site da Migrate de React para Next.js, o argumento central era que SEO tinha deixado de ser só sobre Google. O site rankeava bem e ainda assim era praticamente invisível para os sistemas de busca com IA. O problema não era ranking, era presença.

Depois daquela migração, o site passou a entregar HTML estruturado, com dados estruturados em todas as páginas, resumo de IA no conteúdo do blog, `llms.txt`, feed, cluster de hreflang. A base estava construída justamente pensando em como uma IA leria aquilo. Então rodei uma auditoria de AEO para conferir e ela voltou com seis erros. Seis. Coisas básicas, do tipo "falta o nome da organização" e "falta schema de Article ou WebPage".

A reação natural é sair corrigindo os seis. Foi o que quase aconteceu. O que apareceu quando fui olhar de perto é mais interessante do que a lista sugeria, e virou uma lição melhor sobre auditorias, sobre métricas e sobre trabalhar com IA do que qualquer um dos ajustes em si.

## O que a auditoria acusou

A lista era essa: imagens sem texto alternativo, nome da organização ausente, logo da organização ausente, nenhum schema de FAQPage ou HowTo, nenhum schema de Article ou WebPage, e título fora da faixa de 10 a 70 caracteres.

Antes de mexer em qualquer coisa, fui buscar o HTML que o site realmente serve e parsear os dados estruturados na mão. Esse passo é o que mudou tudo. Boa parte do que a auditoria acusava simplesmente estava lá.

## O array que escondia três apontamentos

O `Organization` estava no site desde a migração, com nome, logo, descrição, área de atuação, canais de contato. Estava sendo servido em toda página, vindo do layout. O `WebPage` também estava, em trinta e duas páginas.

O motivo pelo qual a auditoria não enxergava nada disso é bem específico. O componente que injetava os dados estruturados aceitava um nó ou uma lista de nós, e quando recebia uma lista, colocava todos dentro de um único `<script>`, como um array JSON:

```html
<script type="application/ld+json">
[{"@type":"Organization", ...},{"@type":"WebSite", ...}]
</script>
```

Isso é JSON-LD válido. O Google lê sem problema. Só que muita ferramenta de auditoria faz o caminho mais curto: pega o conteúdo do script, dá um `JSON.parse` e testa `data["@type"]`. Contra um array, esse teste devolve `undefined`. Então o array escondia o `Organization`, o `WebSite` e o `WebPage` de uma vez, e três apontamentos da lista tinham a mesma origem.

Dos três, dois eram falso positivo puro. O nome e o logo da organização estavam ali, corretos, desde sempre. O terceiro era mais chato, porque era falso positivo nas páginas internas e problema real na home, e isso só ficou visível depois que os scripts foram separados.

A correção é de dez linhas: um `<script>` por nó, sempre um objeto no topo.

```html
<script type="application/ld+json">{"@type":"Organization", ...}</script>
<script type="application/ld+json">{"@type":"WebSite", ...}</script>
```

Vale dizer que isso não era um erro de implementação. Era uma escolha razoável que colidiu com o jeito que as ferramentas leem. E é um tipo de colisão que dá para prever: quando o consumidor do seu HTML é um script simples, e não um navegador, vale escrever da forma mais fácil de parsear, mesmo que as duas sejam válidas pela especificação.

## Os que eram problema mesmo

O título da home tinha 73 caracteres e o teto que buscadores e auditorias aplicam é 70. Detalhe pequeno, correção rápida, mas real. Ficou em 60, com as palavras que importam na frente e a marca no fim, seguindo o mesmo padrão que todas as outras páginas do site já herdavam do layout.

Os outros dois erros reais eram mais curiosos, porque eram exclusivos da home. Trinta e duas páginas do site declaravam `WebPage`. Quinze declaravam `FAQPage`. A home não declarava nenhum dos dois. Ela tinha `Organization` e `WebSite`, que vêm do layout, e nada de nível de página.

Faz sentido quando você olha como aquilo cresceu. Existe um componente que monta `WebPage` e `BreadcrumbList` juntos, e toda página nova passou a usar ele. A home nunca usou, porque o breadcrumb dela seria um item único apontando para si mesmo, o que não faz sentido nenhum. Só que aí ela ficou sem o `WebPage` também, e ninguém notou, porque a página mais importante do site é justamente a que menos parece uma "página de conteúdo" quando você está pensando em breadcrumb.

Para o FAQPage eu escrevi seis perguntas de verdade sobre a empresa, tiradas do conteúdo que já existia nas páginas de produto, em português, inglês e espanhol. E aqui teve um cuidado que veio de um erro anterior no mesmo projeto.

## A lição que já tinha sido aprendida

Em algum momento o painel de resumo de IA do blog só era montado depois do clique. O resumo era gerado, salvo no CMS, ficava ótimo, e era invisível para qualquer crawler, porque nada daquilo estava no HTML servido. Foi um bug caro em atenção.

Então o FAQ da home foi feito com `<details>` e `<summary>`. As respostas estão sempre no HTML, o `<details>` só controla a visibilidade, e não vai nada de JavaScript para o navegador por causa disso. É a solução mais simples e é a que resiste ao tipo de erro que já aconteceu ali.

Documentei isso junto com a regra do um-script-por-nó, porque as duas são o tipo de invariante que alguém desfaz sem querer seis meses depois.

## Onde a métrica e a resposta certa não batem

O erro das imagens é o mais interessante dos seis, porque ele é parcialmente verdadeiro e a correção óbvia é errada.

O site tem 121 imagens no código. Nenhuma sem o atributo `alt`, o que já diz algo sobre o cuidado que existia. Mas 81 delas com `alt=""`, e 68 dessas marcadas explicitamente com `aria-hidden="true"`. A auditoria conta `alt=""` como falha e pede 70% com texto alternativo.

O ponto é que uma boa parte daqueles `alt=""` está correta. São fundos de seção, um pixel de rastreamento, e ícones que ficam ao lado de um `<h3>` que já diz exatamente a mesma coisa. Se eu preencher texto alternativo nesses ícones, o leitor de tela passa a anunciar o mesmo rótulo duas vezes e o ganho para o crawler é zero. Piora a acessibilidade para melhorar um número.

Tem um detalhe que distorce a conta também: as listas de features renderizam o ícone na versão desktop e na mobile, e o CSS esconde uma. Do ponto de vista de qualquer auditoria, são duas imagens decorativas em vez de uma, e isso dobra o denominador sem que exista problema algum.

O que era problema de verdade ali eram as imagens que carregam informação e estavam escondidas. Thumbnails de post e do Hub, que agora levam o título do conteúdo, e o screenshot de produto da home, que estava com `aria-hidden` como se fosse enfeite. A listagem do blog saiu de zero para nove thumbnails descritos.

E sobraram 28 logos de cliente no carrossel da home. Esses precisam de nome, e nome de cliente não se adivinha. Reestruturei o array para que preencher um nome gere o texto alternativo automaticamente, deixei os vazios como decorativos, e essa parte fica esperando alguém que saiba qual logo é de quem. Anunciar o cliente errado é pior que não anunciar.

## O bug que quase passou

Essa é a parte que eu mais quero registrar.

O componente dos dados estruturados escapava o caractere `<` antes de injetar o JSON, para garantir que nada no conteúdo conseguisse fechar o `<script>` e sair dele. Uma linha:

```js
JSON.stringify(node).replace(/</g, "\\u003c")
```

Na reescrita do componente, uma barra invertida foi perdida no caminho. Ficou assim:

```js
JSON.stringify(node).replace(/</g, "<")
```

Em JavaScript, `"<"` é o próprio caractere `<`. Ou seja, aquilo virou "troque `<` por `<`", que não faz nada. A proteção tinha desaparecido, e não era detalhe teórico: títulos de post, resumos e o texto do resumo de IA vêm do WordPress e entram nesse JSON. Um título com `</script>` no meio injetaria HTML arbitrário na página.

O typecheck passou. O lint passou. O build gerou as 110 páginas. Os dados estruturados continuavam válidos e a auditoria continuaria dando tudo certo, porque o conteúdo atual não tem `<` nenhum para escapar. Nenhuma das verificações automáticas tinha como pegar isso.

O que pegou foi uma pergunta: "alguma funcionalidade ou estilo foi alterado?". Foi ela que me fez abrir o diff linha por linha em vez de confiar no resumo do que havia sido feito. O bug estava na terceira linha que eu olhei.

## Conclusão

O placar final foi cinco dos seis apontamentos resolvidos por inteiro e um resolvido pela metade, esperando os nomes dos clientes. Só que dois daqueles cinco nunca foram problema de verdade, e um terceiro era problema em uma página só. A auditoria também sugeria instalar uma biblioteca que gera dados estruturados automaticamente, e essa foi a única recomendação que eu descartei por inteiro, porque ela duplicaria uma camada que já existe e é mais específica do que qualquer coisa genérica produziria.

Auditoria é heurística, não verdade. Ela é útil porque olha o que você não está olhando, e ela erra porque só consegue medir o que dá para medir com um script. Duas coisas saem disso: vale entender o motivo de cada apontamento antes de corrigir, porque o motivo pode ser um só para vários deles, e vale saber quais métricas não perseguir, porque algumas te levam a piorar o produto em troca de um número melhor.

E tem a outra parte, que é sobre trabalhar com IA nisso. Eu já tinha escrito que a IA ajuda, sugere, acelera, mas não entende o contexto inteiro, e que alguém ainda precisa conectar as peças. Esse projeto me deu o exemplo mais concreto disso que eu poderia pedir. O trabalho todo foi feito rápido, com boa qualidade, com verificação real contra o HTML servido em vez de confiar no build. E ainda assim entrou uma regressão de segurança que só apareceu porque uma pessoa perguntou o que havia mudado.

Executar ficou barato. Revisar, decidir o que ignorar e saber o que perguntar continua sendo o trabalho.
