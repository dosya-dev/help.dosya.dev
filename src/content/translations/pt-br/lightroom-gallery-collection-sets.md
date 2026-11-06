---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "pt-br",
  "revision": 1,
  "title": "Organize galerias do Lightroom com conjuntos de coleções",
  "summary": "Organize conjuntos de coleções do Lightroom numa hierarquia previsível de pastas no dosya, respeite o limite de quatro níveis e confira o caminho da galeria publicada.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "conjuntos de coleções de galerias do Lightroom",
    "publicar galerias do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
Conjuntos de coleções viram pastas superiores sob a raiz **Folder in dosya** do serviço de publicação. A coleção publicada final vira a pasta da galeria. O Lightroom permite que esta extensão aninhe conjuntos até a profundidade máxima de quatro níveis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para organizar galerias do Lightroom com conjuntos de coleções: confira Folder in dosya do serviço, com Lightroom como raiz padrão. Limite os conjuntos aninhados a quatro níveis, sem caminhos mais profundos. Publique a Gallery filha e deixe o dosya normalizar segmentos inseguros. Confira toda a hierarquia de pastas e anote sufixos de conflito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Confira Folder in dosya do serviço, com Lightroom como raiz padrão.” e termina com “Confira toda a hierarquia de pastas e anote sufixos de conflito.” <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Edite o serviço de publicação do dosya e confira **Folder in dosya**, cujo padrão é `Lightroom`. Esse é o início do caminho de cada coleção.
2. Crie um conjunto de coleções **Gallery folder** com um nome duradouro de projeto ou cliente. Adicione conjuntos aninhados só se cada nível ajudar destinatários ou operadores a localizar conteúdo.
3. Mantenha no máximo quatro níveis de conjuntos de coleções. O provedor declara `maxCollectionSetDepth = 4`, então uma hierarquia mais profunda não é compatível.
4. Crie uma **Gallery** filha e defina o nome da coleção e, se quiser, **Gallery title** para os clientes. O título não substitui segmentos do caminho da pasta.
5. Adicione fotos compatíveis e escolha **Publish**. O dosya normaliza os caracteres do caminho que são inseguros entre clientes antes de garantir a hierarquia de pastas.
6. Abra o dosya e confira `<root>/<set>/<nested set>/<collection>` e o link da galeria. Se outra galeria já ocupar a pasta, espere um sufixo identificador em vez de usar a galeria existente.

**Comportamento ao renomear.** Renomear uma coleção publicada pode atualizar o título da galeria se não houver título personalizado, mas não move a pasta existente no dosya. Planeje a hierarquia antes da primeira publicação se o caminho na nuvem importar.

**Proteção da identidade.** Uma referência de origem por catálogo, serviço e coleção impede que outro catálogo adote silenciosamente a galeria só porque a pasta e os nomes coincidem.

## Resultado esperado

A coleção filha é publicada num caminho de pasta normalizado sob a raiz configurada, os níveis dos conjuntos de coleções aparecem na ordem e a galeria dos clientes abre de forma independente.

## Guias relacionados

- [Conecte um catálogo do Lightroom](/integrations/lightroom-connect-catalog)
- [Crie um link de compartilhamento](/sharing/create-link)
