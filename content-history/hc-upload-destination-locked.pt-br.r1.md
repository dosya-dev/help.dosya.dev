---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver um envio bloqueado pelo destino",
  "summary": "Confira o bloqueio do destino e as restrições da função. Escolha uma pasta que permita gravação e decida como reiniciar o envio afetado.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão do código em 2026-10-14 com base em apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts e testes locais específicos. O mapa de fluxo de trabalho nas duas versões ilustra os caminhos de recuperação do bloqueio confirmados pelo código, com detalhes fictícios de arquivos.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "destino do envio bloqueado",
    "permissão de envio negada",
    "pasta na nuvem que permite gravação",
    "acesso à pasta para envio",
    "armazenamento na nuvem do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Um envio não pode adicionar conteúdo sob um **bloqueio completo** na pasta de destino ou em qualquer pasta superior. O app web mostra o código `folder_locked` do servidor como **Esta pasta está bloqueada. Digite a senha dela para abrir.** O bloqueio **Só leitura** controla downloads e, por si só, não impede um novo envio.

A linha com falha mantém o espaço de trabalho e a pasta escolhidos na criação. **Repetir** usa esse mesmo destino. Mudar **Opções de envio → Pasta** só afeta os arquivos adicionados depois. Decida entre destravar o caminho original e criar uma nova linha para outra pasta que permita gravação.

## Antes de começar

- Mantenha o arquivo original disponível nesta aba. Após recarregar, uma linha com falha não permite repetir o envio até você selecionar o original novamente.
- Confirme o espaço de trabalho ativo e expanda a lista de envios ou abra **Envios → Fila de envios**.
- Leia a mensagem inteira antes de mudar o acesso. **Destination folder not found**, **This folder is outside the folder you're confined to** e erros de permissão da função exigem soluções diferentes.

## Etapas: resolver um envio bloqueado pelo destino

1. Localize o nome do arquivo com falha e anote o destino da linha. Não remova a linha antes de registrar o erro.
2. Abra **Arquivos** e navegue até essa pasta. Se uma pasta superior tiver bloqueio completo, a página mostra um campo de senha e **Destravar**. O acesso concedido assim dura **uma hora** para sua conta.
3. Digite a senha da pasta. Destravar a pasta na sessão de outro membro não a destrava na sua. Uma concessão de acesso expirada precisa ser renovada.
4. Volte à linha de envio existente e selecione **Repetir** enquanto a aba ainda tiver os bytes do original. Se o desbloqueio der certo, a linha pode manter seu destino original.
5. Se não for adequado destravar essa área, abra **Envios**, escolha um destino permitido em **Opções de envio → Pasta** e selecione o original novamente. Isso cria outra linha na fila.
6. Aguarde **Concluído**, escolha **Abrir em Arquivos** e confira pasta final, nome e tamanho do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas para recuperar um envio bloqueado pelo destino: registrar a pasta da falha, destravar a pasta superior protegida ou escolher outro destino que permita gravação, decidir como repetir e verificar o arquivo concluído." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Registre a pasta afetada, destrave a pasta superior protegida ou escolha um destino que permita gravação. Depois, verifique o arquivo concluído em Arquivos. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Nota de segurança.** O novo destino já pode conter um arquivo com o mesmo nome. O dosya pode tratar o envio de um arquivo com o mesmo nome como outra versão. Confira o destino antes de iniciar a nova linha.

## Resultado esperado

A linha desejada chega a **Concluído** em uma pasta onde sua conta pode gravar. A outra linha com falha pode ser removida após você verificar o resultado armazenado. Remover o histórico da fila não exclui um arquivo da nuvem.

## Limites e detalhes importantes

- Um bloqueio completo na pasta bloqueia toda a subárvore, inclusive pastas filhas que não têm bloqueio próprio. Destravar a pasta superior correspondente para sua conta libera envios até expirar a concessão de acesso de uma hora.
- Uma pasta inexistente ou oculta retorna intencionalmente **Destination folder not found**. Peça a um administrador que confirme o caminho, em vez de tentar adivinhar se existe uma pasta oculta.
- Membros restritos a uma pasta só podem enviar dentro da raiz atribuída. A recusa exata é **This folder is outside the folder you're confined to**.
- Abrir a página de envio exige **Acessar envios**. Enviar um arquivo exige **Enviar arquivos**. A página mostra **Esta função não permite enviar arquivos** se faltar essa última permissão.
- Mudar um bloqueio exige a permissão de bloqueio da função. Um membro que só conhece a senha pode destravar a pasta temporariamente sem remover o bloqueio configurado.

## Solução de problemas

**A pasta abre, mas Repetir ainda indica bloqueio.** Confirme que destravou a pasta superior bloqueada com a mesma conta da linha de envio. Se houver mais de uma pasta superior protegida, abra cada pasta necessária antes de repetir.

**Repetir retorna o mesmo erro de destino.** A linha ainda aponta para a pasta original. Remova-a, selecione um destino que permita gravação em **Opções de envio** e adicione o arquivo original como um novo envio.

**A linha permaneceu após atualizar, mas Repetir está desativado.** O navegador não tem mais os bytes locais. Se a linha estiver **Interrompido**, use **Retomar** e selecione de novo o arquivo com o mesmo nome e tamanho em bytes. Caso contrário, remova a linha e crie outra.

**O erro diz Destination folder not found.** A pasta foi excluída, está oculta para sua função ou não pode mais ser acessada. Escolha uma pasta visível. Repetir não corrige essa referência.

**A página diz que sua função não permite enviar.** Peça **Enviar arquivos** a quem gerencia as funções. Mudar para uma pasta destravada não contorna uma permissão do espaço de trabalho.

## Guias relacionados

- [Resolver problemas de envio](/troubleshooting/failed-upload)
- [Bloquear uma pasta com senha](/files/lock-folder)
- [Restringir um membro do espaço de trabalho a uma pasta](/workspaces/folder-access)
