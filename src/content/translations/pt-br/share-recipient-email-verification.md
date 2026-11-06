---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conclua a verificação de destinatário identificado",
  "summary": "Use o email convidado, solicite um código de seis dígitos e digite-o em até 15 minutos, com até cinco tentativas. Recupere o acesso sem expor quem está na lista.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "destinatário verificar email de compartilhamento",
    "acesso de destinatário a link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Compartilhamentos privados exigem comprovar acesso à caixa de entrada convidada. O dosya sempre dá a mesma resposta à solicitação de código. A página nunca revela se o email está na lista de destinatários.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: digitar o email convidado, ler a resposta genérica, verificar em até 15 minutos e cinco tentativas e receber acesso por 30 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a caixa de entrada convidada e o código de seis dígitos mais recente. Deixe Verify recarregar o compartilhamento restrito com o acesso temporário no navegador. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Em **This file was shared privately**, digite o email exato que recebeu o convite e escolha **Send code**.
2. Leia a confirmação incondicional: **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** Quem usa um email não convidado vê a mesma resposta na tela, mas não recebe a mensagem.
3. Abra a mensagem **Your dosya.dev access code** mais recente e confirme o remetente ou item esperado. Pedir outro código substitui qualquer código ainda pendente.
4. Digite os seis dígitos e escolha **Verify** em até 15 minutos. São permitidos cinco erros por código. Depois disso, a página exige um novo código.
5. Em **That code has expired. Request a new one.**, escolha **Use a different email**, digite o email e peça de novo. Em **That code is not correct**, limpe o campo e use só a mensagem mais recente.
6. Após o sucesso, deixe a página recarregar. O navegador recebe uma concessão de acesso ao destinatário por 30 minutos. O remetente vê que o email foi verificado, mas registros individuais de abertura e download continuam anônimos.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Página do destinatário com a etapa de acesso anterior ao compartilhamento protegido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Em links privados, a primeira etapa é **This file was shared privately**. Use a caixa de entrada convidada e o código atual de seis dígitos antes de qualquer pedido de senha. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Quem usa o email convidado acessa o conteúdo com uma concessão de 30 minutos no navegador. Nem a resposta da solicitação nem o registro de acessos expõem quem está na lista de destinatários.

**Pedidos de código têm limite de cinco por link e IP em 15 minutos. Verificações têm limite de dez requisições por link e IP nesse intervalo.**
**O código tem uma finalidade só. Nunca envie ao remetente nem ao suporte.**

## Guias relacionados

- [Abra um link indisponível](/sharing/unavailable-link)
- [Use a verificação de destinatário](/sharing/share-recipient-verification)
