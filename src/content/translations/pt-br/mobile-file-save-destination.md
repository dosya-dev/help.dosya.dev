---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve um arquivo na pasta escolhida no celular",
  "summary": "Salve um arquivo do dosya no destino correto conforme tipo e plataforma. Entenda o limite de 64 MiB para gravação direta no Android e os estados de cancelamento.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts, apps/mobile/src/files/downloadControl.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Rótulo do rodapé conferido em 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171. A ação em repouso é Baixar, diferente da alternativa Salvar da prévia de vídeo. Comportamento inalterado.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular arquivo salvar destino",
    "Detalhes de operações com arquivos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
A ação **Baixar** do visualizador baixa primeiro o arquivo completo para o cache do dosya. Depois, escolhe um destino no dispositivo conforme o tipo, a plataforma e o tamanho do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de salvamento no celular: progresso do download, gravação concluída em Gallery ou pasta do Android, envio ao painel do sistema para arquivos que não são mídia no iOS ou no Android acima de 64 MiB e conferência externa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de salvamento no celular: inicie **Download**, siga o caminho da plataforma, diferencie a gravação concluída em Gallery ou pasta do Android do envio ao painel do sistema e confira a cópia externa. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Fotos e vídeos vão para a biblioteca de mídia nas duas plataformas. Outros arquivos de até 64 MiB usam o seletor de pastas do Android. Arquivos maiores no Android e arquivos que não são mídia no iOS usam o painel de compartilhamento do sistema.

## Etapas

1. Abra o arquivo e confira nome, tamanho, tipo e indicador de bloqueio.
2. Toque em **Baixar** na linha de ações. Arquivos apenas para visualização mantêm esse controle desativado.
3. Acompanhe o círculo nas fases de preparo, download e salvamento. Toque no círculo ativo para reabrir o progresso, sem iniciar outra transferência.
4. Para imagens ou vídeos, permita o acesso à biblioteca de fotos e procure em Fotos ou Galeria.
5. Para outro arquivo, escolha a pasta do Android, se oferecida, ou **Save to Files** ou outro destino no painel do iOS/sistema.
6. Confira os salvamentos concluídos fora do dosya. Se aparecer **Escolha onde salvar**, conclua o painel do sistema antes de conferir o destino.

### O limite de 64 MiB no Android

A gravação pelo Storage Access Framework do Android exige manter uma representação base64 na memória JavaScript. Para evitar uma falha por falta de memória, arquivos acima de 64 × 1024 × 1024 bytes pulam a gravação direta em pasta e abrem o painel de compartilhamento com transmissão em fluxo com **É grande demais para salvar diretamente. Escolha onde colocá-lo.**

No salvamento direto do Android, cancelar o seletor de pastas retorna **Sem pasta escolhida.** e limpa a linha da transferência. Ao salvar mídia, negar permissão retorna **O dosya precisa de permissão para adicionar fotos à sua galeria.**

### Controles da transferência

Cancelar durante o download dos bytes interrompe a tarefa registrada. Toque no controle em estado de erro para reiniciar a transferência. O estado concluído aparece por pouco tempo e dá lugar à ação normal **Baixar**. Um arquivo sem restrições já em cache pode dispensar outra busca pela rede.

A cópia exportada é independente do item no espaço de trabalho. Renomeá-la, editá-la ou excluí-la no dispositivo não atualiza o dosya. Mover o arquivo na nuvem para a lixeira não remove a cópia exportada.

## Resultado esperado

A mídia selecionada chega à galeria, ou um arquivo no Android de até 64 MiB chega à pasta escolhida. Para arquivos que não são mídia no iOS e arquivos acima de 64 MiB no Android, o dosya só confirma o envio ao painel do sistema. Confira a conclusão no destino externo. O original na nuvem fica inalterado e disponível conforme as permissões do espaço de trabalho.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar um arquivo no celular](/files/mobile-download-file)
