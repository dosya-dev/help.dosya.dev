---
{
  "articleId": "hc-album-share",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe um álbum com sua equipe ou por link",
  "summary": "Dê a membros do espaço de trabalho uma função num álbum ou crie um link para pessoas de fora, com senha, validade, limite de downloads e comentários.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. A página pública do álbum vista pelos visitantes e o intervalo dos e-mails de comentários não foram testados em produção.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "compartilhar álbum",
    "link do álbum",
    "compartilhar fotos com a família",
    "permissões do álbum",
    "colaborador",
    "comentários no álbum",
    "revogar link do álbum"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Um álbum pode ser compartilhado de duas formas. Membros do seu espaço de trabalho podem receber uma função nele e encontrá-lo em **Compartilhados comigo**. Pessoas de fora do espaço de trabalho podem abri-lo por um link, quando os links estão ativados no espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir Compartilhar num álbum, escolher membros e funções, criar um link e conferir quem tem acesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Membros veem o álbum dentro do dosya. Um link permite que pessoas de fora do espaço de trabalho o vejam. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Funções para membros

- **Leitor:** vê o álbum e as fotos dele.
- **Colaborador:** também pode incluir fotos e enviar arquivos para o álbum.
- **Editor:** também pode renomeá-lo, mudar o tipo, remover fotos, escrever legendas e compartilhá-lo.

Só o proprietário pode excluir o álbum. Proprietários e administradores do espaço de trabalho não veem o álbum privado de outro membro, então compartilhar é a única forma de mostrá-lo a eles.

## Etapas

1. Abra o álbum e selecione **Compartilhar**. Você precisa ser o proprietário ou um editor do álbum.
2. Ative **Todos neste espaço de trabalho** para compartilhar com todos os membros ou marque os membros que você quer.
3. Dê uma função a cada pessoa: **Leitor**, **Colaborador** ou **Editor**.
4. Salve e confira o cartão do álbum. Agora ele mostra “Em grupo” com o número de pessoas.
5. Peça a uma pessoa que abra **Álbuns** e selecione **Compartilhados comigo**.
6. Confirme que ela vê o álbum com a função que você quis dar, por exemplo que um leitor não tem o botão **Incluir fotos**.

Um álbum pode ser compartilhado com até 100 entradas. Se a sua função não pode ver a lista de membros, a janela avisa isso, e você ainda pode compartilhar com todos no espaço de trabalho.

## Compartilhe por link

Quando o espaço de trabalho permite links de álbum, proprietários e editores que podem criar links de compartilhamento veem **Compartilhar por link…** no menu **⋯** do álbum. A janela **Compartilhar este álbum por link** permite escolher:

- **Permitir downloads** ou **Só leitura**
- uma **Senha** e um prazo em **Expira**, de 1 hora a 90 dias, ou sem validade
- um **Limite de downloads**
- **Remover metadados das fotos**, que vem ativado por padrão e remove os dados da câmera e da localização dos downloads
- **Mostrar lugares**, que exige a remoção de metadados desativada
- **Comentários** e **Corações** dos visitantes, e **Avisar sobre novos comentários**

Cada link tem **Copiar link**, **Código QR** e **Revogar link**. Revogar desativa o link de vez. Um álbum pode ter 20 links ao mesmo tempo. **Atividade do link** lista os comentários. **Bloquear visitante** oculta os comentários de um visitante para todos os outros, sem avisá-lo. Os e-mails de comentários chegam no máximo uma vez por hora para cada álbum.

Se a pasta do álbum estiver em Excluídos, os links dele ficam pausados até a pasta ser restaurada.

## Resultado esperado

As pessoas que você escolheu veem o álbum com os controles certos, e o link só abre com a senha e até a validade que você definiu.

## Guias relacionados

- [Crie e gerencie álbuns](/files/album-create)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
