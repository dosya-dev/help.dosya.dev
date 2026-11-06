---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconectar uma conta de importação da nuvem",
  "summary": "Remova uma conta da nuvem vinculada sem confundir a remoção do token com desfazer a importação. Antes, conclua ou cancele as tarefas de transferência ativas para protegê-las.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. O comportamento de “Desconectar uma conta de importação da nuvem” em produção não foi testado. Esta revisão aguarda publicação. Correção pontual do texto original conferida em 2026-10-23 com base em apps/api/src/pages/api/cloud/accounts/[id].ts e apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. A remoção da conta vinculada e a exclusão em cascata das tarefas e dos itens foram qualificadas explicitamente como estado final de uma desconexão bem-sucedida. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma ação foi feita em produção.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "desconectar Google Drive",
    "desconectar OneDrive",
    "desconectar Dropbox",
    "remover conta da nuvem",
    "revogar acesso de importação",
    "contas conectadas",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
A ação **Desconectar** remove uma identidade vinculada do provedor imediatamente, sem diálogo de confirmação. Como as tarefas de importação estão vinculadas a essa conta com exclusão em cascata, conclua ou cancele o trabalho ativo antes de usá-la.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas para desconectar uma conta de importação da nuvem: procurar uma importação ativa pelo e-mail, concluir ou cancelar a tarefa e aguardar o aviso final, escolher Disconnect uma vez e esperar com o controle desativado, exigir Account disconnected e confirmar que a linha sumiu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Procure uma importação ativa vinculada ao e-mail da conta” e termina com “Exija Account disconnected e confirme que a linha da conta sumiu”. <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Confira em **Arquivos** e na página do provedor se há um cartão de importação ativa associado ao e-mail da conta a remover.
2. Deixe a tarefa terminar ou escolha **Cancelar** no cartão de progresso e aguarde o aviso **Importação cancelada**.
3. Abra **Configurações → Integrações**, encontre o grupo Google Drive, OneDrive ou Dropbox e confira o e-mail completo.
4. Escolha **Desconectar** na linha uma vez. Durante a requisição, o controle mostra um indicador de carregamento e fica desativado.
5. Exija o aviso de sucesso **Conta desconectada** com **A conta foi removida.** e confirme que a linha sumiu.
6. Abra um arquivo já importado. Depois, acesse separadamente as configurações de segurança do provedor se também quiser revogar ali a autorização do app dosya.

Se a exclusão falhar, o dosya mostra **Não foi possível desconectar** com a mensagem da API ou **Não foi possível desconectar a conta.** O servidor retorna **Account not found** para um ID desatualizado ou de outra pessoa. Após uma desconexão bem-sucedida, os arquivos concluídos ficam como objetos normais do dosya. A conta vinculada, os registros de suas tarefas de importação e os registros de itens não concluídos são removidos.

## Resultado esperado

O e-mail da conta escolhida no provedor não aparece em Configurações nem na página do provedor. As cópias existentes continuam legíveis, e a próxima tentativa de importar exige reconectar uma conta.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Acompanhar uma importação](/integrations/import-progress)
- [Importar do Google Drive](/integrations/google-drive)
- [Revisar sessões ativas no dosya](/account/sessions)
