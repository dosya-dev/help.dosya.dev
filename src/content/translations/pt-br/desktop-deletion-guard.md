---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteja-se contra exclusões inesperadas em massa",
  "summary": "Confira uma exclusão em massa pausada, escolha se as cópias na nuvem ficam ou vão à lixeira e recupere com segurança a sincronização no computador após falhas de permissão ou rede.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx e apps/desktop/src/main/sync/sync-engine-refusals.test.ts. O comportamento em produção não foi testado, e nenhuma ação em produção foi realizada.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "computador proteção contra exclusão em massa",
    "sincronização avançada no computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
O dosya pausa uma vinculação de pastas quando um desaparecimento local parece resultar de uma pasta ilegível ou desconectada, não de exclusão intencional. A proteção só atua se a vinculação monitora mais de 10 arquivos e um lote do monitor de arquivos removeria mais de 5 arquivos e, ao mesmo tempo, mais da metade de todos os arquivos monitorados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Proteção contra exclusão em massa na sincronização no computador compara árvore local ausente às decisões Keep the cloud copies e Delete from the cloud too." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examine o par de sincronização indicado e os caminhos de exemplo antes de decidir o que acontece com as cópias na nuvem. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Reconecte uma unidade externa, remonte um volume de rede ou restaure a pasta local movida antes de decidir.
- Abra **Sincronização** e identifique a vinculação pelo nome da pasta na nuvem e pelo caminho local. O aviso inclui até cinco caminhos ausentes de exemplo e a contagem restante.
- Impeça outras ferramentas de alterar a mesma estrutura local até a vinculação estar funcionando bem.
- Excluir um item enviado por você exige **delete_own_files**. Excluir um item de outro membro exige **delete_any_file**. Um lote misto pode ser concluído só em parte. A proteção faz parte da sincronização no computador nas versões compatíveis de Windows, macOS e Linux, sem exigir direitos de uso separados no plano.

## Etapas

1. Encontre o aviso que começa com **dosya paused this folder: _N_ files disappeared locally.**
2. Compare a pasta na nuvem, o caminho local, os nomes de exemplo e a contagem total exibidos com os dados do aparelho. Se a unidade foi desconectada ou a pasta movida sem querer, restaure primeiro o caminho.
3. Escolha **Manter as cópias na nuvem** se o desaparecimento local foi acidental ou incerto. O dosya limpa o lote de exclusão retido sem mudar o servidor, reinicia o monitor de arquivos e faz uma nova varredura completa.
4. Escolha **Excluir também da nuvem** só se todos os desaparecimentos listados foram intencionais. O botão muda para **Excluindo...** enquanto o dosya envia os IDs retidos num único lote na nuvem.
5. Confira o aviso temporário de resultado e a atividade de sincronização. Uma exclusão completa mostra **_N_ arquivos excluídos da nuvem**. Manter mostra **Cópias na nuvem mantidas**.
6. Se o resultado parcial do servidor excluiu menos objetos que o solicitado, use o registro de atividade para identificar a diferença. O dosya mantém as linhas restantes monitoradas, sem informar sucesso indevidamente.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Visão verificada de Sync Activity no computador para confirmar que o par protegido retomou após uma decisão de exclusão." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Após decidir, confirme que o par afetado retoma e registra o resultado real do servidor. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que cada escolha muda

**Manter as cópias na nuvem** não exclui dados do servidor. Uma nova varredura reconcilia as cópias ainda na nuvem conforme o modo de sincronização da vinculação. Elas podem voltar ao computador onde downloads estiverem ativos.

**Excluir também da nuvem** move os arquivos aceitos da nuvem para a lixeira da nuvem. Isso muda o armazenamento compartilhado e pode afetar todos os aparelhos que sincronizam a pasta. Só há recuperação enquanto a política de retenção da lixeira mantém os arquivos. A proteção no computador não reverte a eliminação permanente nem recupera itens expirados na lixeira.

Enquanto a pergunta está aberta, o monitor de arquivos fica parado, e a vinculação informa **needs-confirmation**. Há só um lote de exclusão retido por vinculação. Alterações não relacionadas aguardam a varredura completa após a decisão.

## Solução de problemas

- **No delete permission** ou outro 403 restaura o mesmo lote de exclusão retido. Peça ao proprietário ou administrador do espaço de trabalho a permissão de exclusão correta e tente novamente.
- **session expired** significa entrar na conta novamente antes de confirmar. Os arquivos pendentes continuam retidos.
- Uma recusa por limite de requisições pede outra tentativa em um minuto. O app não descarta a pergunta nem afirma que a exclusão aconteceu.
- **Não foi possível aplicar. Tente novamente.** mantém a vinculação pausada. Corrija a conexão e use a pergunta existente, em vez de recriar a vinculação de pastas.
- Uma verificação que não consegue ler a pasta pode informar que arquivos **were not deleted this time** e que o dosya tentará após a próxima verificação sem erros. Repare primeiro o acesso ao caminho.

## Resultado esperado

A vinculação escolhida só retoma depois de manter ou processar com sucesso o lote de exclusão retido. Manter preserva arquivos no servidor. Confirmar manda à lixeira só os IDs aceitos pelo servidor. Recusas mantêm a retenção e os registros monitorados para permitir a recuperação sem perda silenciosa de dados.

## Guias relacionados

- [Diagnostique a sincronização](/desktop/sync-issues)
- [Modos de sincronização](/desktop/sync-modes)
