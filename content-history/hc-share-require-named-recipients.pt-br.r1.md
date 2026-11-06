---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe conteúdo sensível apenas com destinatários específicos",
  "summary": "Crie um compartilhamento privado de arquivos para emails específicos, exija um código de uso único e confirme que só encaminhar a URL não concede acesso.",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente no código em 2026-10-14 com apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx e apps/api/src/lib/share/recipients.ts. Em produção, nenhum compartilhamento privado foi enviado.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "compartilhamento privado com destinatários específicos",
    "link restrito de arquivo",
    "verificação de email do destinatário",
    "compartilhamento seguro de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
Um link restrito do dosya exige a URL e acesso à caixa de entrada de um email da lista. Use quando encaminhar o endereço não deve dar acesso a outra pessoa. O destinatário não precisa de uma conta do dosya, mas precisa confirmar o código recebido por email antes de receber qualquer byte do arquivo.

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="Configuração de compartilhamento privado: emails de destinatários, controle Only these people e etapa de código por email." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vincule uma URL de compartilhamento à lista de emails convidados e exija que cada pessoa comprove acesso à caixa de entrada ao abrir. <a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras de destinatários

O remetente conectado precisa da permissão **Criar links de compartilhamento** no escopo do item no espaço de trabalho. Um link aceita até 50 emails distintos. O dosya remove espaços nas extremidades, converte em minúsculas, elimina duplicados e recusa emails inválidos. Usuários externos não podem enviar a caixas de email `dosya.dev` gerenciadas pelo dosya. Isso retorna **You can't send to dosya.dev email addresses**. Quem faz parte da equipe e usa esse domínio na própria conta verificada fica isento para entregas internas.

A opção restrita existe no envio por email. No app web, use **Por e-mail** e a caixa de seleção **Só essas pessoas podem abrir.** No celular, use **Enviar por e-mail** e **Só estas pessoas podem abrir**. Um link criado na aba de link comum é público e não tem lista de convidados.

## Etapas

1. Em **Arquivos**, abra **Compartilhar** para um arquivo ou pasta. No app web, selecionar vários arquivos também permite criar um conjunto restrito.
2. Escolha **Por e-mail** no app web ou **Enviar por e-mail** no celular.
3. Adicione cada email desejado em **Destinatários** ou **A**. O app web aceita colar emails separados por vírgulas e pressionar Enter. O celular aceita vírgulas, ponto e vírgula ou espaços.
4. Ative **Só essas pessoas podem abrir.** Confira se a explicação diz que os destinatários confirmam o acesso com um código de uso único e que encaminhar o link não dá acesso.
5. Escolha a validade, a senha e as regras de download necessárias. Se adicionar senha, os destinatários precisam passar pela verificação de email e pela senha.
6. Selecione **Enviar** no app web ou **Send to N people** no celular.
7. Peça a um destinatário de teste da lista para abrir o email, informar o mesmo endereço e digitar o código atual de seis dígitos.
8. Em outra janela privada, tente um email fora da lista. A resposta ao pedido de código é genérica e nunca revela se o email está na lista. Não deve expor o arquivo.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Visão geral dos links com ícone de pessoas em um link restrito e contagem de destinatários convidados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Em Shared, o ícone de pessoas e a contagem distinguem o link com destinatários nomeados da URL comum acessível a quem a tiver. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entenda o resultado

Todos da lista recebem o mesmo endereço, mas cada um faz sua própria verificação. O erro **A private link needs at least one recipient email** impede criar um link restrito sem ninguém apto a abri-lo. Mais de 50 emails geram **A share link can have at most 50 recipients**. O app web informa entrega parcial com **Sent to X of N. Could not reach: ...**. Destinatários que receberam email mantêm acesso. Emails com falha na entrega continuam na lista de convidados do link.

Um convidado com uma conta verificada do dosya também pode ver o registro em **Compartilhado → Comigo**. A lista só fica disponível após verificar o email da conta e não substitui a etapa de código da página de compartilhamento.

## Resultado esperado

Destinatários da lista passam pela verificação do código de email e abrem o item protegido. Quem só recebeu a URL encaminhada não passa por essa etapa com um email fora da lista de convidados.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Adicione uma senha](/sharing/password-link)
