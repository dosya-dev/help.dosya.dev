---
{
  "articleId": "hc-album-create",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie e gerencie álbuns",
  "summary": "Crie um álbum do tipo galeria, viagem, história ou mural, inclua ou envie fotos, remova fotos com segurança e exclua um álbum sem perder arquivos.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. O comportamento da pasta de um álbum privado vista por outros membros em Arquivos foi confirmado só no código, não num espaço de trabalho real.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "criar álbum",
    "novo álbum",
    "álbum de fotos",
    "excluir álbum",
    "remover foto do álbum",
    "tipo de álbum",
    "álbum de viagem",
    "álbum história",
    "álbum mural"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Um álbum reúne fotos e vídeos de qualquer parte do espaço de trabalho sem movê-los. Você pode criar um para uma viagem, um evento ou um projeto, mudar a aparência dele depois e compartilhá-lo quando quiser.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Quatro painéis: escolher o tipo de álbum, dar um nome, incluir fotos da biblioteca e conferir o álbum pronto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Incluir fotos só cria um vínculo com elas. Enviar fotos para um álbum salva o arquivo na pasta do álbum. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha um tipo

Quando você seleciona **Novo álbum**, a janela pergunta como o álbum deve ficar. Você pode mudar isso a qualquer momento com **Mudar tipo**, e suas fotos continuam as mesmas.

- **Galeria:** todas as fotos numa grade, por data.
- **Viagem:** um mapa da rota com as fotos por lugar. Fotos sem localização ficam no fim, em “Sem localização”.
- **História:** fotos grandes e legendas, dia a dia. Proprietários e editores podem escrever uma legenda de até 280 caracteres em cada foto.
- **Mural:** um mosaico de ideias sem datas, com os envios mais recentes primeiro.

Criar um álbum exige permissão para criar pastas, porque cada álbum ganha uma pasta própria (veja abaixo).

## Etapas

1. No Álbum, abra a aba **Álbuns** e selecione **Novo álbum**.
2. Escolha Galeria, Viagem, História ou Mural.
3. Digite um **Nome** (até 120 caracteres) e, se quiser, uma descrição.
4. Selecione o botão de criação, por exemplo **Criar galeria**, e o álbum abre.
5. Selecione **Incluir fotos** para escolher fotos da biblioteca ou **Enviar** para mandar fotos novas deste computador.
6. Confira a quantidade de fotos no cabeçalho e abra uma foto para confirmar que é a que você queria.

Álbuns novos são privados. A janela mostra **Só você vê este álbum até compartilhá-lo**. Para compartilhar, veja [Compartilhe um álbum com sua equipe ou por link](/files/album-share).

## A pasta do álbum

Cada álbum tem uma pasta em Arquivos, dentro de **Albums**. Enquanto o álbum é privado, a pasta se chama apenas “Album”, para que o título dele continue oculto. Quando você compartilha o álbum pela primeira vez, a pasta passa a ter o nome do álbum.

- **Incluir fotos** nunca move nem copia um arquivo. O álbum aponta para a foto onde ela já está.
- **Enviar** salva as fotos novas na pasta do álbum.
- A pasta é uma pasta comum. Membros que conseguem abrir a pasta Albums em Arquivos veem as fotos que você envia para ela, mesmo enquanto o álbum é privado. Guarde fotos privadas numa pasta restrita e inclua-as no álbum a partir dela.

## Remova fotos

Selecione fotos no álbum e escolha **Remover do álbum**. Os arquivos continuam em Arquivos. Fotos guardadas na própria pasta do álbum não podem simplesmente ser removidas. Uma janela com o título **Guardadas na pasta do álbum** oferece **Mover para fora do álbum**, que as move para uma pasta que você escolher, ou **Excluir**, que as move para Excluídos.

## Exclua um álbum

Só o proprietário do álbum pode excluí-lo. Selecione o ícone da lixeira e depois **Excluir álbum**. A opção **Manter a pasta do álbum e seus arquivos** vem marcada por padrão, então nenhuma foto é excluída. Desmarque-a para mover também a pasta para Excluídos. Todos os links de compartilhamento do álbum param de funcionar.

## Quando um membro sai

Um proprietário ou administrador vê **Álbuns de quem saiu** na aba Álbuns. Selecione **Assumir** para se tornar o proprietário do álbum, para que alguém possa voltar a renomeá-lo, compartilhá-lo ou excluí-lo.

## Resultado esperado

O álbum lista as fotos que você escolheu, cada foto continua abrindo a partir da pasta original, e o cartão na aba Álbuns mostra **Só você vê este álbum** até você compartilhá-lo.

## Guias relacionados

- [Veja suas fotos e vídeos no Álbum](/files/album-photos)
- [Veja suas fotos por lugar e viagem](/files/album-places)
- [Restaurar arquivos e pastas excluídos](/files/restore-deleted)
