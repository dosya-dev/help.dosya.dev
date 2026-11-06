---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher o destino da importação da nuvem",
  "summary": "Confirme onde chegam as importações dos provedores na versão atual, escolha primeiro o espaço de trabalho ativo e confira o destino na raiz antes da transferência.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts. O comportamento de “Escolher o destino da importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "destino da importação",
    "pasta da importação da nuvem",
    "selecionar arquivos para importar",
    "destino do Google Drive",
    "destino do OneDrive",
    "destino do Dropbox",
    "integração de armazenamento na nuvem",
    "ajuda do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
As páginas atuais de configuração do Google Drive, OneDrive e Dropbox enviam `destFolderId=null`. Por isso, o seletor importa para a raiz do espaço de trabalho ativo. O rodapé exibe o rótulo que define o destino: **importing into workspace root**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para escolher o destino da importação da nuvem: trocar para o espaço de trabalho de destino no dosya antes de abrir a importação da nuvem, confirmar participação e permissão para enviar, exigir importing into workspace root no rodapé e, após a conclusão, localizar o item raiz importado no espaço ativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Troque para o espaço de trabalho de destino no dosya antes de abrir a importação da nuvem” e termina com “Após a conclusão, localize o item raiz importado no espaço de trabalho ativo”. <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Troque para o espaço de trabalho que deve receber os arquivos no dosya antes de abrir a página de integração do provedor.
2. Confirme que sua função permite enviar arquivos ali. A API recusa quem não é membro com **Not a member of this workspace** e uma função restrita com **No upload permission**.
3. Escolha **Importar** na conta, selecione um arquivo ou uma pasta que você já conferiu e leia o rodapé antes de enviar.
4. Exija que o rodapé mostre a contagem desejada seguida de **importing into workspace root**. Pare se esperava um seletor de pastas aninhadas.
5. Escolha **Importar** e aguarde **Importação iniciada**, que fixa na tarefa o espaço de trabalho e o destino raiz nulo.
6. Após a conclusão, abra a raiz do espaço de trabalho ativo e localize o arquivo importado no nível superior ou a pasta selecionada.

O componente do diálogo aceita um ID de pasta, e a API verifica se esse destino existe e não está excluído. Mas nenhuma página de provedor disponível envia um ID. Não prometa um destino aninhado com base apenas no suporte do componente em testes. Selecionar uma pasta remota cria ou reutiliza essa pasta na raiz do espaço de trabalho e mapeia seus descendentes abaixo dela.

## Resultado esperado

A importação aparece na raiz do espaço de trabalho ativo. Um arquivo remoto selecionado chega diretamente ali. Uma pasta remota selecionada aparece no nível superior, com a descoberta da subárvore em segundo plano.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar o progresso da importação da nuvem](/integrations/import-progress)
- [Importar do Google Drive](/integrations/google-drive)
- [Organizar arquivos após importar](/files/organize-files)
