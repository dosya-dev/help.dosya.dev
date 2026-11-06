---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "pt-br",
  "revision": 1,
  "title": "Republique edições do Lightroom sem duplicar itens na galeria",
  "summary": "Republique uma foto alterada no Lightroom como nova versão do arquivo existente no dosya, preserve a posição na galeria e confirme que não aparece um item duplicado.",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua e apps/lightroom/tests/publish_test.lua. A republicação foi verificada nos testes do repositório. Não houve publicação em produção.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "republicar edições do Lightroom",
    "publicar galerias do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Republicar no Lightroom envia a edição gerada para o `file_id` existente no dosya. O dosya registra outra versão desse arquivo, mantém o nome no servidor e deixa o item da galeria no lugar, sem inserir uma duplicata.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para abrir a coleção, publicar a foto alterada, conferir o único item da galeria e ler o resumo da publicação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para abrir a coleção, publicar a foto alterada, conferir o único item da galeria e ler o resumo da publicação. <a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No Lightroom Classic, abra a coleção publicada e confira se a foto editada aparece em **Modified Photos to Re-Publish**.
2. Confira se a coleção ainda tem o ID remoto da galeria e se a foto ainda aponta para o arquivo remoto publicado. Se ele estiver ausente ou movido, é usada a recuperação com um novo envio.
3. Selecione a foto alterada e escolha **Publish**. Deixe o Lightroom aberto enquanto **Publishing … photos to dosya** informa o trabalho de geração de imagens e de envios em andamento.
4. Aguarde a foto sair de **Modified Photos to Re-Publish**. Três fotos seguidas que esgotam as tentativas de rede interrompem o processamento das posteriores e geram um aviso de que as demais não foram tentadas.
5. Abra a galeria e confira se a foto ocupa a posição anterior uma única vez. No dosya, confira **Versões** para o mesmo ID de arquivo e verifique se os dados mais recentes contêm a edição.
6. Leia os resumos **dosya**, se houver. Fotos com falha ou sem tentativa continuam em **Modified Photos to Re-Publish** ou **New Photos to Publish** e podem ser tentadas de novo com outro Publish.

Republicar não é substituir sem histórico. O arquivo existente recebe uma nova versão e mantém o nome salvo mesmo que um modelo de nomes da exportação proponha outro. Se o arquivo original no dosya foi excluído ou movido para fora da pasta da galeria, a extensão envia um arquivo novo para a galeria e substitui a referência obsoleta do item.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Republique edições do Lightroom sem duplicar itens na galeria”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Republique edições do Lightroom sem duplicar itens na galeria”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Um item da galeria representa a foto do Lightroom. Seu arquivo no dosya mantém o ID se ainda estiver disponível, e a versão atual contém a nova imagem gerada. Versões anteriores retidas continuam sujeitas à política de histórico do espaço de trabalho e consomem armazenamento.

Se aparecer **A file with this name already exists in this folder**, confira se outro arquivo visível ou oculto ocupa o nome. A extensão evita transformar uma foto nova em versão de um arquivo sem relação e pode usar um nome com sufixo só num envio realmente novo.

## Guias relacionados

- [Conecte um catálogo do Lightroom](/integrations/lightroom-connect-catalog)
- [Crie um link de compartilhamento](/sharing/create-link)
