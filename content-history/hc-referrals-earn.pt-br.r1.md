---
{
  "articleId": "hc-referrals-earn",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ganhe e confira armazenamento por indicação",
  "summary": "Ganhe 5 GB por amigo elegível, até cinco amigos. Entenda os requisitos de sete dias e 50 MiB e acompanhe as situações de qualificação exibidas.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts e apps/api/src/lib/referrals.ts em 2026-10-14. O crédito por indicação em produção não foi testado. As situações visíveis e o texto do limite de tamanho foram conferidos no código em 2026-10-22 com apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts e packages/i18n/web/en.catalog.json. A página indica 50 MB, mas o limite aplicado é 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "armazenamento por indicação",
    "convidar amigo",
    "link de indicação",
    "bônus de armazenamento",
    "situação da indicação",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
O programa de indicação soma 5 GB por amigo elegível, com bônus para no máximo cinco amigos. A conta pode ganhar até 25 GB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Página de indicações com Your invite link, estados Copy e Copied, qualificação do amigo e progresso do armazenamento ganho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acompanhe cada convidado com e-mail parcialmente oculto até a qualificação creditar 5 GB. Depois confira o progresso até o limite de cinco amigos. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Indicar amigos** e selecione **Copiar** ao lado de **Seu link de convite**. O rótulo muda para **Copiado** por dois segundos.
2. Peça ao amigo que crie a própria conta pelo link, verifique o e-mail, mantenha a conta por pelo menos sete dias e possua ao menos 50 MiB de dados armazenados. A página diz 50 MB, mas o limite aplicado é 50 MiB.
3. Volte a **Amigos convidados**. O dosya verifica a qualificação diariamente e mostra o e-mail parcialmente oculto com **Aguardando atividade**, **Em análise**, **Contabilizado** ou **Não elegível**. Os nomes internos dos estados não aparecem.
4. Confira os textos de progresso **[count] de 5 amigos contabilizados** e **+[size] ganhos**.
5. Abra **Cobrança** e encontre **Bônus por indicação** em **Registro de armazenamento**. O bônus entra no total em negrito.

Indicações não qualificadas vencem após 30 dias. Indicações da mesma rede podem ser bloqueadas. Três contas criadas em uma hora podem ficar em análise. Um bônus creditado pode ser revogado se o convidado for banido ou pedir exclusão nos 30 dias após o crédito.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Armazenamento do plano Free: Referral bonus creditado aumenta o total da conta sem criar uma assinatura paga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A contribuição por indicação tem sua própria linha no registro e se soma à cota base após a qualificação. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada amigo elegível soma exatamente 5 GB, até o limite de cinco bônus. O total em **Cobrança** inclui o bônus creditado.

**Não foi possível carregar suas indicações. Tente novamente.** indica falha na requisição do resumo. É normal ver **Aguardando atividade** antes de a conta completar sete dias ou atingir 50 MiB. **Em análise** indica que a indicação aguarda análise. **Não elegível** não revela o motivo privado da inelegibilidade. Repetir convites não resolve nenhum desses dois estados.

## Guias relacionados

- [Entenda o uso de armazenamento](/uploading/storage-usage)
- [Escolha um plano](/account/choose-plan)
