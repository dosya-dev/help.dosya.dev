---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Investigar uma recompensa por indicação que não apareceu",
  "summary": "Confira o status público da indicação, os requisitos de sete dias e 50 MiB, a contabilização diária e o máximo de 25 GB para investigar uma recompensa ausente.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts e apps/cron/src/index.ts. O comportamento em produção de “Investigue uma recompensa por indicação que não apareceu” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "recompensa por indicação ausente",
    "indicação pendente",
    "bônus não creditado",
    "resolver problemas de indicação",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
Recompensas por indicação dependem da atribuição na criação da conta, idade da conta, e-mail verificado, armazenamento próprio, contabilização diária e análise contra abusos. A linha pública oculta de propósito detalhes privados das regras.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Quatro painéis: localizar o convidado com e-mail oculto, ler o status público, aguardar a rotina diária e conferir Counted com Referral bonus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira a atribuição na criação da conta e os prazos públicos de qualificação antes de conferir o armazenamento recebido ou pedir ajuda em particular. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Indicar amigos** e encontre o endereço de e-mail parcialmente oculto do convidado em **Amigos convidados**. Se não houver linha, confirme em particular se a URL completa do convite foi usada na criação original da conta.
2. Leia o status exibido: **Aguardando atividade**, **Em análise**, **Contabilizado** ou **Não elegível**. Nomes internos como pending ou credited não aparecem para quem indica.
3. Em **Aguardando atividade**, peça ao convidado para verificar o próprio e-mail, aguarde até que a conta tenha sete dias e pelo menos 50 MiB de arquivos armazenados pertencentes ao convidado. Não peça senha nem links privados de arquivos.
4. Aguarde a rotina de qualificação, executada uma vez por dia. A resposta também pode ficar em cache privado por até 30 segundos. Recarregar a página repetidamente não força a contabilização imediata.
5. Quando a linha mostrar **Contabilizado**, compare o progresso com **Bônus por indicação** no registro de Cobrança. Cada amigo qualificado concede 5 GB, até cinco amigos e 25 GB no total.
6. Se ainda houver divergência, procure o suporte privado com o e-mail parcialmente oculto, horário aproximado de criação da conta, URL usada e status visível. Motivos da análise contra abusos continuam privados mesmo com revisão da equipe.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Painel da capacidade da conta do dosya usado após a indicação ficar Counted." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Confirme a capacidade só depois de o status público mostrar Counted e de a contabilização diária ter sido executada. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A recompensa ausente é explicada por falta de atribuição, **Aguardando atividade**, **Em análise**, **Não elegível**, prazo diário, máximo de recompensas ou divergência no registro. Uma recompensa contabilizada aparece como **Bônus por indicação**.

Uma indicação que nunca se qualifica expira após 30 dias. Uma recompensa contabilizada pode ser revogada durante o prazo de 30 dias para revogação da recompensa se a conta convidada for banida ou pedir exclusão.

Códigos desconhecidos, autoindicações e contas convidadas duplicadas não têm efeito nem geram aviso na criação da conta. Abrir o link depois que a conta já existe não vincula retroativamente aquela criação à indicação.

## Guias relacionados

- [Ganhe armazenamento por indicação](/account/referral-storage)
- [Entenda os limites do plano Gratuito](/account/free-plan-allowances)
- [Resolva problemas de cobrança](/troubleshooting/billing)
- [Procure o suporte](/troubleshooting/contact-support)
