---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mudar a alocação de armazenamento de um espaço de trabalho com segurança",
  "summary": "Mude o máximo de armazenamento do espaço de trabalho em GB inteiros dentro da capacidade da conta do proprietário. Entenda o excesso de uso e confira o limite salvo sem excluir arquivos.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts e packages/test-harness/tests/workspaces.int.test.ts. Nenhum máximo em produção foi alterado.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "mudar alocação de armazenamento do espaço de trabalho",
    "controles de armazenamento do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**Limite total de armazenamento do espaço de trabalho** define um máximo para novas operações que adicionem bytes. Reduzi-lo para menos que o uso atual bloqueia novos envios, sem excluir o conteúdo existente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: Hard limits, GB left to allocate, aviso Limit updated e um envio descartável no novo limite do espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salve um máximo em GB inteiros ou deixe o valor vazio, respeitando a capacidade compartilhada do proprietário. Confira depois a configuração salva e seu efeito nos envios. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Você precisa de **Acessar configurações** e **Alterar limite total de armazenamento do espaço de trabalho**.
- Confira o uso do espaço de trabalho, a capacidade da conta do proprietário e todos os máximos explícitos nos espaços dele.
- Limpar o campo só remove o máximo específico deste espaço de trabalho. Os máximos da conta e por membro continuam valendo.

## Etapas

1. Abra **Configurações do espaço → Limites máximos** e encontre **Limite total de armazenamento do espaço de trabalho**.
2. Anote o uso atual, o máximo salvo e o indicador **N GB disponíveis para alocar**.
3. Escolha um valor inteiro de pelo menos 1 GB ou deixe o campo vazio para remover esse limite.
4. Selecione o controle de salvar da linha e aguarde **Limite atualizado — Seu limite máximo foi salvo.**
5. Recarregue Configurações e confira o valor salvo e qualquer aviso de que o uso já o ultrapassa.
6. Use um envio pequeno e descartável para conferir o novo limite, sem tentar preencher todo o armazenamento restante.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referência para mudar a alocação de armazenamento com segurança: distribuição do armazenamento da dosya com capacidade usada e disponível do espaço de trabalho." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referência para mudar a alocação de armazenamento com segurança: distribuição do armazenamento da dosya com capacidade usada e disponível do espaço de trabalho. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras e efeitos da alocação

A soma dos máximos explícitos dos espaços de trabalho do proprietário não pode ultrapassar a capacidade efetiva da conta. Ao editar um máximo, a alocação antiga desse espaço é devolvida antes de verificar a nova. Os valores são arredondados para GB inteiros e não podem superar o armazenamento compartilhado garantido pelo plano.

Um máximo mais restrito pode revogar uma reserva temporária de armazenamento pendente que já não caiba. Um administrador autorizado pode reverter a mudança. Envios recusados enquanto o uso ultrapassa o máximo não são retomados automaticamente.

## Resultado esperado

O valor salvo em GB inteiros reaparece após recarregar a página. Arquivos existentes ficam intactos. Novas operações que adicionem bytes são permitidas ou recusadas pelo menor máximo entre a capacidade do espaço de trabalho e a da conta.

## Solução de problemas

**All … GB of your plan is already allocated to workspace limits.** Reduza outro máximo explícito ou amplie o armazenamento.

**You can allocate at most … GB more.** Não insira mais que o restante mostrado.

**New uploads are blocked until usage drops below the limit.** Exclua definitivamente conteúdo suficiente da lixeira ou aumente o máximo. Só mover itens para a lixeira não basta.

## Guias relacionados

- [Revise a alocação de armazenamento](/workspaces/storage-allocation)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
