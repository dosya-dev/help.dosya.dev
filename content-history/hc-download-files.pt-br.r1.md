---
{
  "articleId": "hc-download-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um ou vários arquivos",
  "summary": "Baixe um arquivo da nuvem diretamente ou selecione arquivos e pastas para receber um ou mais arquivos compactados ZIP em fluxo, com limites claros de tamanho e entradas.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts e apps/api/src/lib/download-guard.ts. Conferidos os rótulos exatos Baixar e Baixar ZIP, a visibilidade por download_files, os comportamentos de download direto e arquivo compactado em fluxo, os blocos de 300 IDs por requisição, o limite de 20 downloads do cliente e os limites de 10.000 entradas e 5 GiB por arquivo compactado no servidor. As capturas de tela existentes foram conferidas com os controles atuais. Nenhum recurso visual foi alterado.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "baixar arquivo",
    "baixar vários arquivos",
    "Baixar ZIP",
    "download de pasta",
    "download pelo navegador",
    "download em lote",
    "permissão para baixar"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
Abra **Arquivos** no espaço de trabalho desejado. Um arquivo é baixado diretamente com o nome atual. Uma pasta ou seleção de vários itens gera um ou mais arquivos compactados ZIP em fluxo. Uma seleção muito grande pode ser dividida em vários arquivos ZIP.

## Antes de começar

- Selecione o espaço de trabalho que contém os arquivos. A busca em Arquivos, as pastas e a seleção valem para o espaço ativo.
- Confirme que sua função tem a permissão `download_files`. O dosya oculta os controles de download sem ela.
- Garanta espaço livre suficiente no disco local. A capacidade de armazenamento do dosya controla envios. O navegador e o dispositivo definem onde salvar o download.
- Confira os arquivos e versões que deseja manter. Baixar uma versão antiga pelo histórico é uma ação separada de baixar o arquivo atual em Arquivos.
- Use exemplos inofensivos para testar os avisos do navegador, principalmente em um dispositivo compartilhado.

## Passos: baixar um arquivo

1. Abra **Arquivos** e navegue ou busque o arquivo.
2. Confira o espaço de trabalho e a pasta ativos na barra lateral e no caminho de navegação.
3. Abra o menu de três pontos ou clique com o botão direito na linha do arquivo para encontrar **Baixar**.
4. Escolha **Baixar**. O navegador abre a resposta direta do dosya em uma nova aba e assume o download ao receber o anexo.
5. Siga o aviso de download do navegador. Dependendo das configurações, ele pode pedir um destino ou salvar diretamente na pasta Downloads configurada.
6. Abra o resultado local e compare nome e tamanho com o item da nuvem. Para um **download** importante, use uma soma de verificação publicada ou sua própria verificação de integridade.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Página Files da dosya com o menu de contexto do PDF annual-report aberto e Download visível abaixo de View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Clique com o botão direito no arquivo ou use o menu de três pontos e escolha <strong>Download</strong>. O espaço de trabalho, os nomes e o conteúdo mostrados são exemplos locais descartáveis. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Passos: baixar vários arquivos ou pastas

1. Em Arquivos, marque a caixa ao lado de cada arquivo ou pasta desejado. A barra de seleção mostra a quantidade de itens.
2. Revise os nomes antes de continuar. A preparação inclui os descendentes que você pode baixar de cada pasta selecionada.
3. Escolha **Baixar ZIP**.
4. Leia a confirmação. Para um arquivo compactado, aparece **O navegador está preparando seu ZIP.** Se a seleção for dividida, aparece **Itens demais para um único arquivo. Serão preparados _N_ arquivos ZIP.**
5. Permita vários downloads se o navegador pedir e você tiver escolhido a seleção grande. Não desative proteções do navegador para uma página desconhecida.
6. Aguarde todos os arquivos compactados anunciados, abra cada resultado de **Baixar ZIP** e compare o conteúdo com os itens selecionados.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Página Files da dosya com dois arquivos selecionados e Download ZIP visível na barra de seleção em lote." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A barra de seleção mostra <strong>2 selected</strong>. Escolha <strong>Download ZIP</strong> para receber os arquivos selecionados como arquivo compactado em fluxo. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

Um arquivo é baixado com seu nome atual, ou os arquivos e pastas selecionados chegam em um ou mais arquivos compactados ZIP. Os arquivos locais abrem e correspondem aos nomes e tamanhos esperados.

O local de salvamento do navegador não é uma pasta do dosya. Mover ou excluir a cópia local baixada não altera o arquivo na nuvem. Baixar não remove o original do dosya.

Em um dispositivo compartilhado, siga [a lista de limpeza da cópia local](/uploading/download-clean-up-local-copy) depois de conferir o download.

## Limites e funcionamento das permissões

- Cada arquivo compactado preparado pelo servidor tem limite de 10.000 entradas e 5 GiB de dados de origem. Uma pasta selecionada pode ultrapassar qualquer limite mesmo aparecendo em uma linha.
- O app web inclui no máximo 300 IDs selecionados por requisição e inicia até 20 downloads por clique. Uma pasta pode ser expandida após a requisição, então as partes divididas ainda precisam respeitar os limites do servidor.
- O dosya transmite os bytes do arquivo compactado ao navegador, sem carregar o ZIP completo na memória da página. O navegador escolhe o nome e o destino locais finais.
- O navegador pode pedir autorização para vários downloads. Negar pode deixar só parte da seleção de vários ZIPs no dispositivo.
- Uma função sem permissão para baixar não recebe a ação Baixar. Um arquivo em **Só leitura** pode permitir prévia e recusar o download.
- Itens ocultos, inacessíveis ou bloqueados seguem suas próprias regras de acesso. Confira o conteúdo do arquivo compactado, sem presumir que incluiu tudo que outra pessoa vê.
- Arquivos em **Excluídos** usam os controles de restauração ou exclusão permanente, não o menu Baixar dos arquivos ativos.

## Solução de problemas

**Baixar não aparece.** Confira se o arquivo está na tela de Arquivos ativos e se sua função tem permissão para baixar. Peça a um proprietário ou administrador para revisar a função e as restrições da pasta. O acesso só para visualização impede o download de propósito, mantendo a prévia quando disponível.

**Nada aparece depois de Baixar.** Confira o indicador de download, a permissão de pop-ups ou downloads automáticos, o local de salvamento configurado e o espaço livre do dispositivo. Busque o nome exato na pasta Downloads antes de iniciar outra cópia.

**Chegaram menos ZIPs que o anunciado.** Uma parte posterior pode ter excedido um limite de arquivo compactado ou não ter iniciado. O dosya informa quantas partes começaram quando consegue detectar a falha. Selecione menos itens e tente de novo só o grupo que faltou.

**O arquivo compactado é grande demais ou tem entradas demais.** Mantenha cada arquivo compactado abaixo de 5 GiB e 10.000 entradas. Abra uma pasta grande e baixe subpastas ou seleções menores de arquivos.

**O arquivo local não abre.** Compare o tamanho com o do arquivo no dosya e baixe mais uma vez em uma conexão estável. Guarde as duas cópias até saber se o problema é um download incompleto ou o próprio formato de origem.

**O navegador salva sem perguntar.** Mude a configuração de local de download do navegador se quiser um aviso. O dosya envia o arquivo. O navegador define como salvá-lo localmente.

## Perguntas frequentes

### Posso baixar vários arquivos juntos?

Sim. Marque as caixas de seleção e escolha **Baixar ZIP**. Se a seleção for muito grande, o app pode gerar vários ZIPs ou pedir que você selecione menos itens.

### Posso baixar uma pasta inteira?

Sim. Abra o menu da pasta e escolha Baixar ou inclua-a em uma seleção de vários itens. O resultado é um ZIP com o conteúdo da pasta que você pode baixar.

### Por que o navegador não salva o download?

Confira o indicador de download, as permissões de pop-ups e vários downloads, o local de salvamento e o armazenamento livre do dispositivo. A ausência da ação Baixar indica regras de acesso do dosya. Se clicou e nenhum arquivo foi salvo, geralmente é preciso conferir o navegador.

## Guias relacionados

- [Navegar no app web](/account/navigate-web-app)
- [Resolver lentidão no envio ou download](/troubleshooting/slow-transfer)
- [Entender o uso do armazenamento e recusas por cota](/uploading/storage-usage)
- [Enviar arquivos grandes com armazenamento disponível](/uploading/large-files)
