---
{
  "articleId": "hc-album-places",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja suas fotos por lugar e viagem",
  "summary": "Veja como a aba Lugares agrupa fotos com localização em viagens, abra o mapa da rota de uma viagem e descubra por que uma foto não aparece.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. O agrupamento em viagens foi conferido com o código de agrupamento, não com uma biblioteca real grande.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Lugares",
    "viagens nas fotos",
    "fotos no mapa",
    "fotos com GPS",
    "álbum de viagem",
    "fotos por localização",
    "foto sem localização"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
A aba Lugares agrupa suas fotos e vídeos em viagens com base na localização que a câmera ou o celular salvou em cada arquivo. O cartão de uma viagem mostra algumas capas, um pequeno mapa da rota, as datas e a quantidade de itens.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir Lugares, escolher o cartão de uma viagem, acompanhar o mapa da rota e conferir uma foto sem lugar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Só fotos e vídeos com uma localização real aparecem em Lugares. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como as viagens são formadas

- Só contam itens com dados de GPS reais nos detalhes EXIF. Fotos sem localização nunca aparecem aqui.
- Os itens entram na mesma viagem enquanto não houver um intervalo de mais de dois dias entre eles, e uma viagem dura no máximo cerca de um mês.
- Cada viagem recebe o nome das cidades mais próximas, por exemplo “Kaş · Kalkan +2”.
- Fotos arquivadas ficam de fora. Veja [Arquive fotos para organizar sua linha do tempo](/files/album-archive).
- Se mais de 20.000 itens seus tiverem um lugar, só os 20.000 mais recentes são agrupados, e a página avisa isso.

## Etapas

1. No Álbum, abra a aba **Lugares**.
2. Role pelos cartões de viagem. O título mostra quantas viagens encontramos.
3. Selecione uma viagem para abrir o mapa da rota, com uma seção numerada para cada lugar.
4. Abra uma foto ou clique nela com o botão direito para **Incluir no álbum** ou **Arquivar**.
5. Para guardar uma viagem, selecione as fotos dela na linha do tempo e inclua-as num álbum **Viagem**, que mostra o mesmo tipo de mapa da rota.
6. Confira a foto que você esperava encontrar. Se ela não estiver lá, abra os detalhes dela em Arquivos e procure uma localização.

## Quando uma foto não aparece em Lugares

- **O arquivo não tem localização.** Muitos apps removem a localização quando você compartilha ou exporta uma foto. Envie o original.
- **Ela está arquivada.** Desarquive-a na aba **Arquivadas**.
- **Você não consegue abri-la.** Lugares segue as mesmas regras de acesso de Arquivos.

Se uma viagem que você abriu mostrar **Esta viagem não está mais aqui.**, as fotos dela foram movidas, arquivadas ou excluídas depois que a lista foi criada. Volte para **Lugares** para ver as viagens atuais.

## Resultado esperado

Cada foto com localização que você consegue abrir pertence a uma viagem, e as viagens aparecem das mais recentes para as mais antigas.

## Guias relacionados

- [Pesquise suas fotos por pessoa, lugar ou data](/files/album-search)
- [Crie e gerencie álbuns](/files/album-create)
