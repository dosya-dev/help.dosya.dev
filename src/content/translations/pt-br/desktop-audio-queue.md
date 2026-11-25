---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "pt-br",
  "revision": 3,
  "title": "Use a fila de áudio no app para computador",
  "summary": "Reproduza áudios da mesma pasta na ordem existente, escolha outra faixa e entenda como os controles de faixa anterior e próxima e o avanço automático funcionam nos extremos da fila.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Conferidos filtro dos arquivos da mesma pasta, ordem fixa da fila, limites da navegação, regra de reiniciar após três segundos e avanço automático à próxima faixa. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "fila de áudio no computador",
    "reprodução de mídia no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
A fila do computador é criada automaticamente com os arquivos de áudio da mesma pasta já carregados no visualizador atual. Segue a ordem existente. O painel não tem controle para reordenar ou adicionar faixas.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Painel Up next do player de áudio com faixas da mesma pasta na ordem fixa do visualizador e linha ativa destacada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Up next reúne os áudios da mesma pasta já presentes no visualizador. Não é possível reordená-los manualmente. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra um áudio numa pasta com pelo menos mais um arquivo de áudio reconhecido. A aba **A seguir** só aparece quando a fila tem mais de uma faixa. O acesso é o mesmo dos arquivos. A fila não exige um plano nem uma configuração de função específicos.

## Etapas

1. Abra a primeira faixa e selecione **A seguir**. O indicador informa quantos áudios há na lista de arquivos da mesma pasta do visualizador.
2. Confira a linha destacada. Cada linha mostra o número na sequência, o nome da faixa e o tamanho. A linha ativa usa um indicador de reprodução.
3. Selecione outra linha para abrir o arquivo. O visualizador navega até o arquivo na nuvem escolhido, sem copiá-lo nem movê-lo.
4. Use **Próxima faixa** para avançar, exceto na última faixa. Selecione **Faixa anterior** nos primeiros três segundos para abrir o item anterior. Após três segundos, o botão reinicia a faixa atual em 00:00.
5. Deixe uma faixa terminar para testar o avanço automático. Quando a faixa termina, a reprodução passa ao próximo item, se houver, e para no último.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Biblioteca do dosya no computador cujos áudios da mesma pasta já carregados definem a sequência Up next." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A fila herda este contexto do visualizador. Confirme a pasta e os arquivos dela que estão visíveis antes de testar a ordem. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Os atalhos diferem um pouco: **Shift+Seta para a direita** abre a próxima faixa. **Shift+Seta para a esquerda** sempre abre a anterior, qualquer que seja o tempo de reprodução decorrido. O player ignora essas teclas ao digitar em campos de entrada, listas de seleção ou controles editáveis.

## Resultado esperado

Selecionar uma linha abre exatamente aquele arquivo de áudio. Ao terminar, a reprodução avança na ordem existente, sem repeti-la. Usar a fila não renomeia, reordena nem altera itens armazenados.

## Solução de problemas

Se **A seguir** não aparecer, volte à pasta e abra uma faixa quando vários arquivos de áudio aceitos dessa pasta estiverem presentes no visualizador. Uma lista filtrada ou incompleta pode gerar uma fila com um item.

Se avançar ou voltar não fizer nada, confira se já está na extremidade correspondente da fila. Se a própria reprodução falhar, o player mostra **“Este app não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzi-lo em outro app.”**

## Guias relacionados

- [Use pré-visualizações de mídia](/files/media-preview-controls)
- [Gerencie a fila de áudio](/files/audio-queue)
