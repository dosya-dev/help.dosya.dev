---
{
  "articleId": "hc-extension-save-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha onde a extensão do navegador salva arquivos",
  "summary": "Escolha um espaço de trabalho e uma pasta acessíveis, entenda quando uma nova pasta fica dentro de outra e teste o destino antes de capturar conteúdo privado.",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, DestinationRow.tsx, state.ts, lib/store/prefs.ts e lib/background/handlers.ts: rótulos do seletor, cinco destinos recentes, cache de uma hora, pasta de criação e vínculo de destino por captura. Só evidências do repositório local. Nenhuma requisição à produção foi feita.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "pasta de salvamento da extensão do navegador",
    "destino em Saving to",
    "escolher pasta no armazenamento na nuvem",
    "espaço de trabalho da extensão",
    "criar pasta pela extensão"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
A linha **Saving to** define onde cada nova captura do navegador será enviada. Escolha o destino antes de capturar. Alterá-lo depois não move um arquivo na fila ou concluído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Fluxo de destino com linha Saving to, seletor de espaço de trabalho, busca de pastas e captura de teste na pasta escolhida do dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra <strong>Saving to</strong>, escolha o espaço de trabalho e a pasta e confirme com uma captura pequena que consiga encontrar nesse local. <a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que aparece no seletor

A extensão lista espaços de trabalho comuns disponíveis para a conta conectada. Espaços de trabalho do Vault ficam de fora. Se houver mais de um espaço de trabalho comum disponível, o seletor mostra a escolha de espaço de trabalho. Na primeira conexão, o destino padrão é a raiz do primeiro espaço de trabalho disponível, até você escolher uma pasta.

Em **Recent**, o seletor guarda até cinco destinos já escolhidos, do mais recente ao mais antigo. **Folders** contém a árvore do espaço de trabalho atual. **Search folders** busca pelo nome sem diferenciar maiúsculas de minúsculas. Os resultados podem ficar em cache por uma hora. Uma pasta criada em outro lugar pode demorar a aparecer.

## Etapas: selecione um destino existente

1. Abra o popup **Save to dosya** na barra de ferramentas e confira o e-mail da conta.
2. Selecione o botão de pasta ao lado de **Saving to**.
3. Escolha o espaço de trabalho desejado quando o seletor estiver presente.
4. Digite parte do nome em **Search folders** ou navegue na lista abaixo de **Folders**.
5. Selecione a pasta exata. O seletor fecha e a linha de destino muda para `Workspace / Folder`.
6. Capture uma amostra inofensiva, aguarde a marca verde em **Recent saves** e selecione a linha concluída para abrir o arquivo armazenado.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com Saving to indicando o espaço de trabalho e a pasta atuais acima dos controles de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>O caminho de navegação ao lado de <strong>Saving to</strong> é o destino da próxima captura de tela, seleção de texto ou imagem salva. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Crie uma pasta pela extensão

Digite um nome em **New folder here** e selecione o botão com o sinal de mais. A função da conta no espaço de trabalho precisa permitir criar pastas.

O local depende da escolha do espaço de trabalho:

- No mesmo espaço de trabalho do destino atual, a nova pasta é criada dentro da pasta de destino.
- Ao mudar para outro espaço de trabalho, a nova pasta é criada na raiz dele.

A nova pasta vira o destino de **Saving to** imediatamente. O cache do espaço de trabalho é limpo para que a lista atualizada a inclua. Criar a pasta não muda capturas anteriores de lugar.

## Regras de destino para itens na fila

A extensão registra o espaço de trabalho e a pasta no momento da captura. Se você mudar o destino enquanto um envio aguarda, a linha existente mantém a pasta original como destino. Só capturas posteriores usam o novo destino.

Itens concluídos mostram o nome da pasta abaixo do nome do arquivo. O popup mostra até 10 linhas recentes. Use **Open dosya** para ver a lista completa de arquivos, em vez de depender dessa lista reduzida de atividades.

## Resultado esperado

O caminho de navegação do destino mostra o espaço de trabalho e a pasta escolhidos. Uma nova captura de amostra é concluída nesse local exato. Qualquer item capturado antes da mudança continua tendo como destino a pasta registrada anteriormente.

## Resolva uma pasta ausente ou inutilizável

**Uma pasta recém-criada não aparece.** Se foi criada pelo seletor, feche e reabra o seletor após concluir a criação. Para pastas criadas em outro app, a árvore em cache da extensão pode valer por até uma hora.

**O botão de mais não cria a pasta.** Confirme que sua função permite criar pastas. O servidor recusa funções sem essa capacidade com **You don't have permission to create folders**. Um proprietário ou administrador pode conceder a permissão ou criar o destino para você.

**A linha de teste mostra You don't have upload permission in this workspace.** Ver a pasta não dá permissão de enviar arquivos. Peça a permissão a um administrador do espaço de trabalho ou escolha um espaço de trabalho onde sua função já a tenha.

**O envio informa Destination folder not found.** A pasta escolhida foi excluída, ficou oculta da sua função ou indisponível por outro motivo. Volte a **Saving to**, escolha uma pasta existente e faça uma nova captura. Tentar de novo pela linha antiga ainda usa o destino registrado nela.

**A lista fica vazia após conectar.** Confira o e-mail da conta e se ela pertence a um espaço de trabalho comum. Uma conta só com Vault não tem destino disponível para a extensão.

## Guias relacionados

- [Salve imagens, texto e capturas de tela pelo navegador](/extension/save-from-browser)
- [Recupere um destino ausente na extensão](/extension/extension-destination-missing)
- [Envie arquivos e pastas](/uploading/files-and-folders)
