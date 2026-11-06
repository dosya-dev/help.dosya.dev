---
{
  "articleId": "hc-desktop-audio-waveform",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha um ponto na forma de onda de áudio do computador",
  "summary": "Escolha pontos precisos na pré-visualização de áudio, use saltos por teclado e entenda quando faixas grandes ou não aceitas usam um controle simples de posição.",
  "category": "desktop",
  "articleSlug": "desktop-audio-waveform",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/Waveform.tsx, apps/desktop/src/renderer/components/files/audio/usePeaks.ts, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, packages/audio-player/src/peaks/extract.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Conferidos limite de análise de 80 MiB, saltos de cinco e quinze segundos por teclado, picos de amplitude em cache, controle alternativo de posição e erro de decodificação. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "forma de onda de áudio no computador",
    "reprodução de mídia no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "1206ac3e97dcc1062c6026f8a1f99c3739998b1ad3013b84c6d2c4f668c45a4b"
}
---
A pré-visualização de áudio no computador desenha uma forma de onda navegável nas faixas que consegue analisar. Ela auxilia a reprodução. Mudar de ponto só altera a posição atual no player, nunca o arquivo de áudio nem seus metadados na nuvem.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp" alt="Pré-visualização de áudio com forma de onda navegável, tempo decorrido e condições para usar o controle Seek alternativo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use as barras para escolher pontos precisos. Arquivos acima de 80 MiB ou com falha de análise usam o controle acessível Seek. <a href="/screenshots/desktop-audio-waveform-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra um arquivo de áudio que possa visualizar no espaço de trabalho ativo. O dosya abre neste player arquivos com as extensões MP3, WAV, OGG/OGA, Opus, FLAC, AAC, M4A, MKA e WMA. A reprodução depende de o Chromium ter o codec necessário. O limite de análise da forma de onda é **80 MiB**.

## Etapas

1. Em **Arquivos**, abra um arquivo de áudio e espere a duração aparecer.
2. Mova o ponteiro pela forma de onda para ler o tempo ao passar sobre ela. Clique ou arraste até o ponto desejado. A parte sólida mostra o áudio já reproduzido e a linha vertical marca a posição de reprodução atual.
3. Dê foco à forma de onda e pressione **Left Arrow** ou **Right Arrow** para avançar ou voltar cinco segundos. Durante a reprodução normal, **J** e **L** saltam 15 segundos e **Space** ou **K** alternam entre reprodução e pausa. Os atalhos são ignorados com foco num campo de formulário.
4. Compare o tempo decorrido à esquerda da forma de onda com a duração total à direita.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Tela Files do dosya no computador para abrir o arquivo de áudio exato antes de testar a mudança de posição." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abra a faixa pretendida na nuvem neste contexto de arquivos do computador antes de comparar a posição de reprodução com os tempos exibidos. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O player guarda picos de amplitude calculados em cache por ID e versão do arquivo. Faixas acima de 80 MiB, falhas no download para análise ou fluxos que não possam ser decodificados durante a análise levam ao controle de intervalo padrão **Buscar**. Só essa substituição não para a reprodução.

## Resultado esperado

A posição de reprodução passa para o tempo escolhido e o áudio retoma dali. Nenhum novo arquivo, versão ou evento de atividade é criado: mudar o ponto só altera o estado local do player.

## Solução de problemas

Se o player disser **“Este app não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzi-lo em outro app.”**, baixe o arquivo e abra num player compatível. WMA e arquivos cuja extensão esconde um codec não aceito são exemplos comuns.

Se o controle simples de posição continuar aparecendo, confirme que o arquivo tem até 80 MiB e tente de novo com conexão estável. Ele permite mudar de ponto mesmo quando a geração de picos de amplitude está indisponível.

## Guias relacionados

- [Use pré-visualizações de mídia](/files/media-preview-controls)
- [Gerencie a fila de áudio](/files/audio-queue)
