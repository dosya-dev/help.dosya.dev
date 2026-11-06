---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "pt-br",
  "revision": 1,
  "title": "Edite as opções de uma galeria de clientes do Lightroom",
  "summary": "Mude título, favoritos, downloads, validade, metadados ou senha de uma galeria do Lightroom existente e confira o link ativo logo após salvar.",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/api/src/lib/share/update.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "editar opções de galeria do Lightroom",
    "opções de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery** pode atualizar uma galeria publicada sem republicar as fotos. Salvar uma coleção existente aciona a atualização da galeria imediatamente. As configurações de uma coleção ainda não publicada são aplicadas na primeira publicação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para editar opções de uma galeria de clientes do Lightroom: abra Edit Gallery da coleção desejada e confira o link ativo. Escolha download completo ou só visualização e decida a remoção de metadados. Defina ou remova a senha, com ao menos oito caracteres após remover espaços nas pontas. Salve, teste o link dos clientes e leia erros de atualização das configurações." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Edit Gallery da coleção desejada e confira seu link ativo.” e termina com “Salve, teste o link dos clientes e leia erros de atualização das configurações.” <a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em Publish Services, clique com o botão direito na coleção do dosya desejada e escolha **Edit Gallery**. Confirme que a coleção já tem o link dos clientes que você pretende alterar.
2. Edite **Gallery title** ou alterne **Let clients pick favourites**. Um título em branco segue o nome da coleção no Lightroom. Ativar os favoritos disponibiliza o fluxo de seleção dos clientes.
3. Escolha **Clients can download full size** ou **View only, no downloads** e decida se quer ativar **Remove photo metadata from downloads**.
4. Preencha **Link expires after** com um inteiro de 0 a 365. Com o valor 0, você solicita que não haja prazo de validade. Um limite de validade do espaço de trabalho ou do plano pode reduzir esse prazo.
5. Use **Set password...** para definir uma senha de ao menos oito caracteres após remover espaços nas pontas, ou **Remove password**. Confirme os dois campos de senha antes de salvar.
6. Salve e abra o link dos clientes no modo privado. Se o Lightroom informar `Gallery settings were not updated: ...`, a publicação de fotos pode continuar, mas nem todas essas mudanças chegaram ao dosya.

**Continuidade do link.** Alterações comuns de opções atualizam o registro de compartilhamento existente, sem gerar outra URL. Se o registro foi revogado ou expirou, a próxima publicação pode vincular a galeria a um novo link, informando a URL criada.

**As regras do espaço de trabalho prevalecem.** O espaço de trabalho pode exigir senhas ou limitar a validade. O Lightroom avisa quando o dosya aplica uma data de validade anterior. A recusa de uma configuração é um aviso, não motivo para presumir que a política de acesso anterior mudou.

## Resultado esperado

A galeria ativa mantém a URL numa atualização comum e aplica o título salvo e as opções de seleção, download, metadados, validade e senha permitidas pela política do espaço de trabalho.

## Guias relacionados

- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
- [Proteja um compartilhamento com senha](/sharing/password-link)
