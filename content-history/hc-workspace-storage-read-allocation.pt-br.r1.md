---
{
  "articleId": "hc-workspace-storage-read-allocation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender a alocação de armazenamento do espaço de trabalho",
  "summary": "Interprete o armazenamento usado, total e livre do espaço de trabalho, diferencie o limite máximo da margem disponível da conta e entenda que a alocação não reserva espaço.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-read-allocation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/quota.ts, pages/api/workspaces/index.ts, workspaces/[id]/index.ts, workspaces/[id]/upload-limits.ts, apps/web/src/components/layout/dashboard-sidebar.tsx e testes da visualização de armazenamento. Nenhuma requisição em produção foi feita.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "consultar alocação de armazenamento do espaço de trabalho",
    "controles de armazenamento do espaço de trabalho",
    "cota de armazenamento do espaço de trabalho",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "593d49f7dd8ac1a51439946a1c73bc1ab4625410306303f11a1741630f20cce5"
}
---
O seletor de espaços de trabalho resume a capacidade de armazenamento de cada um. Leia **used**, **total** e **free** juntos. O máximo do espaço de trabalho e o armazenamento compartilhado da conta do proprietário são aplicados ao mesmo tempo.

Um máximo não reserva bytes. O valor **Free** é a menor margem disponível entre o máximo do espaço de trabalho e a capacidade restante da conta do proprietário. Outros espaços dessa conta podem reduzi-lo mesmo sem mudanças neste espaço.

<figure class="help-screenshot"><a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp" alt="Sequência de armazenamento que separa bytes usados, total exibido, espaço livre efetivo no espaço de trabalho e margem disponível da conta do proprietário." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use a linha **… livres de …** do seletor para saber quanto pode enviar. Consulte depois Limites máximos para conferir se o total vem de um máximo do espaço de trabalho. <a href="/screenshots/workspace-storage-read-allocation-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como os valores são calculados

| Campo | Cálculo |
| --- | --- |
| **used** | Bytes não negativos contabilizados neste espaço de trabalho. Conteúdo na lixeira conta até a exclusão definitiva. |
| **total** | O máximo explícito do espaço de trabalho em bytes, se definido. Caso contrário, a capacidade efetiva da conta do proprietário. |
| **free** | `max(0, min(total − workspace used, account limit − usage across all owned workspaces))`. |
| **cap** | **Limite total de armazenamento do espaço de trabalho** × 1.073.741.824 bytes, ou ausente se o espaço de trabalho não tiver máximo. |
| **account used** | Soma dos contadores de armazenamento usado de todos os espaços de trabalho do mesmo proprietário. |

A interface usa unidades binárias: 1 MB equivale a 1.048.576 bytes, 1 GB a 1.073.741.824 bytes e 1 TB a 1.099.511.627.776 bytes. Valores de pelo menos 1 GB são arredondados na exibição. Use o tamanho exato em bytes para testar um limite apertado.

## Etapas

1. Abra o seletor e encontre o espaço de trabalho desejado pelo nome e ícone.
2. Anote a linha **… livres de …**. O primeiro valor é o espaço livre efetivo. O segundo é o total do espaço de trabalho descrito acima.
3. Mude para esse espaço e abra **Configurações → Limites máximos** se sua função tiver **Acessar configurações**.
4. Leia **Limite total de armazenamento do espaço de trabalho**. Um campo vazio indica que o total segue a capacidade da conta do proprietário. Não significa zero bytes.
5. Compare a **margem disponível do máximo do espaço de trabalho** com a capacidade restante na conta do proprietário. O menor valor explica o espaço livre efetivo no seletor.
6. Confira **Armazenamento por membro** se um membro não conseguir enviar mesmo com espaço livre. Essa regra separada mede os bytes existentes do membro mais o arquivo de entrada.
7. Para automação ou um cliente próprio, consulte a resposta de limites de envio do espaço de trabalho. Trate `storage_remaining_bytes` como uma indicação: o cache de cota pode estar até 60 segundos desatualizado. O servidor toma a decisão final com os bytes medidos.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento da dosya que diferencia o uso do espaço de trabalho da capacidade restante na conta do proprietário." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A margem disponível da conta é compartilhada por todos os seus espaços de trabalho. O máximo de um espaço só se aplica às gravações nele. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Exemplos

Uma conta tem 100 GB no total e usa 80 GB nos seus espaços de trabalho. O espaço A tem máximo de 50 GB e usa 20 GB. A margem disponível do espaço é de 30 GB, mas só restam 20 GB na conta. Por isso, o espaço A mostra 20 GB livres.

Uma conta tem 500 GB no total e usa 100 GB. O espaço de trabalho B tem máximo de 25 GB e usa 24 GB. A margem disponível da conta é 400 GB, mas só resta 1 GB no espaço. Por isso, ele mostra 1 GB livre.

Mandar um arquivo de 5 GB para a lixeira não muda o contador de uso de imediato. Excluir definitivamente esse conteúdo libera armazenamento. Movê-lo para outro espaço de trabalho da mesma conta pode mudar os contadores dos dois espaços, mas não reduz o uso total da conta.

## Resolva leituras inesperadas

**O espaço de trabalho parece vazio, mas tem pouco espaço livre.** Outro espaço da mesma conta está consumindo a capacidade compartilhada. Abra o painel de espaços de trabalho da conta para ver o uso dos espaços que ela possui.

**O total é um número redondo menor que o do plano.** Há um **Limite total de armazenamento do espaço de trabalho** explícito ativo. Só pode alterá-lo quem tem **Acessar configurações** e **Alterar limite total de armazenamento**.

**Um membro atingiu um limite mesmo com espaço livre.** Confira **Armazenamento por membro**, **Tamanho máximo de arquivo enviado**, as regras de extensão e os limites da credencial. O valor de armazenamento só abrange a capacidade total da conta e do espaço de trabalho.

**O valor ainda não reflete uma transferência recente.** Recarregue após a operação terminar. A indicação de bytes restantes na verificação prévia pode estar desatualizada por até 60 segundos devido ao cache. A verificação de conclusão mede os bytes reais antes de confirmá-los.

## Resultado esperado

O espaço livre registrado corresponde à menor margem disponível aplicável e nunca fica negativo. Antes de mudar configurações, você consegue explicar se o envio é limitado pelo máximo do espaço de trabalho, pela capacidade compartilhada do proprietário ou por uma regra separada por membro ou arquivo.

## Guias relacionados

- [Revise a alocação de armazenamento](/workspaces/storage-allocation)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
