---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver um envio bloqueado pela cota do membro",
  "summary": "Identifique a recusa por armazenamento de quem envia, compare com a capacidade do espaço de trabalho e da conta e libere espaço ou aumente o limite correto antes de tentar de novo.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts e apps/api/src/lib/files/purge.ts. Nenhum envio em produção foi repetido.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "cota de armazenamento por membro do espaço de trabalho",
    "controles de armazenamento do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Armazenamento por membro** mede os bytes atribuídos a quem envia e pode bloquear essa pessoa mesmo com espaço livre no espaço de trabalho. É independente do limite total do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: regra única para todos os membros, redução imediata do uso ativo pela lixeira, exclusão definitiva no total geral e uma nova tentativa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A lixeira reduz imediatamente o total ativo de quem enviou. O espaço continua contando no armazenamento do espaço de trabalho e da conta até a exclusão definitiva, que é irreversível. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Anote o tamanho do arquivo, o espaço de trabalho ativo, a conta de quem envia e a mensagem completa de erro.
- Para editar as configurações, você precisa de **Acessar configurações** e **Alterar armazenamento por membro**.
- Mover um arquivo para a lixeira retira seus bytes da soma ativa por membro. Eles continuam contando no espaço de trabalho e na conta até a exclusão definitiva, que é irreversível.

## Etapas

1. Confirme que o envio mostra **You’ve reached your _N_ GB per-member storage limit**, e não uma mensagem do espaço de trabalho ou da conta.
2. Abra **Configurações do espaço → Limites máximos** e confira **Armazenamento por membro** e **Limite total de armazenamento do espaço de trabalho**.
3. Compare os bytes atribuídos ao membro mais o novo arquivo com o limite por membro. Use 1 GB = 1.073.741.824 bytes.
4. Mova arquivos dispensáveis enviados por esse membro para a lixeira para reduzir seu total, ou salve um limite por membro maior, dentro do permitido.
5. Tente de novo após a atualização dos registros ativos ou do limite salvo. Esvazie a lixeira definitivamente só se também precisar liberar espaço no limite do espaço de trabalho ou da conta.
6. Repita apenas o envio que falhou e confira se ele termina sem ultrapassar a capacidade restante do proprietário do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referência para resolver um envio bloqueado pela cota do membro: distribuição do armazenamento da dosya com capacidade usada e disponível do espaço de trabalho." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referência para resolver um envio bloqueado pela cota do membro: distribuição do armazenamento da dosya com capacidade usada e disponível do espaço de trabalho. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como os limites se combinam

O valor por membro não pode superar o armazenamento do plano do proprietário. Aumentá-lo não contorna o limite total do espaço de trabalho. O envio deve atender aos limites da credencial, da função, do arquivo, do membro, do espaço de trabalho e da conta.

A reserva final dos bytes medidos é atômica. Assim, duas gravações simultâneas não podem reservar a mesma capacidade restante do espaço de trabalho. Uma nova tentativa bem-sucedida aumenta o uso do espaço na quantidade de bytes efetivamente gravados.

## Resultado esperado

A nova tentativa controlada funciona quando a soma do uso ativo atribuído ao membro e do tamanho do novo arquivo cabe na regra por membro e nos limites do espaço de trabalho e da conta. A lixeira pode resolver o limite do membro, mas os totais gerais só diminuem com a exclusão definitiva.

## Solução de problemas

**A mesma mensagem do membro continua aparecendo.** Confira se os arquivos na lixeira foram enviados por esse membro e já não estão ativos. Arquivos de outra pessoa não reduzem o total atribuído a ele.

**O erro muda para um limite do espaço de trabalho ou da conta.** O limite do membro foi resolvido, mas a lixeira ainda conta nesses totais. Exclua definitivamente o conteúdo dispensável ou aumente o limite que impede o envio.

**Só um cliente falha.** Confira o tamanho máximo de arquivo da credencial e os limites de uso da função nesse cliente.

## Guias relacionados

- [Revise a alocação de armazenamento](/workspaces/storage-allocation)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
