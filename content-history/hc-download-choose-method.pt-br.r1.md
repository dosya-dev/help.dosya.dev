---
{
  "articleId": "hc-download-choose-method",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher entre download direto e arquivo compactado ZIP",
  "summary": "Baixe um arquivo da nuvem diretamente ou reúna pastas e itens selecionados em um ou mais arquivos compactados ZIP em fluxo, dentro dos limites do dosya.",
  "category": "uploading",
  "articleSlug": "download-choose-method",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/lib/archive-download.test.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/pages/api/files/download-archive.access.unit.test.ts, apps/api/src/pages/api/files/download-archive.get.unit.test.ts, apps/api/src/pages/api/files/download-archive.repo.unit.test.ts, apps/api/src/lib/archive-stream.ts e apps/api/src/lib/archive-stream.unit.test.ts. Conferidos os controles de download direto e Baixar ZIP, o fluxo dos arquivos compactados, os limites de divisão de requisições e do servidor, a filtragem silenciosa de entradas inacessíveis, a resposta 404 normal quando todas são inacessíveis e os avisos de ausência exclusivos de falhas de leitura de objetos. A captura atual do menu de arquivo foi inspecionada. O mapa genérico do fluxo de trabalho foi removido, sem ser apresentado como interface do produto. Verificação pontual do código em 2026-10-23: conferido que a visibilidade de Baixar no menu em apps/web/src/pages/files.tsx depende de download_files, mas apps/api/src/pages/api/files/[id]/download.ts recusa separadamente alvos só para visualização ou inacessíveis. A distinção entre ação ausente e ação visível recusada foi conferida. Mantida a data da revisão integral original. Não foi feito download em produção.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-folder-download-troubleshoot",
    "hc-download-clean-up-local-copy"
  ],
  "keywords": [
    "download direto de arquivo",
    "baixar arquivo compactado ZIP",
    "baixar pasta da nuvem",
    "download em lote da nuvem",
    "limite de arquivo compactado ZIP",
    "dosya Baixar ZIP"
  ],
  "sourceRevision": 6,
  "sourceHash": "b8c54a2263b0aecba2d37f5146670593141dab3091e6ea5cef09028f583ff954"
}
---
Use **Baixar** em um arquivo para obter o conteúdo e o nome atuais sem um arquivo compactado. Use a ação de download de uma pasta ou selecione vários itens e escolha **Baixar ZIP** para reunir tudo preservando a estrutura de pastas. Uma seleção grande pode chegar em vários arquivos ZIP.

## Passos

### Escolher o método adequado

| O que você precisa | Ação | O que chega |
| --- | --- | --- |
| Um arquivo atual | Abra o menu do arquivo e escolha **Baixar** | O próprio arquivo, com o nome atual |
| Uma pasta | Abra o menu da pasta e escolha a ação de download | Um ZIP com o conteúdo acessível da pasta |
| Vários arquivos ou pastas selecionados | Marque suas caixas de seleção e escolha **Baixar ZIP** | Um ou mais arquivos ZIP em fluxo |
| Uma versão antiga de arquivo | Abra o histórico de versões e baixe a versão desejada | A versão histórica escolhida, fora deste fluxo de trabalho de Arquivos |

Selecionar um único arquivo pela caixa de seleção e escolher **Baixar ZIP** ainda solicita um arquivo compactado. Abra o menu de três pontos ou clique com o botão direito no arquivo para baixá-lo diretamente.

### Antes de baixar

- Abra **Arquivos** no espaço de trabalho ao qual o conteúdo pertence.
- Confirme que sua função tem permissão para baixar. O dosya oculta os controles normais de download sem `download_files`.
- Confira o armazenamento livre do dispositivo e o local de download configurado no navegador.
- Revise a seleção de vários itens antes de iniciar. O servidor inclui os descendentes que você pode baixar de cada pasta. Uma linha selecionada pode representar milhares de arquivos.
- Mantenha os arquivos na nuvem até conferir o resultado local. Baixar cria uma cópia local, sem remover o item armazenado.

### Baixar um arquivo diretamente

1. Encontre o arquivo em **Arquivos** e confira o espaço de trabalho ativo e o caminho de navegação.
2. Abra o menu de três pontos ou clique com o botão direito na linha do arquivo e encontre **Baixar**.
3. Escolha **Baixar** para esse arquivo.
4. Siga o processo de salvamento do navegador. Ele pode pedir um local ou salvar na pasta Downloads configurada.
5. Abra o resultado e compare nome e tamanho em bytes com o item da nuvem.

O download direto dispensa extrair o ZIP e é a opção mais clara para um arquivo. O navegador define o local final no dispositivo. O dosya não salva o resultado em outra pasta na nuvem.

### Baixar uma pasta ou seleção como ZIP

1. Em **Arquivos**, marque as linhas desejadas e confira a quantidade de itens no primeiro nível na barra de seleção antes de escolher **Baixar ZIP**.
2. Escolha **Baixar ZIP**.
3. Para uma requisição de arquivo compactado, o dosya informa **O navegador está preparando seu ZIP.**
4. Se precisar dividir a seleção, o dosya informa **Itens demais para um único arquivo. Serão preparados _N_ arquivos ZIP.** Só permita vários downloads se a quantidade corresponder ao que você solicitou.
5. Aguarde todos os arquivos compactados anunciados, abra cada ZIP e compare sua árvore de pastas com a seleção.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Menu de linha em Files da dosya aberto para annual-report.pdf, com a ação direta Download visível." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O menu da linha de <strong>annual-report.pdf</strong> mostra <strong>Download</strong>, que retorna o próprio arquivo. Feche o menu e marque as caixas de seleção só quando quiser um pacote ZIP. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Limites de arquivos compactados e divisão

- O app web inclui no máximo 300 IDs selecionados por requisição de arquivo compactado.
- Um clique pode iniciar no máximo 20 downloads separados. Se a seleção exigir mais, a página informa quantas partes seriam necessárias e pede para selecionar menos itens.
- Cada ZIP gerado pelo servidor pode conter no máximo 10.000 entradas e 5 GiB de dados de origem. Uma pasta pode ultrapassar qualquer limite após contar os descendentes.
- Os ZIPs chegam ao navegador como um fluxo. A preparação não cria uma segunda cópia armazenada no seu espaço de trabalho do dosya.
- As entradas usam o modo sem compressão, em vez de comprimir a mídia de novo. Não presuma que o ZIP será muito menor que os arquivos de origem.

Se uma parte falhar, tente de novo com um grupo menor em vez de reiniciar toda a seleção. Uma única pasta selecionada ainda pode ultrapassar o limite por arquivo compactado. Abra-a e baixe subpastas ou grupos menores de arquivos.

## Resultado esperado

Para um download direto de arquivo, confira o nome local, o tamanho e o app que o abre. Para um arquivo compactado, confira todas as partes ZIP, extraia em uma pasta temporária e compare a lista de entradas e os caminhos com todos os itens desejados que você pode baixar.

Uma entrada de texto **MISSING -** indica que o item passou pela filtragem de acesso, mas seu objeto não pôde ser lido do armazenamento durante o fluxo ZIP. Itens ocultos, bloqueados ou inacessíveis são filtrados antes de criar as entradas. Podem faltar em um ZIP concluído sem aviso **MISSING -**. Guarde o arquivo compactado com esse aviso e tente baixar diretamente o arquivo indicado. Se o download direto também falhar, contate o suporte.

## Solução de problemas

**Baixar não aparece no menu.** Confira se a função tem permissão para baixar e se você está na tela de Arquivos ativos. A ação Baixar pode estar visível, mas isso não garante que a requisição passe nas verificações de bloqueio, ocultação, função e pastas superiores. Um arquivo só para visualização pode mostrar a ação e recusar o download. Peça a um proprietário ou administrador para conferir a função e o estado do item.

**A requisição ZIP mostra `Too many files to archive at once (max 10000)`.** Divida a pasta ou seleção em grupos com menos entradas após expandir as pastas.

**O navegador mostra `Archive too large (max 5 GiB)`.** Selecione menos dados de origem no total. O limite se aplica a cada requisição ZIP, não ao tamanho após a compressão.

**A requisição retorna `No items found`.** Não restou item para baixar após as verificações atuais de acesso, ou os IDs selecionados estão desatualizados. Confira o espaço de trabalho e a seleção. Peça ao proprietário para conferir os estados de ocultação e bloqueio configurados. Uma seleção só de itens inacessíveis normalmente recebe essa resposta 404, sem revelar o estado que a bloqueou.

**Só alguns dos ZIPs anunciados chegaram.** Confira a permissão de downloads automáticos e a lista de downloads do navegador. Tente de novo só o grupo que faltou, com menos itens selecionados.

**O arquivo compactado ZIP abre, mas falta um item desejado.** Compare a lista de entradas com a seleção. Um item inacessível pode ser filtrado enquanto os permitidos geram um ZIP concluído sem aviso **MISSING -**. Já um aviso **MISSING -** visível indica falha de leitura do objeto após as verificações de acesso.

## Guias relacionados

- [Baixar um ou vários arquivos da nuvem](/uploading/download-files)
- [Conferir um arquivo compactado baixado](/uploading/verify-downloaded-archive)
- [Resolver problemas ao baixar uma pasta](/uploading/folder-download-troubleshoot)
- [Remover uma cópia baixada de um computador compartilhado](/uploading/download-clean-up-local-copy)
- [Confirmar o espaço de trabalho e a pasta de envio](/uploading/upload-confirm-workspace)
