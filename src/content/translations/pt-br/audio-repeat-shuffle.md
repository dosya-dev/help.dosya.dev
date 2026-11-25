---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "pt-br",
  "revision": 3,
  "title": "Escolha os modos de repetição e ordem aleatória",
  "summary": "Entenda que Embaralhar fila e Repetir fila estão inativos na web. Use a sequência da fila e a repetição A-B que funcionam, sem presumir efeitos dos ícones.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts e apps/web/src/components/audio/queue-panel.tsx. Os testes unitários correspondentes também foram conferidos. Os controles em produção não foram testados novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "repetição e ordem aleatória de áudio",
    "reprodução avançada de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
O player do navegador mostra **Embaralhar fila** e **Repetir fila**, mas esses controles não executam nenhuma ação quando você clica neles e não mudam a reprodução. A ordem da fila web continua sequencial.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Fluxo de modos: conferir Embaralhar fila e Repetir fila inativos na web, usar seleção sequencial ou repetição A-B e confirmar que a ordem visível permanece intacta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de modos: confira Shuffle queue e Repeat queue inativos na web, use seleção sequencial ou repetição A-B e confirme que a ordem visível permanece intacta. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### O que funciona hoje

**A seguir** permite selecionar uma linha. **Faixa anterior** e **Próxima faixa** percorrem a lista, e a reprodução avança para a próxima quando uma faixa termina. A última não volta à primeira. A repetição A-B num arquivo funciona separadamente da repetição da fila.

## Etapas

1. Abra um áudio com pelo menos outras duas faixas carregadas e expanda **A seguir**.
2. Anote a ordem das linhas. Selecione uma do meio e confira o indicador ativo de três barras.
3. Pressione **Embaralhar fila**. Confirme que a ordem, o estado ativo e o status do modo não mudam. O ícone não confirma reprodução aleatória.
4. Pressione **Repetir fila**. Ele também não ativa repetição da faixa nem da fila no player web.
5. Para repetir um trecho, use **A-B**: pressione o controle no início, novamente no fim e uma terceira vez para limpar a seleção. O dosya exige um trecho mínimo de 2 segundos e ajusta o fim para pelo menos dois segundos após A, se necessário.
6. Para ouvir normalmente, selecione linhas ou use os controles de pular faixa; a reprodução avança em sequência.


### Detalhes dos modos

Abrir outra faixa limpa os limites A-B anteriores, pois posições não se transferem com segurança entre arquivos. O temporizador para parar a reprodução é separado e pode continuar após trocar de faixa. A velocidade alterna entre 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× e 2×, sem alterar a sequência da fila.

Controles da fila não alteram objetos enviados. Não é preciso recuperar dados na nuvem após testá-los. Se a sessão do navegador parecer embaralhar ou repetir, compare a linha ativa com a lista e recarregue antes de relatar. No código atual, esses ícones não mudam o estado na web.

## Resultado esperado

A web segue a ordem das faixas listadas. Ícones inativos de ordem aleatória e repetição não a alteram. A-B só repete o trecho escolhido da faixa atual.

## Guias relacionados

- [Gerencie a fila de reprodução de áudio](/files/audio-queue)
- [Corrija uma fila que toca a faixa errada](/files/audio-queue-wrong-track)
