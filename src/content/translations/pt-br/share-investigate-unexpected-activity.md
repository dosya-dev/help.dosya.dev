---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Investigue atividade inesperada em link de compartilhamento",
  "summary": "Preserve os eventos mais recentes, interprete corretamente os dados do visitante anônimo e de país, revogue o link e confira se o acesso foi contido.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "investigar atividade inesperada no compartilhamento",
    "detalhes das análises de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Registros inesperados nas análises podem comprovar que um link foi aberto ou baixado, mas não por quem. Preserve os registros visíveis e revogue antes de investigar a atribuição por outros meios.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: registrar controles do link e eventos, revogar a URL permanentemente e confirmar Link revoked numa janela privada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Registre primeiro a atividade disponível dentro dos limites de privacidade. Depois contenha o token exato e confira a resposta de revogação permanente. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o link por **Compartilhado** → **Meus**. Confirme a URL, a regra de acesso, o estado da senha, a validade e a configuração de **Downloads** em **Controles do link**.
2. Escolha o período relevante de 7, 30 ou 90 dias e filtre os eventos mais recentes por **Aberturas** ou **Downloads**. Registre a data e a hora, o identificador opaco do visitante, o aparelho e o país ou **Desconhecido**.
3. Em links restritos, compare separadamente as linhas de destinatários **Verificado**. Um email verificado comprova acesso à caixa de entrada, mas nenhuma linha individual pode ser atribuída àquela pessoa.
4. Anote os limites: a tabela carrega os 25 eventos mais recentes, visitas repetidas não somam primeiros acessos, visitantes públicos são anônimos e o alcance pode ser truncado após 5.000 visitantes distintos.
5. Escolha **Revogar**, confirme **Revogar link** e preserve a data e a hora de **Revogado**. A revogação é permanente, encerra a URL imediatamente e mantém as análises.
6. Teste a URL numa janela privada para ver **Link revoked**. Contate os destinatários desejados separadamente. Se o conteúdo ou a URL for abusivo, o controle **Report abuse** da página pública abre um formulário já preenchido com aquela URL.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Visão geral da atividade com acessos e eventos de download de destinatários." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use a visão geral para preservar horário, identificador do visitante, disponibilidade de localização e aparelho antes de revogar permanentemente a URL afetada. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A URL suspeita fica permanentemente encerrada, os eventos disponíveis continuam nas análises e qualquer conclusão sobre a atribuição se limita aos dados registrados pelo dosya.

**É possível mudar a senha no editor do celular, mas revogar é a resposta decisiva quando continuar acessando é inaceitável.**
**Outros links ativos para o mesmo conteúdo exigem revisão separada.**

## Guias relacionados

- [Leia as análises de compartilhamento](/sharing/analytics)
- [Leia a atividade do link](/sharing/link-activity)
