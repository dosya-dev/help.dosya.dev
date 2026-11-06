---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "pt-br",
  "revision": 1,
  "title": "Receba os favoritos dos clientes em uma galeria do Lightroom",
  "summary": "Oriente o cliente a se identificar, marcar favoritos, adicionar notas e enviar a seleção na galeria. Confirme depois que o Lightroom recupera a seleção registrada e seu status.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom receber favoritos dos clientes",
    "seleções dos clientes no Lightroom",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
Uma galeria do dosya registra favoritos por cliente identificado quando a opção **Let clients pick favourites** está ativa. Use uma identidade de teste fácil de reconhecer depois. O Lightroom importa nomes, escolhas atuais, status de envio e notas dos clientes, sem alterar as fotos originais no catálogo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro etapas para receber favoritos dos clientes em uma galeria do Lightroom: abra a galeria publicada em modo privado e siga o acesso do destinatário. Marque um conjunto conhecido de fotos como favorito e adicione uma nota curta, se disponível. Sincronize as seleções do dosya na coleção publicada correspondente. Abra a coleção do cliente e compare-a aos favoritos do teste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Open the published gallery privately, follow the recipient access flow.” e termina com “Open the per-client collection, compare it with the test favourites.” <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Publique uma galeria com a opção **Let clients pick favourites** ativa. Abra o link do cliente em um navegador sem sessão iniciada ou em modo privado para testar o acesso do destinatário.
2. Informe um nome de cliente distinto e os dados de identificação solicitados. Se o link exigir senha ou verificação do destinatário, conclua essa verificação antes de selecionar fotos.
3. Marque um pequeno conjunto conhecido de fotos como favorito. Adicione uma nota curta, se disponível. O Lightroom exibe as notas recuperadas, limitadas a 500 unidades UTF-16 mais reticências quando truncadas.
4. Use o controle de envio da galeria ao finalizar as escolhas. Seleções enviadas ficam como `submitted`. Escolhas não enviadas ficam como `in progress` e ainda podem ser recuperadas.
5. Volte ao Lightroom Classic, selecione a coleção publicada do dosya correspondente e escolha **Library → Plug-in Extras → Sync client selections from dosya**.
6. Leia o resumo da sincronização **Client selections synced**. Abra a coleção do cliente em **dosya client selections** e compare as fotos da coleção com os favoritos exatos do teste.

**Limite de visitantes.** Uma galeria aceita até 200 clientes identificados por nome para selecionar fotos. O próximo registro recebe `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` O dosya não permite excluir um cliente da galeria. Publique outra galeria se novas identidades precisarem se registrar após a atual atingir 200.

**O que o cliente recebe.** O visitante mantém a experiência da galeria e suas regras de acesso. A sincronização não avisa o cliente nem bloqueia suas escolhas. Se ele as alterar depois, as fotos da coleção desse cliente serão substituídas na próxima sincronização.

**Limite em caso de falha.** Se não for possível ler uma galeria, o resumo da sincronização informa quantas falharam e o primeiro erro do servidor. Um erro de autenticação ou conexão que interrompa o lote impede a gravação no catálogo. Resolva-o antes de considerar o Lightroom atualizado.

## Resultado esperado

A identidade de teste aparece no resumo da sincronização, sua coleção no Lightroom contém as fotos escolhidas e os metadados distinguem uma seleção enviada de outra ainda em andamento.

## Guias relacionados

- [Ative favoritos dos clientes](/integrations/lightroom-enable-client-favourites)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
