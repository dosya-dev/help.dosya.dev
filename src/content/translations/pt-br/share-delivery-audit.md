---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira a entrega de um arquivo sensível",
  "summary": "Confira o público, a senha, a validade, as regras de download, a verificação de destinatários, as evidências de eventos e o estado final de revogação de um compartilhamento sensível.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente na lista de compartilhamentos, nas análises, na rota de revogação, na resolução pública e nos testes de autorização: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts e apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Nenhuma entrega ativa em produção foi alterada.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "auditoria de entrega",
    "compartilhamento sensível",
    "revisão de acesso ao link",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
Conferir uma entrega relaciona os controles atuais de um link às evidências mantidas pelo dosya. Isso pode mostrar que um email foi verificado para um compartilhamento restrito e que houve acessos ou downloads. Não prova quem usou o aparelho nem recupera cópias já baixadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Fluxo de conferência de entrega sensível: identidade do link, restrições de destinatários, segurança, limites dos eventos e revogação definitiva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Baseie a conferência em um link, separe configuração de eventos observados e só encerre o acesso quando as evidências e a decisão de negócio justificarem. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Compartilhado → Meus** no navegador e localize a entrega exata. Confira o nome do arquivo, a região, a validade e o status. Anote os totais de visualizações e downloads acumulados desde a criação do link na célula **Acessos**. Com nomes parecidos, guarde a rota `/shared/{link_id}` ou a URL mostrada como identificador da auditoria.
2. Selecione a linha e confira o item, o criador e o tempo desde a criação no cabeçalho. Veja se a URL é **Aberto a qualquer pessoa com a URL** ou **Restrito aos endereços convidados: N**. Para conteúdo confidencial, um link público não identifica o público, mesmo com senha enviada separadamente.
3. Leia **Controles do link**. Registre o horário de encerramento ou a validade, o estado de **Senha**, o modo de **Acesso** e o valor de **Downloads**. **Só leitura** indica que a interface do destinatário não permite download. **Permitido** permite. As análises não mostram o limite configurado, os downloads restantes nem o total acumulado desde a criação do link anotado em **Compartilhado**.
4. Num compartilhamento restrito, compare **Convidados** com os emails aprovados. **Verificado** significa que um código de uso único desse email foi confirmado ao menos uma vez antes de permitir o recebimento de bytes. **Não aberto** indica que não há verificação salva. Não garante entrega nem leitura do convite por email.
5. Em **Acessos ao longo do tempo**, escolha **7d**, **30d** ou **90d**. O gráfico mostra primeiros acessos e downloads diários nesse período. Não use o gráfico no lugar dos totais acumulados desde a criação do link em **Compartilhado**. Primeiros acessos são deduplicados, e o intervalo não filtra os outros painéis de análises.
6. Confira **Registro de acessos**. Ele mostra os mais recentes primeiro e retorna até 25 linhas. **Exibindo X de Y eventos** indica se há evidências mais antigas fora da tela. Guarde o horário, o evento **Aberto** ou **Baixado**, o identificador opaco de oito caracteres do visitante, a disponibilidade de país e a identificação interpretada do aparelho necessários à sua anotação privada.
7. Separe verificação de destinatários de eventos. O banco não associa um email convidado a uma linha de visualização ou download. Nenhum evento individual prova qual destinatário agiu. Links públicos identificam ainda menos: o alcance distinto deriva de um hash de IP não reversível.
8. Compare anomalias com vencimento, regras de download e horário esperado do destinatário. O país pode faltar em tráfego antigo ou sem localização. Um hash que reaparece não soma outro primeiro acesso. O resumo de países cobre só as linhas de acesso carregadas. Registre esses limites junto de qualquer conclusão.
9. Se a entrega deve continuar disponível, mantenha o link e anote o status atual. Para encerrar, selecione **Revogar**, abra **Revogar este link?** e leia a confirmação. Quem tem o link perde acesso ao confirmar. O registro de acessos é mantido e o aviso informa: **Isso não pode ser desfeito.**
10. Confirme com **Revogar link**. O sucesso informa **Link revogado — O link de compartilhamento não funciona mais.** A URL pública passa a retornar `410 Gone`. As análises continuam disponíveis a revisores autorizados. Revogar não recupera arquivos já salvos nos aparelhos dos destinatários.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Visão das evidências de entrega para comparar verificação de destinatários, eventos anônimos, controles atuais e histórico mantido após revogar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Registre os limites das evidências junto ao resultado. A verificação identifica um email, mas linhas individuais de acesso e download continuam anônimas. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Funções e falhas

O revisor precisa ser membro e respeitar a subárvore de pastas atribuída. **view_own_shares** cobre um link criado pelo membro. **view_all_shares** cobre a entrega de outro membro. Um item oculto ou removido retorna **Share link not found** ou **Associated resource not found**, sem revelar conteúdo inacessível.

A revogação segue as mesmas regras de escopo e autoria do link e também exige permissão de compartilhamento. Uma requisição recusada pode informar **You don't have permission to revoke this share link**. Se falhar na interface, o dosya mostra **Erro ao revogar.** e a mensagem da API ou **Não foi possível revogar o link.** Reabra as análises antes de tentar de novo para não confundir um botão desatualizado com uma ação concluída.

## Resultado esperado

A conferência identifica a entrega exata, registra os controles e as evidências com seus limites e deixa claro se o link está ativo, vencido ou revogado. Se o link for revogado, o acesso do destinatário termina definitivamente. Linhas anteriores do registro ficam disponíveis à revisão autorizada.

## Guias relacionados

- [Veja as análises do link de compartilhamento](/sharing/analytics)
- [Use destinatários específicos](/sharing/named-recipients)
- [Confira eventos de download](/sharing/share-review-download-events)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
