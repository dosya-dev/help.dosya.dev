---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher o espaço de trabalho e a pasta corretos antes de enviar",
  "summary": "Mude para o espaço de trabalho desejado no dosya, escolha uma pasta na nuvem que permita gravação e verifique um envio de teste concluído antes de enviar arquivos importantes.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/access/scope.ts. Foram verificados a transição de dois segundos entre espaços de trabalho, as rotas do espaço ativo, os rótulos Envios e Enviar arquivos, o destino Raiz, os controles de busca e criação de pastas, as verificações access_upload e upload_files, a restrição a pastas, as recusas exatas de permissão, as ações de conclusão e o destino de envios por grupo. A captura de tela existente do destino foi examinada e continua correta.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "escolher espaço de trabalho para envio à nuvem",
    "selecionar pasta de destino do envio",
    "enviar arquivos ao espaço de trabalho correto",
    "envio na raiz no nível superior",
    "envio para pasta de armazenamento na nuvem",
    "destino de envios do dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Cada envio fica vinculado ao espaço de trabalho ativo quando seu item é criado na fila. Escolha o espaço de trabalho antes de selecionar arquivos. Depois, defina **Pasta** em **Opções de envio**. Uma pasta com o mesmo nome em outro espaço de trabalho é um destino diferente.

## Antes de começar

- Entre com a conta que pertence ao espaço de trabalho de destino.
- Se outra pessoa indicou o destino, peça ao proprietário os nomes exatos do espaço de trabalho e do caminho da pasta.
- Prepare um arquivo pequeno, sem dados confidenciais e com nome fácil de identificar, como `destination-check-2026-10-14.txt`.
- Confirme que sua função permite abrir **Envios** e adicionar bytes. São permissões distintas: `access_upload` dá acesso à página e `upload_files` permite a transferência.

## Etapas

### Mudar para o espaço de trabalho desejado

1. Leia o nome do espaço de trabalho no topo da barra lateral esquerda.
2. Abra o seletor e escolha o espaço de trabalho desejado.
3. O dosya mostra **Trocando de espaço** por pelo menos dois segundos e abre o painel desse espaço de trabalho.
4. Leia novamente o nome na barra lateral. Os dados de **Arquivos**, **Envios**, **Compartilhado**, **Equipe** e das configurações do espaço de trabalho agora pertencem a esse espaço ativo.
5. Se o espaço de trabalho não aparecer, confira o e-mail conectado e se o convite foi aceito. Peça ao proprietário que confirme sua participação, em vez de enviar para um espaço de trabalho com nome parecido.

A troca leva você para fora da página do espaço de trabalho anterior. Reabra **Envios** após a transição, em vez de confiar em um controle de destino antigo que ficou em outra aba.

### Selecionar a pasta de destino

1. Escolha **Envios** na barra lateral. O título da página é **Enviar arquivos**.
2. Em **Opções de envio**, encontre o controle **Pasta** antes de adicionar arquivos.
3. **Raiz (nível superior)** é o nível superior disponível para esse membro no espaço de trabalho ativo. Um membro restrito a uma pasta é direcionado à pasta de acesso restrito atribuída e não pode gravar na raiz irrestrita do espaço de trabalho.
4. Abra o controle de pasta. O título e a ação de confirmação da janela são **Selecionar pasta**.
5. Navegue pela árvore de pastas ou use **Buscar pastas…**. Os resultados incluem o caminho, o que ajuda a distinguir nomes repetidos.
6. Selecione a pasta desejada e escolha **Selecionar pasta**. O dosya mostra **Enviando para cá** e informa que novos arquivos irão para a pasta selecionada.
7. Se tiver autorização para criar pastas, use **Criar pasta na raiz** ou **Criar pasta em “_name_”**, digite o nome e escolha **Criar**. Quando dá certo, aparece **Pasta criada**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Página Upload files do dosya com opções de envio de arquivos e pastas e o controle de destino definido como Root top level." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Confira o controle <strong>Folder</strong> antes de selecionar os arquivos de origem. <strong>Root (top level)</strong> pertence ao espaço de trabalho cujo nome aparece na barra lateral. <a href="/screenshots/upload-destination-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

### Confirmar o destino com um arquivo

1. Com o espaço de trabalho e a pasta visíveis, escolha **Escolher arquivos** e adicione o arquivo de teste sem dados sensíveis.
2. Acompanhe a linha na **Fila de envios**. O estado **Na fila** ou uma porcentagem não confirma que a cópia foi armazenada.
3. Aguarde **Concluído**.
4. Escolha **Ver arquivo** para abrir o resultado ou **Abrir local de destino** para abrir a pasta que o contém.
5. Compare nome e tamanho exatos do arquivo. Volte a **Envios** e selecione de novo o mesmo destino para a transferência importante.

Arquivos escolhidos na visualização de um grupo ainda vão para uma pasta real. Se o cabeçalho disser que irão para o nível superior e serão adicionados a um grupo, confira tanto o local na nuvem quanto a presença no grupo.

## Regras de permissão e pasta

- Quem tem uma função sem `access_upload` não tem acesso à rota Envios nem vê seu item na barra lateral.
- Quem tem uma função com acesso à página, mas não tem `upload_files`, vê **Esta função não permite enviar arquivos** e **Fale com um proprietário ou administrador do espaço de trabalho para adicionar arquivos aqui.**
- O servidor pode retornar **You don't have access to the upload page** ou **You don't have upload permission in this workspace** se a função mudou após o carregamento da interface.
- Um membro restrito a uma pasta recebe **This folder is outside the folder you're confined to** se uma requisição indicar um destino fora da subárvore atribuída.
- Uma pasta oculta, excluída ou de outro espaço de trabalho não é um destino válido. Um bloqueio completo retorna o estado bloqueado da pasta em vez de gravar dentro dela.
- As regras do espaço de trabalho para armazenamento, tamanho de arquivo, extensão, armazenamento por membro e envios simultâneos continuam valendo após escolher o destino.

## Se você selecionou o lugar errado

Não comece outra cópia sem saber se a primeira terminou. Use **Ver arquivo** ou **Abrir local de destino** da linha da fila, ou busque em **Arquivos** no espaço de trabalho registrado nela. Mova o item concluído se sua função permitir. Caso contrário, peça ao proprietário ou administrador que o mova. Excluir a primeira cópia antes de verificar a correção pode remover a única transferência bem-sucedida.

## Resultado esperado

A linha de teste chega a **Concluído**, e o arquivo aparece uma só vez na pasta e no espaço de trabalho desejados. A transferência importante começa com esse mesmo destino confirmado. Cada linha concluída pode ser aberta em seu local registrado.

## Solução de problemas

**O espaço de trabalho ativo está errado após a troca.** Espere **Trocando de espaço** terminar e leia o nome na barra lateral. Feche abas desatualizadas se for fácil confundir dois espaços de trabalho.

**A busca de pastas não encontra resultados.** Confirme o espaço de trabalho ativo e a grafia. Sua função pode estar restrita a outra subárvore, ou a pasta pode estar oculta, movida ou excluída.

**Não é possível criar a pasta.** Sua função pode não ter permissão para criar pastas, a pasta superior pode estar bloqueada ou o nome pode coincidir com o de um item já existente nessa pasta. Escolha um destino existente que permita gravação ou peça a um administrador que o crie.

**O arquivo concluído não está onde esperado.** Confira **Raiz (nível superior)**, o espaço de trabalho da linha da fila e **Abrir local de destino** antes de enviar novamente. A primeira cópia pode estar válida em outra pasta.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Alternar entre espaços de trabalho com segurança](/account/switch-workspaces)
- [Resolver um envio bloqueado pelo destino](/uploading/upload-destination-locked)
- [Verificar um envio de amostra](/uploading/upload-test-one-file)
- [Escolher entre download direto e arquivo compactado ZIP](/uploading/download-choose-method)
