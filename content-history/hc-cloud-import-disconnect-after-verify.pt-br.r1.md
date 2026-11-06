---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconectar uma conta da nuvem após a verificação",
  "summary": "Confira o resultado importado antes de remover o acesso ao provedor. Depois, desconecte com segurança, preservando as cópias completas no dosya e o armazenamento que ocupam.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql. O comportamento de “Desconectar uma conta da nuvem após a verificação” em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "desconectar importação da nuvem após conferir",
    "verificação do resultado da importação da nuvem",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Desconecte só após a tarefa emitir um aviso final e você abrir uma amostra representativa dos arquivos. Excluir uma conta conectada também exclui em cascata os registros das tarefas de importação da nuvem. Você perde o registro no servidor e todo trabalho não concluído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas para desconectar uma conta da nuvem após conferir: aguardar um resultado final da importação, nunca desconectar uma transferência ativa, conferir nomes de pastas, contagens de itens e um arquivo antes de desconectar, abrir Settings e conferir o e-mail exato da conta do provedor, reabrir a cópia verificada no dosya após remover a conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Aguarde um resultado final da importação, nunca desconecte uma transferência ativa” e termina com “Reabra a cópia verificada no dosya após remover a conta”. <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Aguarde **Importação concluída**, **Não foi possível importar** ou **Importação cancelada**. Não desconecte enquanto o cartão de progresso ainda mostrar **Preparing import** ou **Importing**.
2. Abra a raiz do espaço de trabalho da importação da nuvem. Compare as pastas esperadas no nível superior, os nomes dos arquivos e o conteúdo de um arquivo com a origem no provedor.
3. Resolva itens ausentes, falhas por nomes duplicados e recusas por política antes de remover a conta do provedor necessária para consultá-los de novo.
4. Abra **Configurações → Integrações**, localize o grupo do provedor e confira o e-mail exato da conta usada na importação.
5. Escolha **Desconectar** nessa linha e aguarde **Conta desconectada — A conta foi removida.**
6. Volte a Arquivos e reabra a amostra conferida para confirmar que a cópia no dosya continua independente da conexão com o provedor.

Desconectar por iniciativa do usuário exclui a conta e os tokens salvos no dosya, sem enviar uma notificação de desconexão involuntária. Isso não exclui arquivos concluídos, não libera o armazenamento que ocupam nem remove a autorização do app no painel de segurança do próprio provedor. Reconecte depois se precisar importar de novo.

## Resultado esperado

O e-mail escolhido some de **Contas conectadas**, não é mais possível navegar por essa linha e os arquivos já concluídos no dosya continuam podendo ser abertos. O histórico das tarefas antigas de importação deixa de estar disponível após excluir a linha da conta.

## Guias relacionados

- [Acompanhar o progresso da importação](/integrations/import-progress)
- [Verificar a estrutura das pastas](/integrations/cloud-import-verify-folders)
