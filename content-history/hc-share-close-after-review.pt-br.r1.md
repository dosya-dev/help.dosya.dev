---
{
  "articleId": "hc-share-close-after-review",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encerre um link de compartilhamento após concluir a revisão",
  "summary": "Preserve os registros de atividade necessários, revogue o link correto e confira se a URL mostra o estado de revogação permanente, sem excluir os registros.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "encerrar compartilhamento após revisão",
    "ciclo de entrega de link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
A revogação é permanente. Ela desativa imediatamente a URL selecionada, mas não exclui os registros de análise nem o arquivo, a pasta ou o conjunto de origem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: identificar o compartilhamento exato, preservar análises, confirmar a revogação irreversível e testar a URL antiga para ver Link revoked." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salve os registros necessários disponíveis ao proprietário antes de revogar o token exato. Depois confirme que a URL pública mostra o estado de encerramento permanente. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Compartilhado** → **Meus**, selecione o link exato e compare o nome e a URL exibidos. Você precisa de `view_all_shares` ou de `view_own_shares` e, neste caso, ser o criador. O acesso restrito a pastas continua valendo.
2. Confira as análises do link antes de encerrar. Registre a visualização escolhida de 7, 30 ou 90 dias e os eventos mais recentes necessários. Revogar não os apaga, mas preservar o contexto antes ajuda na revisão posterior.
3. Escolha **Revogar** na página de análises, leia **Revogar este link?** e confirme **Revogar link**. O diálogo informa que quem tem o link perde o acesso imediatamente e que a ação não pode ser desfeita.
4. Espere **Link revogado**. A página muda para **Revogado**, remove **Copiar link** e oferece **Criar outro link**. Revogar de novo retorna **Already revoked**.
5. Abra a URL antiga numa janela privada. Ela deve mostrar **Link revoked** e **The owner revoked this share link.** A API pública retorna HTTP 410.
6. Volte a **Compartilhado** e mantenha a linha revogada como registro de auditoria. Crie outro link só se o acesso precisar voltar. O token antigo nunca fica ativo de novo.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmação da criação do compartilhamento com a URL e os controles de entrega que identificam o link a encerrar depois." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Registre a URL exata na criação para que a ação **Revoke** posterior e o teste em janela privada atinjam o link desejado. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A URL antiga fica permanentemente inutilizável, as análises e a data e hora de revogação continuam visíveis, e o conteúdo de origem permanece no espaço de trabalho.

**A revogação vale só para aquele link. Outros links para o mesmo conteúdo continuam funcionando.**
**A ausência do item de destino pode impedir o proprietário de revogar, pois a rota exige o recurso associado.**

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Audite a entrega](/sharing/audit-delivery)
