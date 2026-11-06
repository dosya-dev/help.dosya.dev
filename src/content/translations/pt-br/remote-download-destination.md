---
{
  "articleId": "hc-remote-download-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher uma pasta para um download por URL",
  "summary": "Escolha Início ou uma pasta permitida no espaço de trabalho ativo, confirme o resultado do seletor antes de baixar e encontre o arquivo concluído nesse destino.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Escolher uma pasta para um download por URL” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/ingest/register.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "destino do download por URL",
    "operações de download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
Um download por URL é enviado ao espaço de trabalho ativo, para **Início** ou uma pasta fora da Lixeira escolhida em **Baixar na pasta**. O destino fica fixado na tarefa quando a ação **Baixar arquivo** tem sucesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para escolher a pasta de um download por URL: antes de preencher, mude para o espaço de trabalho que receberá os bytes e confirme que deve ser o proprietário deles. Use Choose folder, selecione o destino e confira seu nome ao lado do campo de URL. Compare o espaço e a pasta selecionada, envie só quando ambos estiverem corretos. Abra o destino após Done e compare o tamanho armazenado em bytes com a origem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como escolher uma pasta para download por URL: de “Antes de preencher, mude para o espaço de trabalho que receberá os bytes e confirme que deve ser o proprietário deles.”, passa por “Use Choose folder, selecione o destino e confira seu nome ao lado do campo de URL.” e “Compare o espaço e a pasta selecionada, envie só quando ambos estiverem corretos.” e termina em “Abra o destino após Done e compare o tamanho armazenado em bytes com a origem.”. <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Sua função no espaço de trabalho precisa permitir enviar arquivos. Um membro restrito a uma pasta fica automaticamente limitado a essa subárvore. Para esse membro, selecionar **Início** usa sua pasta de acesso restrito, em vez da raiz literal do espaço de trabalho.

Trocar de espaço de trabalho após selecionar uma pasta pode deixar um nome de pasta desatualizado no formulário. A API recusa essa combinação com **Folder not found in this workspace**. Selecione o destino de novo após cada troca de espaço.

## Etapas

1. Mude para o espaço de trabalho que deve ser o proprietário dos bytes baixados antes de abrir **Integrações → Download remoto**.
2. Escolha o botão de pasta, inicialmente **Início**, e use a janela **Baixar na pasta** para navegar apenas pela árvore permitida.
3. Marque a pasta desejada e escolha **Selecionar**. Confirme que seu nome substitui **Início** ao lado do campo de URL.
4. Cole a URL HTTPS direta do arquivo, confira tanto o espaço de trabalho ativo quanto a pasta exibida e escolha **Baixar arquivo**.
5. Exija **Download iniciado** e anote o nome do arquivo e o total de bytes da linha na fila. Você pode fechar a página enquanto o servidor continua baixando.
6. Após o indicador mostrar **Concluído**, abra a pasta escolhida e confira o tamanho salvo em bytes. Se o nome já existia, procure o sufixo numérico, como `report (2).pdf`.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para escolher uma pasta para download por URL: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para escolher uma pasta para download por URL: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O arquivo concluído é registrado na pasta definida no envio da tarefa. Um arquivo de mesmo nome é preservado, e o importado recebe um sufixo em vez de virar uma nova versão. Políticas de envio, cota de armazenamento e bloqueios de backup continuam valendo para essa entrada de arquivos pelo servidor.

Se uma pasta foi movida, enviada à Lixeira ou pertence a outro espaço de trabalho, selecione um destino atual e crie uma nova tarefa. Não é possível mudar o destino da tarefa existente após enviá-la.

## Guias relacionados

- [Baixar um arquivo por URL](/integrations/remote-download)
- [Entender os limites de armazenamento](/uploading/storage-usage)
