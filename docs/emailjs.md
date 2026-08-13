# EmailJS: configuração do formulário de contato

O envio sai de [server/api/contato.post.ts](../server/api/contato.post.ts), que chama a API REST do EmailJS com a chave privada. O template pronto para colar está em [emailjs-template.html](emailjs-template.html).

## 1. Email Service

Painel do EmailJS > **Email Services** > **Add New Service** > Gmail, conectando a conta `pedrodruviaro@gmail.com`. Guarde o **Service ID**.

## 2. Email Template

**Email Templates** > **Create New Template**. No editor de conteúdo, troque para o modo de código e cole o conteúdo de [emailjs-template.html](emailjs-template.html).

Os campos ao lado ficam assim:

| Campo          | Valor                                  |
| -------------- | -------------------------------------- |
| Template Name  | `Contato pelo site`                    |
| Subject        | `Novo contato pelo site: {{nome}}`     |
| To Email       | `{{to_email}}`                         |
| From Name      | `{{nome}} via pedroruviaro.com.br`     |
| From Email     | deixe o padrão (o email do service)    |
| Reply To       | `{{reply_to}}`                         |
| Cc / Bcc       | vazios                                 |

`From Email` precisa continuar sendo o endereço da conta conectada: o Gmail recusa enviar em nome de terceiros. Quem faz a resposta cair no remetente certo é o `Reply To`.

Guarde o **Template ID**.

## 3. Chaves

**Account** (menu da esquerda) > aba **General** > seção **API Keys**:

- **Public Key**: aparece direto. É o mesmo valor que a documentação antiga do EmailJS chama de `User ID`.
- **Private Key**: vem mascarada, clique no olho para revelar.

Ainda na tela de **Account**, marque **Allow EmailJS API for non-browser applications**. Sem isso a chamada feita pelo servidor volta com 403 mesmo com a chave privada certa, porque o EmailJS bloqueia por padrão requisições que não vêm de um navegador.

## 4. Variáveis de ambiente

`cp .env.example .env` e preencha:

```
NUXT_EMAILJS_SERVICE_ID="service_xxxxxxx"
NUXT_EMAILJS_TEMPLATE_ID="template_xxxxxxx"
NUXT_EMAILJS_PUBLIC_KEY="xxxxxxxxxxxxxxxxxx"
NUXT_EMAILJS_PRIVATE_KEY="xxxxxxxxxxxxxxxxxx"
NUXT_EMAILJS_TO_EMAIL="pedrodruviaro@gmail.com"
```

As mesmas cinco variáveis precisam existir no painel da Netlify (Site configuration > Environment variables).

## Variáveis que o template recebe

| Variável       | Conteúdo                                          |
| -------------- | ------------------------------------------------- |
| `{{nome}}`     | Campo "Nome" do formulário                        |
| `{{email}}`    | Campo "Email"                                     |
| `{{assunto}}`  | Campo "Assunto" (textarea, pode ter quebras)      |
| `{{reply_to}}` | Igual ao `{{email}}`, usado no Reply To            |
| `{{to_email}}` | Destinatário, vem de `NUXT_EMAILJS_TO_EMAIL`      |

O `{{assunto}}` é renderizado dentro de uma `div` com `white-space: pre-wrap`, então as quebras de linha do textarea aparecem no email. Se editar essa parte do template, mantenha a variável colada nas tags: com `pre-wrap`, espaços e quebras em volta dela viram espaço visível na mensagem.

## Testando

Com o `.env` preenchido, `pnpm dev` e envie pelo CTA do rodapé. Falhas de configuração aparecem no terminal, com o prefixo `[contato]`, e o formulário mostra a mensagem de erro com o email direto como alternativa.
