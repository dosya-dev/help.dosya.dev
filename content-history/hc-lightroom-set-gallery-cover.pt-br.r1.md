---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "pt-br",
  "revision": 1,
  "title": "Defina a capa de uma galeria do Lightroom",
  "summary": "Selecione uma foto já publicada, execute Set as gallery cover, confirme a mensagem de sucesso e confira se a galeria pública abre com essa capa.",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/api/src/pages/api/galleries/[id].ts e apps/api/src/lib/galleries/store.ts. O comportamento em produção de “Defina a capa de uma galeria do Lightroom” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "definir capa de galeria do Lightroom",
    "ciclo de vida de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
O comando de capa aceita a foto ativa do Lightroom só se ela já for um item publicado na coleção do dosya selecionada. Não pode usar uma foto ainda não publicada nem uma publicada em outra galeria.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para selecionar uma coleção e foto publicadas, escolher Set as gallery cover e diferenciar sucesso do erro de foto não publicada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para selecionar uma coleção e foto publicadas, escolher Set as gallery cover e diferenciar sucesso do erro de foto não publicada. <a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No módulo **Library**, selecione a coleção publicada do dosya pretendida no painel **Publish Services**.
2. Publique a coleção ao menos uma vez. Sem um ID remoto da galeria, a extensão mostra **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**
3. Defina uma foto já publicada como foto ativa. Só destacar uma imagem local ainda não publicada não basta.
4. Escolha **Library → Plug-in Extras → Set as gallery cover**.
5. Aguarde **Gallery cover updated**. **This photo is not published in this gallery yet. Publish first.** significa que o registro de foto publicada não foi encontrado nessa coleção.
6. Abra o link da galeria num navegador sem login e confira se a imagem pretendida é usada como capa sem mudar a ordem dos itens.

A API aceita `cover_file_id` só se o arquivo estiver registrado na mesma galeria. Trocar a capa atualiza os metadados da galeria, sem copiar, gerar novamente, criar uma versão ou excluir a foto.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Defina a capa de uma galeria do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Defina a capa de uma galeria do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A mensagem de sucesso aparece, e a galeria pública usa a foto publicada selecionada como capa. O arquivo continua na mesma pasta no dosya, sem criar outro item na galeria.

Um aviso de conexão significa que a extensão não tem uma credencial de conta utilizável. A recusa da API também pode indicar que a galeria está fora do espaço de trabalho da chave, pertence a outro membro e você não tem a permissão `view_all_shares`, ou não contém mais a foto.

## Guias relacionados

- [Publique uma galeria](/integrations/lightroom-publish-gallery)
- [Edite opções da galeria](/integrations/lightroom-edit-gallery-options)
