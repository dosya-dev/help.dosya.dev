---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Capture as análises de compartilhamento para revisão",
  "summary": "Confira as análises disponíveis de 7, 30 ou 90 dias e capture a tabela visível de 25 eventos, reconhecendo que não há exportação CSV no app web.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. Conferência pontual do código em 2026-10-23 com apps/web/src/pages/share-analytics.tsx e apps/api/src/pages/api/shares/[id]/analytics.ts: não há ação de exportação por link. O título agora descreve registrar ou capturar manualmente os dados visíveis limitados. Instruções do corpo e data original da revisão do artigo completo mantidas. Nenhuma exportação em produção tentada.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "capturar detalhes das análises de compartilhamento",
    "detalhes das análises de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
A página atual de análises do app web não tem controle de CSV nem de exportação. Confira o período, os contadores, o alcance, os destinatários e os 25 eventos mais recentes e preserve os dados visíveis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: abrir as análises do link exato, filtrar os 25 eventos mais recentes, registrar colunas visíveis e capturar a página sem exportar CSV." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Preserve as análises web com período escolhido, limite de linhas e significado de país Desconhecido. O app atual não tem ação de exportação. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Compartilhado** → **Meus**, selecione o link e confirme a URL exata e o status nas análises.
2. Escolha **7d**, **30d** ou **90d**. A linha do tempo mostra primeiros acessos e downloads por dia. Voltar pelo mesmo hash de IP não soma outro primeiro acesso.
3. Use **Tudo**, **Aberturas** ou **Downloads** acima do registro. O filtro só vale para as linhas já carregadas. A página pede os 25 eventos mais recentes e mostra **Exibindo N de total eventos**.
4. Registre as colunas visíveis: **Quando**, **Evento**, **Visitante**, **País** e **Aparelho**. Visitante é um fragmento de oito caracteres de hash irreversível do IP. O valor **Desconhecido** em País cobre os casos de localização ausente na borda e de linhas antigas, anteriores ao registro de país.
5. Capture a página pelas ferramentas de impressão ou captura de tela do navegador se precisar de um registro para revisão. O app web atual não tem ação **Export** nem oferece CSV ou download de análises.
6. Anote o período escolhido, o horário da captura, a quantidade de linhas carregadas e o total de eventos. Não sugira que os países visíveis abrangem eventos além dos 25 carregados.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Visão geral da atividade com linhas de acesso e download usadas na captura para revisão." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Capture a visão geral com período e frase **Exibindo N de total eventos**, pois o app web não tem botão de exportação. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Você tem uma captura com escopo claro das análises que o app web mostra, com o período e o limite de linhas, sem afirmar que houve uma exportação.

**O alcance agrupa aparelhos e navegadores de até 5.000 linhas de visitantes distintos e indica truncamento.**
**Eventos de links restritos não podem ser atribuídos a destinatários individuais.**

## Guias relacionados

- [Leia as análises de compartilhamento](/sharing/analytics)
- [Leia a atividade do link](/sharing/link-activity)
