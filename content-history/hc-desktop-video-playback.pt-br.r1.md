---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reproduza vídeo no app para computador",
  "summary": "Reproduza um vídeo da nuvem no visualizador do computador, use controles nativos e recupere a reprodução se o Chromium não decodificar o codec de vídeo ou áudio do arquivo.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/FileViewer.tsx e apps/desktop/src/renderer/lib/file-type.ts. Conferidos extensões encaminhadas, reprodução pela URL de dados brutos, controles nativos, pedido de reprodução automática, mensagem de falha de codec e alternativa para baixar. Não foi encontrado teste específico de reprodução de vídeo. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "reprodução de vídeo no computador",
    "reprodução de mídia no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
O visualizador do computador transmite o arquivo selecionado da nuvem ao reprodutor nativo de vídeo do Chromium. Abrir o vídeo ou mudar a posição de reprodução são ações de somente leitura e não criam uma nova versão. Baixar grava uma cópia local separada.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Visualizador de arquivos com reprodução nativa de vídeo, linha do tempo, volume, tela cheia e recuperação ao baixar no computador." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Contêineres compatíveis são reproduzidos pelos controles do Chromium. Um codec não compatível leva à opção de baixar. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

O dosya encaminha arquivos MP4, MOV, AVI, MKV, WebM, WMV e FLV à tela de vídeo. A extensão define o visualizador. A reprodução ainda depende dos codecs disponíveis no ambiente de execução instalado do app para computador. Você precisa de permissão para visualizar o arquivo no espaço de trabalho ativo.

## Etapas

1. Abra o vídeo em **Arquivos**. O visualizador pede reprodução automática, mas a política do sistema operacional ou do ambiente de execução pode exigir que você pressione **Play**.
2. Use a linha do tempo nativa para mudar a posição e o controle com ícone de alto-falante para alterar o volume.
3. Selecione o controle nativo de tela cheia e saia com ele ou com **Esc**.
4. Confira se a posição atual continua correta após mudar de posição e pausar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Tela Files do dosya no computador para selecionar o vídeo de origem e voltar após a reprodução." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Voltar a Files após visualizar confirma que os controles de reprodução não substituíram nem alteraram o vídeo armazenado. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A reprodução vem da URL autorizada de dados brutos do arquivo. O dosya não salva antes o vídeo inteiro como arquivo local visível ao usuário. Posição, volume e estado de tela cheia são estados temporários do visualizador.

## Resultado esperado

A reprodução de um fluxo compatível responde aos controles de reproduzir, pausar, linha do tempo, volume e tela cheia do Chromium. Fechar o visualizador mantém inalterado o objeto armazenado na nuvem.

## Solução de problemas

Se a tela informar **“Este app não consegue decodificar este vídeo. Baixe o arquivo e abra-o em um reprodutor como o VLC, que decodifica qualquer vídeo.”**, selecione **Download** e abra a cópia salva num reprodutor adequado. Conteúdo AVI e WMV, ou arquivos MKV com áudio DTS ou vídeo de 10 bits, podem ser encaminhados corretamente e ainda falhar na decodificação do codec.

Se a reprodução travar sem a mensagem de decodificação, confira o acesso à rede e reabra o arquivo. A extensão sozinha não garante compatibilidade com todos os fluxos que o arquivo contém.

## Guias relacionados

- [Use pré-visualizações de mídia](/files/media-preview-controls)
- [Gerencie a fila de áudio](/files/audio-queue)
