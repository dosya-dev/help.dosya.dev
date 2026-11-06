---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retome um envio de arquivamento interrompido no Lightroom",
  "summary": "Retome o arquivamento de originais do Lightroom na janela de sessão de 23 horas, ignore partes concluídas com segurança e confira o tamanho armazenado e as contagens do resumo.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua e apps/lightroom/tests/upload_test.lua. O comportamento em produção de “Retomar um envio de arquivamento interrompido no Lightroom” não foi testado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23: apps/lightroom/dosya.lrdevplugin/Info.lua nomeia o serviço de exportação dosya Archive (originals), e apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua nomeia o campo raiz Folder in dosya. Corrigidos apenas esses controles citados. O comportamento das sessões não mudou. Nenhum envio em produção foi realizado.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom retomar envio de arquivamento",
    "Lightroom exportação e arquivamento",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
A exportação **dosya Archive (originals)** lê os originais diretamente, sem renderizá-los. Originais acima do limite de envio em uma requisição usam uma sessão em várias partes identificada pelo caminho de origem, pelo tamanho em bytes e pela data de modificação. Outra exportação idêntica pode continuar enviando as partes ausentes.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: preserve o arquivo de origem do envio interrompido, reinicie em até 23 horas, leia o resumo do arquivamento e confira nome e tamanho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: preserve o arquivo de origem do envio interrompido, reinicie em até 23 horas, leia o resumo do arquivamento e confira nome e tamanho. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Mantenha o original do envio interrompido no mesmo caminho, com o mesmo tamanho e a mesma data de modificação. Alterar qualquer um desses valores inicia intencionalmente outra identidade de envio.
2. Reabra **Export** no Lightroom Classic, escolha **dosya Archive (originals)** e mantenha o mesmo **Folder in dosya** e a opção de arquivos auxiliares XMP.
3. Inicie a exportação de novo antes de a sessão salva completar 23 horas de inatividade. A extensão consulta o status da sessão no dosya e ignora partes já aceitas.
4. Mantenha o Lightroom aberto até o envio de cada original terminar com sucesso ou uma falha identificada. A falta de bytes locais gera **Could not read the local file (…)**, não um envio vazio.
5. Leia o resumo **dosya archive**: **Archived _ files, skipped _ already in dosya, failed _.** Ele informa separadamente cópias virtuais e fotos sem tentativa.
6. No dosya, confirme o nome exato do original e o tamanho armazenado em bytes. Na conclusão, o resultado é rejeitado com **Size check failed** se os tamanhos no servidor e no disco forem diferentes.

Arquivos de até 50 MiB normalmente usam envio em uma requisição. Uma sessão do Lightroom com corpos em memória pode reduzir esse limite para 8 MiB. Arquivos maiores usam várias partes. Um original existente com o mesmo nome e tamanho é ignorado. Um arquivo auxiliar XMP só é ignorado se seu SHA-256 armazenado também coincidir, pois edições podem manter seu tamanho.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Retomar um envio de arquivamento interrompido no Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Retomar um envio de arquivamento interrompido no Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um envio interrompido em várias partes é retomado sem reenviar as partes aceitas quando a sessão é compatível. Ao concluir, a sessão salva é limpa. Originais concluídos sem alterações são ignorados, arquivos de origem locais ficam intactos e o resumo contabiliza cada foto selecionada.

Se a sessão estiver vencida, com falha, ausente ou incompatível, outro envio será iniciado. Reexecutar não contorna falhas de cota ou autenticação, nem outras falhas que interrompem o lote. Resolva a causa informada antes de exportar novamente.

## Guias relacionados

- [Configure a publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Retome um envio interrompido](/uploading/progress-and-states)
