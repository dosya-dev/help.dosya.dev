---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "pt-br",
  "revision": 1,
  "title": "Controle downloads em resolução completa de uma galeria do Lightroom",
  "summary": "Alterne uma galeria do Lightroom entre downloads completos e só visualização, confira o tratamento dos metadados e teste toda a experiência do destinatário.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts e apps/api/src/lib/share/visibility.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "downloads de galeria do Lightroom",
    "opções de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
O menu **Downloads** controla o modo de bloqueio do link de compartilhamento da galeria. **Clients can download full size** usa `none`. **View only, no downloads** usa `view_only`, que permite a prévia pública e bloqueia ações de download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para controlar downloads em resolução completa de uma galeria do Lightroom: abra Edit Gallery da coleção desejada e anote o link dos clientes. Escolha a remoção de metadados só para downloads compatíveis. Teste a galeria no modo privado e diferencie prévia de download. Leia erros de atualização das configurações e tente de novo só após corrigir a causa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Edit Gallery da coleção desejada e anote o link dos clientes.” e termina com “Leia erros de atualização das configurações e tente de novo só após corrigir a causa.” <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Clique com o botão direito na coleção publicada pretendida, escolha **Edit Gallery** e confira o título da galeria e o link dos clientes existente.
2. Em **Downloads**, escolha **Clients can download full size** se os destinatários puderem salvar originais, ou **View only, no downloads** para entrega apenas de prévias.
3. Se os downloads continuarem ativos, decida se quer selecionar **Remove photo metadata from downloads**. Essa opção altera a saída para download quando o servidor pode reescrever o formato com segurança.
4. Salve as configurações. Galerias existentes são atualizadas imediatamente. Para uma coleção ainda não publicada, a escolha é aplicada na primeira publicação.
5. Abra o link em um navegador no modo privado e teste os controles visíveis do destinatário. Só visualização deve preservar as prévias, sem permitir o download dos arquivos.
6. Se o comportamento não mudou, confira se o Lightroom mostra `Gallery settings were not updated: <error>`, resolva a recusa do espaço de trabalho ou da conexão e salve de novo.

**O que significa tamanho completo.** O download é o arquivo inteiro salvo para a galeria. Com os padrões do serviço de publicação, é um JPEG gerado com qualidade 85 e lado maior de até 2.560 pixels, não o original da câmera.

**Sem bloqueio completo.** Este menu do Lightroom, com duas opções, não define `full_lock`. A senha da galeria é configurada à parte em **Set password...**. A comparação comum do modo de download não reduz a proteção de links com bloqueio completo existentes.

**Escopo dos metadados.** A remoção de metadados se aplica aos downloads, não ao catálogo do Lightroom nem ao registro já gerado na nuvem. Formatos que o serviço não pode reescrever com segurança podem ser recusados, em vez de entregues com uma falsa impressão de privacidade.

## Resultado esperado

A galeria ativa continua mostrando prévias das fotos e oferece downloads completos ou impõe só visualização, com a regra de metadados escolhida aplicada aos downloads compatíveis.

## Guias relacionados

- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
- [Proteja um compartilhamento com senha](/sharing/password-link)
