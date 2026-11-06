---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra uma notificação no espaço de trabalho correto",
  "summary": "Abra notificações com segurança quando houver vários espaços de trabalho. Confira o contexto ativo e resolva mudanças na participação como membro ou na visibilidade do recurso.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts e testes de troca de espaço de trabalho. Nenhum recurso em produção foi aberto.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir notificação no espaço de trabalho correto",
    "diagnóstico de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
O histórico de notificações pertence à conta. Arquivos, equipes, compartilhamentos e permissões pertencem a cada espaço de trabalho. Confirme o contexto antes de agir quando houver nomes repetidos entre espaços.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho do recurso da notificação: conta, espaço de trabalho ativo, participação atual e rota compatível no celular." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Avisos da conta ainda exigem o contexto correto de espaço de trabalho para abrir um recurso. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Confira o e-mail da conta conectada em Ajustes ou Perfil antes de abrir o aviso.
2. Leia o título e o texto da notificação para achar o nome do espaço de trabalho ou recurso. A caixa não é filtrada pelo espaço mostrado no cabeçalho.
3. Toque no nome do espaço e escolha a entrada esperada em **Seus espaços**. O celular mostra **Trocando de espaço** por dois segundos enquanto as consultas são atualizadas.
4. Volte à notificação e abra a ação compatível ou o destino da linha.
5. Compare o nome do arquivo, da equipe ou do compartilhamento com o espaço selecionado antes de editar, baixar ou dispensar um aviso específico do recurso.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil do dosya como referência para relacionar uma notificação da conta ao vínculo no espaço de trabalho." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A identidade e o espaço de trabalho precisam corresponder antes de agir sobre um recurso vinculado. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

As rotas do celular convertem `/files/:id` na tela do arquivo e aceitam Arquivos, Shares, Equipes, Meus espaços, Perfil, Notificações e a raiz do Vault. A rota em si não concede acesso. As APIs do destino conferem participação atual, restrição a pastas, bloqueios, regras de itens ocultos e permissões da função.

Escolher o mesmo espaço de trabalho não faz nada nem mostra a tela de transição. Sem espaço ativo salvo, o app exibe e salva o primeiro vínculo como membro retornado. Essa alternativa pode ser errada para uma notificação de outro espaço. Confira o nome.

## Resultado esperado

O recurso abre na conta e no espaço de trabalho desejados, ou o acesso é negado sem expor conteúdo de um espaço ao qual você não tem acesso.

## Solução de problemas

**A notificação abre uma lista de arquivos diferente.** Confira o cabeçalho do espaço de trabalho. Linhas da caixa da conta podem se referir a outro vínculo de membro, diferente do ativo.

**O espaço de trabalho não aparece.** Sua participação pode ter terminado ou a conta atual pode estar errada. Confira **Meus espaços** antes de pedir outro convite.

**A rota abre, mas o item está indisponível.** Após a criação da notificação, o item pode ter sido movido, enviado à lixeira, ocultado, bloqueado ou apagado definitivamente. Peça a um proprietário atual do espaço de trabalho que confira o estado.

## Guias relacionados

- [Confira as configurações de avisos entre espaços de trabalho](/account/notification-preferences)
- [Resolva diferenças de espaço de trabalho nas notificações](/troubleshooting/notifications)
