---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "pt-br",
  "revision": 2,
  "title": "Corrija uma fila de áudio que toca a faixa errada",
  "summary": "Corrija a fila de áudio web conferindo faixas carregadas, barras da linha ativa, seleção direta e as diferenças entre o botão Faixa anterior e o atalho.",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx e apps/web/src/components/audio/use-audio-keys.ts e nos testes específicos. A reprodução da fila em produção não foi testada novamente.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "fila de áudio na faixa errada",
    "detalhes de solução de problemas de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
O visualizador web monta a lista **A seguir** com as outras faixas já carregadas na lista. Não busca páginas ainda não vistas nem outras pastas para completar a fila.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="Recuperação da fila: conferir a linha ativa de três barras, escolher a faixa carregada desejada, testar avanço sequencial e conferir a identificação do player." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupere a fila: confira a linha ativa de três barras, selecione a faixa carregada desejada, teste os saltos sequenciais e confirme que a identificação do player corresponde. <a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Volte à pasta, confira a listagem ativa e reabra o arquivo desejado.
- A fila web só contém áudios fornecidos ao visualizador. Um arquivo em outro local do espaço de trabalho não entra automaticamente.
- Operações da fila só controlam a reprodução. Não movem nem duplicam arquivos na nuvem.

## Etapas

1. Abra **A seguir**. Na linha atual, três barras substituem o número. Elas se movem durante a reprodução e ficam paradas na pausa.
2. Compare o nome sem extensão e o tamanho da linha com o título grande. Metadados incorporados podem fazer o título da faixa diferir do nome na nuvem.
3. Selecione a linha exata desejada. Isso leva o visualizador ao arquivo e limpa a repetição A-B anterior.
4. Teste **Próxima faixa**. O fim natural da reprodução também avança em sequência. A última linha não tem faixa seguinte.
5. Teste o botão **Faixa anterior**. Após mais de 3 segundos, reinicia a faixa atual em zero. Com 3 segundos ou menos, vai à linha anterior.
6. Se usar Shift+Esquerda, lembre que o atalho sempre seleciona a linha anterior. Ele não segue a regra do botão, que reinicia a faixa após 3 segundos.


### Se a linha esperada não aparecer

Feche o visualizador, carregue a pasta ou página de listagem correta e reabra a faixa para fornecer os arquivos desejados ao visualizador. A fila do navegador não permite adicionar nem remover linhas individuais, nem reordenar arrastando. Os botões visíveis **Embaralhar fila** e **Repetir fila** não executam nenhuma ação quando você clica neles. Não corrigem a ordem.

Se a decodificação for recusada, aparece **Este navegador não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzir em outro app.** A faixa pode continuar selecionada sem som no navegador. Use o nome do arquivo e o estado de erro para identificá-la, sem depender só do som.

## Resultado esperado

A linha marcada por barras, a identificação principal do player e o conteúdo audível são do mesmo arquivo. Os próximos saltos seguem a ordem visível, sem editar objetos na nuvem.

## Guias relacionados

- [Gerencie a fila de reprodução de áudio](/files/audio-queue)
- [Use os controles de áudio pelo teclado](/files/audio-keyboard-controls)
