---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comparar o armazenamento usado e disponível do espaço de trabalho",
  "summary": "Calcule a margem disponível com o máximo opcional do espaço de trabalho e o armazenamento da conta do proprietário. Compare o menor resultado com a transferência planejada.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts e apps/api/src/lib/upload/measured-quota.ts. O armazenamento em produção não foi alterado.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "calcular margem disponível de armazenamento do espaço de trabalho",
    "controles de armazenamento do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
A margem disponível é limitada pelo espaço de trabalho ativo e pela conta do proprietário. Um máximo explícito do espaço de trabalho é um limite, sem reservar capacidade. Outros espaços da mesma conta podem consumir o armazenamento compartilhado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas da margem disponível: totais da conta, uso e máximo do espaço de trabalho, cálculo na conta do proprietário e menor resultado com margem para reservas temporárias." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O armazenamento do painel só abrange o espaço de trabalho. Os totais da conta ficam no menu da conta. Reservas temporárias de armazenamento podem fazer a margem disponível visível superar o que a verificação de envio permite. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confirme que o espaço de trabalho pertence à conta cuja capacidade de armazenamento você consulta. Espaços compartilhados consomem o armazenamento do proprietário.
- Registre os bytes exatos da transferência planejada, incluindo todos os arquivos a adicionar.
- Conteúdo na lixeira conta até a conclusão da exclusão definitiva.

## Etapas

1. Abra o menu da conta e anote o armazenamento usado e total do proprietário. Os valores do painel só descrevem o espaço de trabalho ativo.
2. Mude para o espaço de destino e abra **Configurações do espaço → Limites máximos**.
3. Anote o uso atual do espaço de trabalho e **Limite total de armazenamento do espaço de trabalho**. Um campo vazio significa que não há máximo específico desse espaço.
4. Calcule a margem disponível exibida para a conta: `owner entitlement − usage across owned workspaces`.
5. Se houver máximo no espaço de trabalho, calcule a margem disponível exibida desse máximo: `cap bytes − workspace used bytes`. Converta cada GB em 1.073.741.824 bytes.
6. Use o menor valor restante não negativo e compare com a transferência planejada, deixando espaço para envios simultâneos.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referência para comparar o armazenamento usado e disponível do espaço de trabalho: distribuição da capacidade usada e disponível na dosya." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referência para comparar o armazenamento usado e disponível do espaço de trabalho: distribuição da capacidade usada e disponível na dosya. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Outros limites a conferir

Atingir o máximo sem ultrapassá-lo é permitido. Outra gravação simultânea pode consumir espaço antes de o seu envio terminar. **Armazenamento por membro** pode limitar o envio mesmo com margem disponível no espaço de trabalho. Tamanho máximo de arquivo, regras de extensão, limites da função e da credencial são separados.

Os valores exibidos são arredondados e omitem reservas temporárias de armazenamento feitas por gravações em andamento. A verificação de envio desconta a reserva do espaço de trabalho e a soma das reservas da conta do proprietário. A margem disponível exibida pode superar a capacidade na confirmação. O servidor decide atomicamente com os bytes medidos na confirmação. Esse cálculo ajuda a planejar, sem reservar espaço.

## Resultado esperado

Você identifica o provável máximo da conta ou do espaço de trabalho e estima se os bytes planejados cabem, deixando margem para reservas temporárias ocultas, gravações simultâneas e outras políticas.

## Solução de problemas

**Há menos espaço livre que no cálculo do máximo.** Outro espaço de trabalho da mesma conta está consumindo a capacidade compartilhada.

**O envio é recusado apesar da margem disponível total.** Confira **Armazenamento por membro**, a política de tamanho de arquivos, os limites da função e o erro exato de cota.

**Os valores mudaram durante o cálculo.** Recarregue as duas visualizações e refaça a conta. Consultar a capacidade não a reserva.

**O envio é recusado mesmo sendo menor que o espaço livre exibido.** Uma operação em andamento pode ter uma reserva temporária de armazenamento do espaço de trabalho ou do proprietário sem que essa reserva apareça nos totais de uso visíveis. Espere a operação terminar e refaça o cálculo.

## Guias relacionados

- [Revise a alocação de armazenamento](/workspaces/storage-allocation)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
