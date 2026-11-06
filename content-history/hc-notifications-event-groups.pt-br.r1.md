---
{
  "articleId": "hc-notifications-event-groups",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha quais grupos de eventos enviam notificações",
  "summary": "Configure os 14 grupos de notificações, duas opções de alto volume que exigem ativação explícita, padrões por canal e eventos obrigatórios em uma página de configurações da conta.",
  "category": "account",
  "articleSlug": "notifications-event-groups",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 com apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/pages/api/me/notifications.ts e apps/web/src/pages/profile/notifications.tsx. Nenhum evento em produção foi gerado e nenhuma preferência de usuário foi gravada.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "grupos de eventos de notificações",
    "configurações de entrega de notificações",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc3a09c2e896ee3d7d07f4e5d8d6f6f3924405ecb38608880bce6ff860eefbef"
}
---
O dosya organiza cerca de 100 tipos específicos de notificação em 14 controles. Assim, eventos relacionados da conta usam uma preferência comum. A página mostra os rótulos atuais e os valores efetivos do servidor. Cada clique salva só a chave alterada.

<figure class="help-screenshot"><a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp" alt="Seleção de grupo de eventos com categoria principal, nota de envio obrigatório e opções internas de atividade de arquivos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os controles dos grupos definem eventos relacionados. As duas opções de alto volume de File activity exigem adesão própria. <a href="/screenshots/notifications-event-groups-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Os 14 grupos

- **Security and sign-in**: logins, tentativas recusadas e mudanças de senha, e-mail e verificação em duas etapas.
- **Account**: exclusão de conta ou espaço de trabalho, mudanças de proprietário e configurações do espaço.
- **Team and permissions**: convites, participação como membro, funções e mudanças de permissões.
- **Billing and storage**: pagamentos, planos, renovações e limites de armazenamento.
- **File activity**: envios, exclusão, versões e bloqueios em arquivos seus.
- **Share links**: visualizações, downloads e validade de links.
- **File requests**: envios recebidos e prazos próximos.
- **Comments**: novos comentários e respostas em seus arquivos.
- **Sync and backup**: falhas, aparelhos parados, conflitos e backup do celular.
- **Imports and transfers**: importações da nuvem, downloads por URL e problemas de conexão.
- **Integrations and API**: chaves de API, credenciais S3 e funcionamento de webhooks.
- **Support and legal**: respostas a chamados, direitos autorais e ações de moderação.
- **Product updates**: recursos, melhorias e dicas.
- **System**: manutenção agendada e incidentes do serviço.

Todos os grupos são elegíveis para entrega no app por padrão. E-mail começa ativo para segurança, conta, equipe, cobrança, solicitações, sincronização, suporte e sistema. Push começa ativo para segurança, cobrança, sincronização, suporte e sistema. O catálogo do evento pode permitir menos canais. Os três controles gerais de **Canais de notificação** podem bloquear um meio globalmente.

## Opções de alto volume

Dois tipos de **File activity** ficam desativados até serem escolhidos individualmente:

- **Uploads to your workspace** envia no máximo um resumo de pasta por hora quando outras pessoas adicionam arquivos.
- **Daily activity summary** envia uma mensagem pela manhã contando as renomeações e movimentações do dia anterior.

Os controles internos ficam indisponíveis enquanto **File activity** está desativado. Reativar o grupo não ativa nenhuma das duas opções sem você escolher.

## Passos

1. Abra **Perfil → Notificações** e aguarde os grupos fornecidos pelo servidor aparecerem.
2. Leia a descrição e a nota em itálico sobre envio obrigatório da categoria que quer mudar, se houver.
3. Mude o controle do grupo. A interface atualiza na hora enquanto uma requisição com uma só chave salva o valor.
4. Para **File activity**, ative o grupo antes de escolher qualquer opção interna.
5. Recarregue a página e confirme os valores efetivos retornados pela API da conta.
6. Gere um evento inofensivo na categoria escolhida e confira que a entrega ocorre apenas por canais permitidos e ativos.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil para conferir a quem pertencem as escolhas de grupos de eventos antes de mudar os controles das categorias." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Esses controles são preferências do usuário, independentes do plano do espaço de trabalho e da função do membro. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Envios obrigatórios e falhas ao salvar

**Sempre ativo** substitui o controle quando todas as entradas do grupo no catálogo são obrigatórias. Quando só algumas são, as opcionais seguem sua escolha. A página avisa que certas mensagens não podem ser desativadas. E-mails obrigatórios são enviados mesmo com o grupo ou canal E-mail desativado. As mensagens obrigatórias por push e no app ainda respeitam o controle geral do canal.

Se o servidor se recusar a salvar, o dosya restaura o estado anterior e mostra **Erro ao salvar**. Quando a conexão voltar, tente só a linha afetada. Mudar uma categoria não exclui registros existentes da caixa de entrada. Toda preferência salva pode ser revertida depois.

## Resultado esperado

Os valores do grupo e das opções internas escolhidos permanecem após atualizar. Novas atividades opcionais seguem os filtros de grupo, tipo, catálogo e canal. O comportamento obrigatório continua indicado corretamente ao lado da categoria afetada.

## Guias relacionados

- [Configure as preferências de notificação](/account/notification-preferences)
- [Gerencie as notificações por e-mail](/account/email-notifications)
- [Confira as notificações de segurança](/account/security-notifications)
