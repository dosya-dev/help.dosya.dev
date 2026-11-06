---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "pt-br",
  "revision": 1,
  "title": "Arquive arquivos auxiliares XMP do Lightroom com os originais",
  "summary": "Arquive os bytes originais das fotos com os arquivos auxiliares XMP atuais. Entenda as regras exatas para ignorar arquivos e confira toda a árvore de pastas do Lightroom espelhada no dosya.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua. O comportamento em produção de “Arquivar arquivos auxiliares XMP do Lightroom com os originais” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom arquivar arquivos auxiliares XMP",
    "Lightroom exportação e arquivamento",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
O serviço de exportação **dosya Archive (originals)** pula a renderização e lê o caminho de origem de cada foto principal. Com a opção **Include XMP sidecar files** ativa, também envia o arquivo `.xmp` ao lado dela, se ele existir. Cópias virtuais são ignoradas porque compartilham um original principal.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro etapas para arquivar arquivos auxiliares XMP do Lightroom com originais: escolha dosya Archive originals e confira o espaço de trabalho desejado. Defina Folder in dosya e mantenha Include XMP sidecar files marcado. Escolha as regras para ignorar arquivos, exigindo conteúdo idêntico nos XMP existentes. Confira cada original e XMP atual na pasta espelhada do dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Choose dosya Archive originals, confirm the intended workspace.” e termina com “Verify each original and current XMP in the mirrored Dosya folder.” <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Em Export no Lightroom Classic, escolha **dosya Archive (originals)** e confirme que a conexão aponta para o espaço de trabalho desejado.
2. Defina **Folder in dosya**, cujo padrão é **Lightroom Originals**, e mantenha **Include XMP sidecar files** marcado.
3. Escolha a configuração para ignorar arquivos existentes. Para originais, são comparados o nome e o tamanho. Arquivos auxiliares XMP exigem um hash de conteúdo idêntico.
4. Ao atualizar um `.xmp` existente, compare-o primeiro e renomeie ou remova o arquivo auxiliar XMP antigo no dosya. O arquivamento mantém o nome original e não pode substituí-lo.
5. Leia o resumo final **dosya archive**: contagens de arquivos arquivados, já presentes, com falha, cópias virtuais e fotos sem tentativa, além de erros agrupados.
6. Abra a pasta espelhada do dosya e confira cada original aplicável e seu `.xmp` atual, inclusive os arquivos auxiliares atualizados cujo nome antigo você liberou antes.

Arquivos locais nunca são movidos nem excluídos. Sem um arquivo auxiliar XMP, não há segundo envio. Os nomes originais são mantidos. Um arquivo auxiliar alterado cujo nome já está em uso não é ignorado como idêntico: o envio falha com uma mensagem de que nenhuma cópia renomeada foi criada. Após três falhas de rede consecutivas, as fotos restantes são informadas como sem tentativa e podem ser exportadas de novo.

## Resultado esperado

Cada foto principal não virtual enviada com sucesso tem seu original idêntico byte a byte no caminho espelhado. Cada arquivo auxiliar XMP ausente, idêntico ou com nome liberado é contabilizado. O resumo termina com **Your local files were not changed.**

## Guias relacionados

- [Configure a publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Retome um envio interrompido](/uploading/progress-and-states)
