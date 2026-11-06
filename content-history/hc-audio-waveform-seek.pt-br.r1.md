---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue pelo áudio usando a forma de onda",
  "summary": "Navegue com precisão na forma de onda do navegador: clique, arraste, use teclas de cinco segundos, veja o tempo sob o ponteiro e entenda a alternativa acima de 80 MiB.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx e packages/audio-player/src/peaks/extract.ts. A interação com a forma de onda em produção não foi testada novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "navegar no áudio pela forma de onda",
    "reprodução avançada de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
A forma de onda web relaciona a posição horizontal à duração da faixa atual. A análise gera 900 picos de amplitude, e o canvas os reamostra para as barras que cabem na largura atual. Botões de comentários com tempo ficam numa linha separada acima do canvas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Navegação na forma de onda: ver tempo sob o ponteiro, clicar ou arrastar, testar setas de cinco segundos e conferir o tempo na nova posição de reprodução." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Navegue pela forma de onda: veja o tempo sob o ponteiro, clique ou arraste, teste setas de cinco segundos e confira o tempo na nova posição de reprodução. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Aguarde o navegador determinar a duração da mídia.
- A análise da forma de onda busca o arquivo bruto inteiro só se o tamanho armazenado for de até 80 MiB.
- Baixe o volume antes de saltar para um trecho desconhecido.

## Etapas

1. Abra um áudio compatível e localize a forma de onda abaixo da identificação do player.
2. Passe o ponteiro por ela. O rótulo flutuante mostra o tempo desse ponto horizontal.
3. Clique uma vez num ponto definido e compare a nova posição de reprodução com o tempo decorrido em `mm:ss`.
4. Pressione e arraste pela forma de onda para mudar a posição continuamente. Solte no momento desejado.
5. Dê foco à forma de onda e use as setas esquerda ou direita para mudar a posição em 5 segundos. A posição fica entre zero e a duração da faixa.
6. Se houver botão de comentário com tempo acima da forma de onda, selecione-o para ir ao milissegundo salvo e abrir o comentário.


### Desenho e alternativa de navegação

A extração de picos de amplitude decodifica a 8 kHz e reduz o resultado a 900 valores. Ao desenhar, o canvas usa o máximo de cada grupo reamostrado para ajustar a quantidade de barras à área visível. Dados obtidos com sucesso ficam em cache por ID e versão do arquivo. A forma de onda cresce em 620 ms. Com redução de movimento, aparece de imediato.

Acima de 80 MiB ou se a busca ou decodificação falhar, o dosya mostra a barra comum **Buscar**. Ela ainda permite mudar a posição depois que a duração for conhecida. Isso não indica que exista uma tarefa de geração de forma de onda pendente no servidor. A análise acontece toda no navegador.

Mudar a posição de reprodução, selecionar comentários e guardar picos de amplitude em cache não cria uma versão nem altera bytes. Uma versão enviada depois tem sua própria chave de cache.

## Resultado esperado

A posição de reprodução e o tempo decorrido saltam ao ponto escolhido por clique, arraste, tecla ou comentário. Se não houver picos de amplitude, a barra alternativa oferece a navegação compatível.

## Guias relacionados

- [Veja a prévia de mídia](/files/media-preview-controls)
- [Resolva a navegação indisponível no áudio](/files/audio-troubleshoot-seek-unavailable)
