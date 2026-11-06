---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue pela biblioteca de áudio do dosya no carro",
  "summary": "Navegue pelo áudio no Apple CarPlay: pastas do espaço ativo, até 20 itens recentes, páginas de 100 itens, limite de profundidade e recuperação no iPhone.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts e apps/mobile/app.config.ts. O CarPlay em produção não foi testado na estrada. Correção restrita do histórico da raiz conferida em 2026-10-23 com apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts e apps/mobile/src/incar/browseScreen.test.ts: títulos atuais e recentes são linhas da lista raiz, não há controle Recent separado, linhas recentes começam em zero e a linha Continue Listening passa a posição salva. A data da revisão completa e as capturas mantêm seu escopo original. Nenhum hardware CarPlay ou serviço em produção foi usado.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "navegar biblioteca CarPlay",
    "áudio no carro",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
A integração com o CarPlay exige iOS 15.1 ou posterior e uma compilação iOS do dosya criada com `DOSYA_CARPLAY=1`. As compilações padrão de produção omitem a integração enquanto a autorização CarPlay da Apple, que é restrita, estiver indisponível. Assim, o dosya só aparece na tela do veículo numa compilação com essa autorização.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="Fluxo em compilação autorizada para CarPlay: confirmar dosya no carro, abrir biblioteca do espaço ativo, escolher áudio desbloqueado e conferir Now Playing nativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em compilação autorizada para CarPlay: confirme que o dosya aparece, abra a biblioteca do espaço ativo, escolha uma linha de áudio desbloqueada e confira Now Playing nativo. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Primeiro confirme que a compilação instalada mostra o dosya no CarPlay. Se mostrar, entre na sua conta no iPhone, escolha o espaço de trabalho desejado e conecte com o carro estacionado.
- A biblioteca no carro é só de leitura. Não envia, move, renomeia, compartilha nem exclui arquivos.
- Só áudios com `lock_mode` definido como `none` podem ser reproduzidos. Pastas podem aparecer mesmo sem áudio elegível.

## Etapas

1. Se o dosya estiver na tela CarPlay, abra-o. Sem sessão, a raiz mostra **Abra o dosya no iPhone para entrar**.
2. Escolha **Continuar ouvindo**, se aparecer, para retomar o arquivo atual desse espaço de trabalho na posição salva.
3. Veja o histórico recente perto do topo da lista raiz. Não há tela ou botão Recent separado. O dispositivo guarda até 20 entradas entre todos os espaços e mostra só as do ativo. Escolher uma linha do histórico começa em `0:00`. Use **Continuar ouvindo** para retomar o item atual na posição salva.
4. Abra uma pasta para carregar os itens diretamente dentro dela. A requisição traz uma página de até 100 itens. Escolher um áudio põe na fila os áudios elegíveis retornados para esse mesmo nível e inicia a faixa escolhida.
5. Use a tela nativa **Now Playing** para tocar. O dosya abre a tela enquanto a faixa selecionada toca ou é carregada no buffer.
6. Pare na profundidade permitida. Após a raiz e mais três níveis de pastas, a próxima tela informa **Há muitas pastas aninhadas. Veja no iPhone.**.


### Recuperação

Uma resposta 401 mostra **Reconecte no iPhone para continuar navegando.** Outras falhas de listagem mostram **Não foi possível carregar seus arquivos. Verifique a conexão.** Entre de novo ou restaure a conexão do iPhone com o carro estacionado. Depois reabra a tela no CarPlay.

Um item recente excluído ou sem acesso pode falhar ao abrir sem mostrar aviso. A falha só fica no registro do app. Confira em **Arquivos** no iPhone e escolha outra entrada. Sair da conta limpa o histórico recente local.

## Resultado esperado

Numa compilação autorizada, o arquivo de áudio desbloqueado escolhido entra no Now Playing nativo com os áudios elegíveis da pasta no mesmo nível carregado. Navegar e tocar não mudam a biblioteca na nuvem.

## Guias relacionados

- [Navegue pelos arquivos com backup no celular](/files/mobile-browse-files)
- [Visualize arquivos de mídia](/files/media-preview-controls)
