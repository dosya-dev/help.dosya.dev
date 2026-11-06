---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere a entrega de webhook após indisponibilidade do receptor",
  "summary": "Restaure o receptor de webhook, verifique com um teste controlado, reative o endpoint e reenvie manualmente os eventos necessários que falharam, sem duplicatas.",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/health.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts e apps/web/src/pages/integrations/webhooks.tsx. O comportamento em produção de “Recupere a entrega de webhook após indisponibilidade do receptor” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "recuperar webhook após indisponibilidade",
    "confiabilidade do receptor de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
A recuperação do receptor envolve duas tarefas separadas: retomar entregas futuras e decidir quais eventos antigos que falharam ainda precisam de reenvio. Reativar o endpoint não processa a fila de entregas já encerradas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="Quatro painéis: restaurar o receptor, comprovar com teste do endpoint desativado, reativar a entrega e reenviar manualmente só eventos necessários que falharam." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: restaurar o receptor, comprovar com teste do endpoint desativado, reativar a entrega e reenviar manualmente só eventos necessários que falharam. <a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Restaure o receptor HTTPS público. Confirme que verifica a assinatura usando o segredo atual, grava o evento de forma durável e responde 2xx dentro do tempo limite de dez segundos do dosya.
2. Em **Integrações → Webhooks**, localize o endpoint. Um incidente persistente mostra **Desativado automaticamente após falhas repetidas**, a contagem de tentativas falhas, a hora de desativação e **Reativar**.
3. Ainda desativado, escolha **Enviar evento de teste**. A rota de teste envia uma requisição assinada real mesmo se `active` for falso. Abra **Ver entregas** e espere a nova linha mostrar **Sucesso**, sem confiar no aviso de agendamento.
4. Selecione **Reativar** só após essa prova. A atualização zera `consecutive_failures` e remove `disabled_at`, mas não muda entregas já marcadas como **Erro**.
5. Analise as linhas antigas da mais recente para a mais antiga. Escolha **Reenviar** só para eventos de negócio de que o receptor ainda precisa. Cada reenvio tem outro ID de entrega, mas mantém o ID do evento e os dados originais. A deduplicação por ID de evento deve estar ativa.
6. Gere um evento controlado de um tipo selecionado e verifique o **Sucesso** da entrega normal. Confirme o estado de negócio recuperado uma única vez. Documente os eventos que falharam e foram deixados sem reenvio de propósito.

Cada entrega recebe no máximo seis tentativas: a inicial e outras após 30 segundos, 2 minutos, 10 minutos, 1 hora e 6 horas. Quinze tentativas consecutivas que falham desativam o endpoint. Uma verificação posterior, feita a cada dez minutos, marca as linhas pendentes restantes como erro com `endpoint auto-disabled after sustained delivery failure`. Cada execução examina até 50 endpoints com problemas. Num incidente grande, podem ser necessárias outras execuções até encerrar a fila de todos os endpoints desativados.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para recuperar a entrega de webhook após indisponibilidade: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para recuperar a entrega de webhook após indisponibilidade: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O receptor corrigido passa num teste controlado antes de o endpoint retomar o tráfego futuro. Reativar zera os contadores do incidente. Os eventos antigos selecionados manualmente são recuperados sem mudanças posteriores duplicadas.

**Uma linha com erro continua assim após reativar.** É esperado. Use **Reenviar** no evento específico após conferir seu efeito no negócio.

**O teste funciona, mas eventos novos não chegam.** Confirme que o cartão está **Ativo**, os tipos de evento desejados continuam selecionados e a ação que gera o evento ocorreu no mesmo espaço de trabalho.

## Guias relacionados

- [Verifique assinaturas de webhook](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)
