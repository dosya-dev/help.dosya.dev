---
{
  "articleId": "hc-download-clean-up-local-copy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover um arquivo baixado de um computador compartilhado",
  "summary": "Exclua arquivos baixados, cópias extraídas e rastros no navegador de um computador compartilhado, preservando o original na nuvem do dosya.",
  "category": "uploading",
  "articleSlug": "download-clean-up-local-copy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/web/src/components/layout/profile-menu.tsx e apps/web/src/lib/logout.ts para o funcionamento de download e saída da dosya. Remover arquivos locais e usar Trash ou Recycle Bin são ações do sistema operacional, identificadas como tal. Conferido que os downloads da dosya criam dados locais separados e que excluir localmente não chama uma rota de exclusão na nuvem. A captura de tela existente de arquivo único foi inspecionada. Nenhum recurso visual foi alterado.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-sessions"
  ],
  "keywords": [
    "remover arquivo baixado de computador compartilhado",
    "excluir cópia local após download da nuvem",
    "limpeza de computador compartilhado",
    "limpar arquivos baixados",
    "privacidade de download do dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "e95acfa449f1ee588646d9751e7be1a2ae5eeee6d027c240908df6a5b8d8311b"
}
---
Baixar um arquivo da nuvem cria uma cópia separada no computador. Remover essa cópia local não exclui o original no dosya. Antes de sair de um computador compartilhado ou público, confira o arquivo baixado, o conteúdo extraído de arquivos compactados e a sessão conectada do navegador.

## Antes de começar

- Prefira um dispositivo pessoal confiável para arquivos confidenciais. Um computador público pode ter gerenciamento ou monitoramento que você não consegue verificar.
- Anote o destino de download do navegador. A maioria dos navegadores usa **Downloads**, mas pode pedir outra pasta ou lembrar um local diferente.
- Baixe só o item necessário. Selecionar vários arquivos do dosya pode criar um arquivo compactado ZIP e deixar tanto ele quanto as cópias extraídas no computador.
- Se o computador pertencer a outra pessoa ou organização, siga a política de retenção e exclusão segura dela.

## Passos: baixar e identificar a cópia local

1. No dosya, abra **Arquivos** no espaço de trabalho correto.
2. Abra o menu de três pontos ou clique com o botão direito no arquivo e selecione **Baixar**.
3. Aguarde o navegador informar que o download terminou. Um nome na lista de downloads não prova que o arquivo completo está disponível antes de a transferência terminar.
4. Abra a pasta do arquivo pela lista de downloads do navegador. Confira nome, extensão, tamanho e data e hora da alteração para saber exatamente qual item local remover.
5. Se for um ZIP, anote o nome dele e a pasta em que o extrair.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Página Files da dosya com o menu de contexto de um PDF de exemplo aberto e Download visível abaixo de View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A ação <strong>Download</strong> da dosya cria uma cópia local. Remover essa cópia depois não remove o arquivo da nuvem. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Remover os dados baixados

1. Feche o arquivo baixado no navegador, app de prévia, editor de documentos ou reprodutor de mídia. Um app aberto pode manter o arquivo bloqueado.
2. Exclua o arquivo baixado da pasta em que está. Se extraiu um arquivo compactado, exclua o ZIP original e a pasta extraída, a menos que tenha autorização para manter algum deles.
3. Confira todos os **destinos de download** que usou deliberadamente, como Desktop, Documents, uma unidade USB ou uma pasta temporária de trabalho.
4. Esvazie **Trash** no macOS ou **Recycle Bin** no Windows se a política do dispositivo permitir. Mover um item para lá é reversível e não elimina a cópia local imediatamente.
5. Remova o registro da lista de downloads do navegador se não quiser deixar o nome visível para a próxima pessoa. Isso só limpa um registro do navegador, sem tocar na cópia em disco.
6. Abra o menu da conta e escolha **Sair**. Feche todas as abas do dosya para a próxima pessoa não voltar a uma página autenticada pelo histórico.
7. Se usou um perfil normal do navegador em um dispositivo que não controla, limpe os cookies e dados do site do dosya nas configurações de privacidade do navegador. Isso desconecta o perfil, mas não apaga os arquivos baixados.

## Resultado esperado

Reabra a pasta em que estava o download e busque o nome exato do arquivo no computador. Confira se o arquivo, o arquivo compactado ZIP correspondente e qualquer pasta extraída foram removidos. Confira também Trash ou Recycle Bin. Depois, abra o dosya em um dispositivo confiável e confirme que o original na nuvem continua no espaço de trabalho desejado.

Dependendo do navegador, uma janela privada pode descartar a sessão quando todas as janelas privadas fecharem. Isso não remove automaticamente arquivos salvos em Downloads, outra pasta ou unidade conectada.

## Limites e detalhes importantes

- Limpar o histórico de downloads do navegador é diferente de excluir o arquivo baixado.
- Sair do dosya encerra o acesso nesse navegador, mas não remove arquivos já salvos no computador.
- Esvaziar Trash ou Recycle Bin não pode ser desfeito com a restauração normal. Backups, cópias instantâneas ou sistemas de monitoramento de dispositivos gerenciados podem reter outras cópias fora do seu controle.
- Se baixou um arquivo em uma pasta local sincronizada, outro serviço de armazenamento já pode tê-lo copiado. Remova-o também pelo fluxo de trabalho aprovado desse serviço.
- Não use a ação **Excluir** do dosya nesta tarefa. Ela altera o item na nuvem e pode afetar colaboradores.

## Solução de problemas

**O arquivo não é excluído.** Feche os apps e as abas do navegador que o usam, aguarde qualquer extração ou verificação de vírus terminar e tente de novo. Se o dispositivo informar que outro processo controla o arquivo, peça ajuda ao administrador em vez de instalar software de limpeza.

**Não encontro o arquivo baixado.** Abra o painel de downloads do navegador e use **Show in folder** ou equivalente. Confira também o local de download configurado e busque o nome exato do arquivo.

**Removi o registro do navegador, mas o arquivo ainda abre.** O registro e o arquivo em disco são separados. Encontre o arquivo no Finder ou File Explorer, exclua-o lá e esvazie Trash ou Recycle Bin se necessário.

**O nome ainda aparece nos itens recentes.** Feche o app que abriu o arquivo e limpe o registro recente nesse app se a política permitir. O atalho nos itens recentes é separado do arquivo baixado.

**O arquivo foi salvo em uma pasta sincronizada.** Siga o fluxo de trabalho de remoção e retenção do serviço na conta que recebeu a cópia. Excluir só a representação local no computador compartilhado pode deixar a cópia remota intacta.

**Excluí o original do dosya sem querer.** Pare de alterar as cópias locais e use o fluxo de trabalho de recuperação da lixeira do dosya o quanto antes.

## Guias relacionados

- [Baixar um ou vários arquivos](/uploading/download-files)
- [Conferir um arquivo compactado baixado](/uploading/verify-downloaded-archive)
- [Revisar e revogar sessões da conta](/account/sessions)
