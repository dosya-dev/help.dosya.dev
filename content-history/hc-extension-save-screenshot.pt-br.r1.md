---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve no dosya uma captura de tela da área visível da página",
  "summary": "Capture a área visível da aba ativa em PNG com data e hora. Acompanhe o envio em Recent saves e confira o arquivo concluído na nuvem.",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com apps/extension/src/lib/capture/capture.ts, capture/filename.ts, lib/background/handlers.ts, lib/queue/runner.ts e popup/components/RecentSaves.tsx: captura da aba visível em PNG, nome, limite de 50 MiB, fila de dois envios e estados de conclusão. Só evidências do repositório local. Nenhuma requisição à produção foi feita.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "salvar captura de tela do navegador",
    "captura de tela da área visível da página",
    "enviar captura de tela ao armazenamento na nuvem",
    "captura de tela com Save visible screenshot",
    "captura de tela do navegador em PNG"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot** captura a área exibida na aba ativa do navegador e a envia como PNG. A ação começa na hora, sem etapa de recorte nem prévia na extensão. Organize a página antes de selecionar a ação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="Sequência de captura de tela: organizar a área visível do navegador, acompanhar a linha em Recent saves e abrir o PNG concluído no dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prepare a área visível, acione <strong>Save visible screenshot</strong> e use a linha na fila e o arquivo aberto no dosya como dois pontos de confirmação. <a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Prepare a página

1. Abra a aba de um site comum cuja área visível você precisa capturar. Páginas internas do navegador, lojas de extensões e alguns documentos protegidos podem recusar a captura.
2. Role até a seção desejada aparecer na tela. Uma página longa precisa de capturas separadas para trechos fora da área visível atual.
3. Feche menus, avisos de cookies, painéis da conta ou notificações que não queira registrar. O PNG inclui dados privados visíveis naquele momento.
4. Abra **Save to dosya** e confira o espaço de trabalho e a pasta ao lado de **Saving to**. O novo destino vale para esta captura após você escolhê-lo.

## Etapas: capture e envie a área visível

1. Selecione **Save visible screenshot**. No macOS, pode usar **Command + Shift + S**. Nos demais sistemas, use **Ctrl + Shift + S**.
2. Se houver texto selecionado na página, o atalho salva essa seleção em um arquivo de texto. Limpe a seleção ou use o botão de captura de tela quando precisar de uma imagem.
3. Abra **Recent saves** no popup. Os dados capturados e o registro na fila são armazenados no navegador antes da transferência à nuvem. Fechar o popup não cancela o envio.
4. Aguarde a marca verde. A extensão pode enviar dois arquivos por vez, verifica a cada minuto os itens da fila cuja tentativa já pode ser executada e aumenta automaticamente a espera após falhas temporárias de rede, de dois segundos até cinco minutos.
5. Selecione a linha concluída para abrir o arquivo no dosya. Confira a imagem antes de compartilhar.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com botão escuro Save visible screenshot de captura de tela abaixo do caminho de navegação do destino." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Escolha o controle escuro <strong>Save visible screenshot</strong> após conferir o destino logo acima dele. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Identifique o arquivo resultante

O nome usa o título da página seguido da data e hora locais da captura, como `Studio 2026-10-07 09.05.png`. Caracteres rejeitados por sistemas de arquivos são substituídos. A parte do título sem extensão fica limitada a 200 caracteres. Um título sem letras ou números utilizáveis vira `untitled`.

A linha concluída em Recent saves mostra o nome, o destino e a marca verde. O link do nome abre `app.dosya.dev` com esse arquivo selecionado. **Open dosya**, acima da lista, abre a área geral de arquivos.

Cada captura da extensão tem um limite de 50 MiB (52.428.800 bytes), mas a interface chama o limite de 50 MB. O espaço de trabalho pode impor um limite menor por arquivo, uma política de tipos ou uma cota de armazenamento ou de membro. O nome `.png` armazenado precisa ser permitido nele.

## Resultado esperado

Recent saves contém um PNG com data e hora, o nome da pasta escolhida e a marca verde de conclusão. Abrir a linha mostra a mesma área visível da página que estava na tela ao iniciar a captura.

## Corrija uma captura de tela com falha

**This page cannot be captured.** Mude para uma página web comum e acione de novo. O navegador não expõe abas protegidas às extensões.

**A imagem não inclui o conteúdo abaixo da área visível.** O comando registra uma área visível, sem rolar a página. Vá até o trecho ausente e crie outro PNG.

**A linha diz Waiting for network ou Upload interrupted.** Mantenha o navegador aberto para as tentativas automáticas ou selecione **Retry now** quando a conexão voltar. A recuperação após reiniciar recoloca um envio interrompido na fila, sem criar outra captura intencionalmente.

**O item informa Rate limited.** Mantenha a linha existente. Ela usa a espera indicada pelo servidor ou 30 segundos quando não há indicação.

**Recent saves mostra Signed out.** Reconecte a extensão, confira o e-mail e o destino e use **Retry now** nessa captura mantida.

**O servidor recusa o arquivo.** Leia a mensagem exata na linha. Cota de armazenamento, permissão de envio, disponibilidade do destino, política de `.png` e limites de tamanho do espaço de trabalho são verificações separadas. Corrija a regra indicada antes de tentar de novo.

**A captura contém dados privados.** Exclua o arquivo salvo no dosya e refaça a captura após remover a sobreposição sensível. A captura de tela não permite ocultar conteúdo depois de produzir o PNG.

## Guias relacionados

- [Salve imagens, texto e capturas de tela pelo navegador](/extension/save-from-browser)
- [Escolha o destino da extensão do navegador](/extension/extension-save-folder)
- [Confira um envio quando faltar a confirmação](/extension/extension-save-confirmation-missing)
