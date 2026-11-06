---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um link de compartilhamento do dosya pela primeira vez",
  "summary": "Abra a URL completa de compartilhamento do dosya.dev, diferencie as etapas de verificação do destinatário e de senha dos erros definitivos e confirme o item revelado antes de agir.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "destinatário abrir link de compartilhamento",
    "acesso de destinatário a link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
Um compartilhamento público do dosya usa `/s/<token>` e não exige conta. Trate a URL completa como sensível e siga a etapa de acesso ou o estado definitivo que a página mostrar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: validar a URL completa do dosya, concluir verificações de email e senha na ordem e conferir o item revelado antes de usar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra a URL exata acessível a quem a tiver, sem conta. Conclua só as etapas de acesso apresentadas e confira o compartilhamento revelado antes de visualizar ou baixar. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Confira se o endereço usa a rota esperada `dosya.dev/s/` e inclui o token longo completo. Links quebrados entre linhas de email costumam gerar **Invalid share link** ou **Link unavailable**.
2. Abra a URL em um navegador atual. Não precisa de conta do dosya. A página fica fora da indexação de buscas de propósito.
3. Se disser **This file was shared privately**, digite o email convidado e verifique o código. Se o link for restrito e protegido por senha, a verificação de email vem primeiro.
4. Se pedir **Password**, obtenha a senha pelo canal separado combinado com o remetente e escolha **Unlock**. O modo de bloqueio completo esconde nome, tamanho, contagens e remetente até você concluir essa etapa.
5. Se vir **Link expired**, **Link revoked**, **File deleted** ou **Region restricted**, pare de tentar e envie o título exato ao proprietário. Só ele pode fornecer outro link utilizável ou conteúdo.
6. Após obter acesso, confira o nome na barra superior, tamanho, tipo, validade e linha do remetente antes de visualizar ou baixar. Use **Copy link** só se o remetente permitir encaminhar.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Página do destinatário pedindo senha ou verificação antes de mostrar os detalhes do compartilhamento protegido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Use a etapa de acesso mostrada para o link atual. Se houver restrição e senha, a verificação do acesso restrito vem antes da senha. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O navegador revela o compartilhamento desejado com os controles atuais ou mostra um estado definitivo específico que indica ao remetente o que mudar.

**A mensagem genérica **Something went wrong** com **Could not load the shared file.** Try refreshing the page.** indica falha de rede ou do serviço.
**Qualquer pessoa com a URL pode abrir um link público acessível a quem o tiver.**

## Guias relacionados

- [Abra um link indisponível](/sharing/unavailable-link)
- [Use a verificação de destinatário](/sharing/share-recipient-verification)
