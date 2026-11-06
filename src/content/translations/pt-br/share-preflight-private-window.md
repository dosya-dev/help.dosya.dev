---
{
  "articleId": "hc-share-preflight-private-window",
  "locale": "pt-br",
  "revision": 1,
  "title": "Teste o link de compartilhamento em uma janela privada",
  "summary": "Teste sem cookies de conta ou de acesso, conclua verificações na ordem do servidor e confira validade, identidade, prévia e download antes de enviar.",
  "category": "sharing",
  "articleSlug": "share-preflight-private-window",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/auth.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "verificação prévia compartilhamento janela privada",
    "ciclo de entrega de link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a6670e1b0790910d6f04a2268eec1556ee88907aaa5c2a62bf7fb8d681c178d"
}
---
Uma janela privada reproduz a sessão de um novo destinatário, sem seu login no dosya nem cookies anteriores do compartilhamento. Teste a URL final exata após definir todos os controles de acesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: copiar a URL ativa, verificar email antes da senha, conferir View only ou ações de download e repetir numa sessão limpa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Teste o caminho exato do destinatário num navegador limpo, incluindo ordem das verificações e política de download, antes de enviar a URL existente. <a class="workflow-map-full" href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-preflight-private-window-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Copie o link exato do resultado da criação ou da página **Compartilhado**. Confirme que está ativo. Um token revogado nunca pode ser reutilizado.
2. Abra uma janela privada ou anônima e cole a URL `/s/<token>` inteira. Não entre na conta: o acesso público não exige conta do dosya.
3. Conclua as etapas na ordem do servidor. Links restritos pedem primeiro o email convidado e o código de seis dígitos. Links com senha mostram então **Unlock**. A etapa de senha do bloqueio completo oculta metadados dos arquivos.
4. Confira a barra superior após acessar: nome do arquivo ou título do conjunto ou da pasta, tamanho quando disponível, tipo, indicador de validade e contador de visualizações devem corresponder ao compartilhamento desejado.
5. Abra itens representativos e navegue pelas pastas ou pela grade do conjunto. Links de só visualização mostram **View only**, sem ação de download. Itens que permitem baixar mostram **Download · size** ou **Download all · size**.
6. Feche a janela privada, abra outra sessão limpa e repita a etapa de acesso essencial. Depois envie a mesma URL testada e comunique qualquer senha por um canal separado.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmação da criação do compartilhamento com o link final copiado para testar em janela privada." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Teste a URL exata mostrada após a criação. Um novo link duplicado tem controles e análises independentes. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A URL final exata funciona num navegador limpo, mostra só o conteúdo desejado e aplica as configurações de destinatário, senha, validade e download.

**Os cookies de acesso do destinatário e de desbloqueio por senha duram 30 minutos. Uma sessão privada nova evita reutilizá-los.**
**Tudo que fica visível na tela pode ser capturado mesmo com downloads desativados.**

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Audite a entrega](/sharing/audit-delivery)
