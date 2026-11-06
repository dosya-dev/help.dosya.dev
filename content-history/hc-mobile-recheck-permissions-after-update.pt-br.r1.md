---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira as permissões do celular após atualizar o sistema",
  "summary": "Confira as permissões de fotos e notificações após atualizar o celular. Reabra as telas afetadas e diferencie uma recusa do sistema das configurações do dosya.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx e testes de permissões. Nenhuma configuração do aparelho nem estado em produção foi alterado.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "conferir permissões do celular após atualização",
    "configuração e permissões no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Atualizar o app ou o sistema operacional não concede novos acessos automaticamente. Confira a tela do recurso e as configurações do aparelho se o backup ou o push mudar após uma atualização.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Revisão de permissões no celular após atualizar: acesso às fotos, entrega de notificações e canal de distribuição do Android." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Reabra cada recurso para que o dosya leia de novo o estado do sistema operacional após atualizar. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Ajustes** no dosya e anote a **Versão** no rodapé. Versões Android diretas também podem mostrar **A versão X está disponível**. As versões de lojas dependem da atualização pela própria loja.
2. Abra **Backup**. A tela relê a permissão de fotos sempre que volta ao foco. **Permitir acesso às fotos** indica que não há permissão utilizável. **Acesso limitado às fotos** indica que só as mídias selecionadas podem ser examinadas.
3. Se necessário, toque na linha correspondente da lista de atenção. O acesso limitado abre as configurações do sistema. A primeira solicitação de permissão começa pelo fluxo de explicação do dosya.
4. Volte ao Backup e aguarde a atualização das contagens de cobertura. Remover a permissão pode deixar o total da biblioteca indisponível, sem excluir cópias na nuvem.
5. Abra **Ajustes → Notificações** e confira **No app** e **Notificações push**. Compare com a permissão de notificações do sistema e, no Android, com o canal **Notificações**.
6. Desative e reative o push só se precisar corrigir o registro. Isso tenta cancelar e refazer o registro do aparelho atual e pode mostrar a solicitação do sistema, se ele ainda permitir perguntar.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidade do dosya para celular para conferir a plataforma instalada e o canal de atualização." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comece a recuperar as permissões conferindo qual versão compatível está instalada. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A permissão de fotos pode ser total, limitada às fotos selecionadas ou negada. A permissão de push vale para o aparelho, enquanto o canal de entrega do dosya é salvo para a conta conectada. Reinstalar redefine as solicitações de permissão e configurações locais do app, mas também pode remover tokens, cache, envios na fila e configurações de backup do celular.

## Resultado esperado

O Backup informa corretamente o acesso atual às fotos. O push reflete tanto o controle da conta quanto a autorização do sistema. Esta revisão não altera arquivos já na nuvem nem notificações registradas antes.

## Solução de problemas

**Ao voltar das configurações, aparece o estado antigo das fotos.** Saia da aba Backup e reabra-a para atualizar o estado exibido ao voltar ao foco. Se o sistema ainda indicar acesso limitado, adicione as fotos ausentes ou escolha acesso total ali.

**O push continua sem alertar.** Teste primeiro a caixa de entrada. Se houver uma linha, confira modo de foco, alertas e som, importância do canal Android, uso de aparelho físico e registro. Se não houver, confira No app e o grupo do evento.

**A atualização veio de outro canal Android.** As versões Play e diretas têm assinaturas incompatíveis. Não tente instalar uma sobre a outra. Só troque de canal após concluir os envios e aceitar a redefinição dos dados locais causada pela desinstalação.

## Guias relacionados

- [Confira a versão atual para celular](/account/mobile-install)
- [Reveja todas as permissões após atualizar](/account/mobile-permissions)
