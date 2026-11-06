---
{
  "articleId": "hc-workspace-storage-allocation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar a alocação de armazenamento dos espaços de trabalho",
  "summary": "Compare a capacidade da conta, o uso dos espaços de trabalho que você possui e os limites explícitos de cada um para identificar qual deles bloqueará o próximo envio.",
  "category": "workspaces",
  "articleSlug": "storage-allocation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com base em apps/api/src/lib/quota.ts, plans.ts, pages/api/workspaces/[id]/index.ts e settings.ts, além de apps/web/src/pages/settings.tsx e create-workspace.tsx. Nenhuma ação em produção foi realizada.",
  "related": [
    "hc-workspace-policies",
    "hc-storage-usage",
    "hc-plan-upgrade-storage"
  ],
  "keywords": [
    "armazenamento do espaço de trabalho",
    "alocação de armazenamento",
    "limite do espaço de trabalho",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "347bbc368829ced0c1d53638a0a227ebbb8692964b6285d2a3bf39171ac1af17"
}
---
O dosya aplica dois limites às operações que adicionam bytes: a capacidade da conta do proprietário e o **Limite total de armazenamento do espaço de trabalho** opcional do espaço de trabalho ativo. Um envio precisa caber nos dois.

Um limite explícito do espaço de trabalho restringe envios, sem reservar capacidade. Outro espaço do mesmo proprietário sem limite ainda pode usar a capacidade compartilhada da conta. A soma de todos os limites explícitos não pode superar a capacidade efetiva desse proprietário.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" alt="Conferência da alocação: capacidade e uso de toda a conta comparados ao limite opcional de armazenamento total de um espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Antes de mudar um limite ou programar uma transferência grande, identifique se a conta ou o espaço de trabalho tem menos margem disponível. <a class="workflow-map-full" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Valores para comparar

| Valor exibido | Significado |
| --- | --- |
| **Seu armazenamento** no painel dos espaços de trabalho | Limite da conta inteira, bytes usados em todos os espaços que você possui e capacidade restante. Espaços compartilhados não usam sua capacidade. |
| **Origem do seu espaço** | Plano base atual, pacotes elegíveis, armazenamento personalizado, concessões de licença ativas e armazenamento por indicação. A soma dessas linhas é o limite aplicado à conta. |
| **usado** do espaço de trabalho | Bytes que contam no uso deste espaço, incluindo conteúdo ainda na lixeira. |
| **Limite total de armazenamento do espaço de trabalho** | Máximo opcional deste espaço. Vazio significa sem limite específico. O da conta continua valendo. |
| **N GB disponíveis para alocar** | GB inteiros que ainda podem ser distribuídos entre limites explícitos. Não é o espaço livre para envios. |
| **Armazenamento por membro** | Limite adicional dos bytes atribuídos a quem envia, independente do limite total do espaço de trabalho. |

As configurações identificam esses valores como **GB**, mas a verificação usa 1 GB = 1.073.741.824 bytes. Os limites são salvos em GB inteiros. Novos envios são recusados se seus bytes ultrapassarem um limite. A igualdade é permitida.

## Etapas

1. Abra o seletor de espaços de trabalho e escolha **Painel dos espaços**.
2. Anote **usado**, **… livres de …** e as linhas de origem em **Origem do seu espaço**. Essa tela mede só os espaços que você possui. **Compartilhado com você** usa o armazenamento de cada proprietário.
3. Selecione o espaço de trabalho desejado de sua propriedade e abra **Configurações → Limites máximos**.
4. Confira **Limite total de armazenamento do espaço de trabalho**, **Armazenamento por membro** e o indicador **N GB disponíveis para alocar**. Diferencie limites vazios de valores zero.
5. Calcule a margem do espaço de trabalho como `cap bytes − workspace used bytes` e a da conta como `account limit − usage across owned workspaces`.
6. Considere o menor resultado não negativo como a capacidade disponível para este espaço. Um envio simultâneo em outro espaço pode reduzir a margem da conta antes da próxima transferência.
7. Para mudar um limite, insira GB inteiros e selecione o botão de salvar. As funções padrão de proprietário e administrador têm a permissão necessária. Uma função personalizada precisa de **Acessar configurações** e **Alterar limite total de armazenamento**.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência de Hard limits do espaço de trabalho para conferir armazenamento total, por membro e GB ainda disponíveis para alocar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>As linhas de limites máximos do espaço de trabalho ativo são separadas da capacidade do proprietário mostrada no painel dos espaços de trabalho. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Após mudar um limite

- Um limite menor vale para novas operações que adicionem bytes após a invalidação do cache de configurações. Arquivos existentes não são excluídos.
- Se o uso atual já ultrapassa o novo limite, Configurações avisa: **Este espaço de trabalho usa …, acima do limite de … GB. Novos envios estão bloqueados até o uso ficar abaixo do limite. Esvaziar a lixeira libera espaço para isso.**
- Reduzir um limite pode revogar uma reserva temporária de armazenamento pendente que já não caiba. A revogação é confirmada junto com a mudança do limite.
- Limpar **Limite total de armazenamento do espaço de trabalho** só remove o limite específico deste espaço. Não aumenta o plano do proprietário nem contorna um limite por membro.
- Outros administradores do espaço recebem uma notificação da mudança, sem duplicatas. A ação também fica registrada nas atividades do espaço de trabalho.

## Resolva erros de alocação

**All … GB of your plan is already allocated to workspace limits. Lower another workspace's limit or upgrade your plan.** Os limites explícitos já ocupam toda a capacidade. Reduza o limite de outro espaço de trabalho seu ou adicione armazenamento.

**You can allocate at most … GB more (… of … GB already allocated to workspace limits).** Insira esse restante ou menos. Ao editar um limite existente, sua alocação atual é devolvida ao total disponível antes da verificação do novo limite.

**This workspace has a … GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** Exclua definitivamente conteúdo suficiente da lixeira, reduza a transferência ou aumente o limite.

**You've used … of … across all your workspaces.** O limite da conta é atingido primeiro. Remover conteúdo só do espaço ativo ajuda apenas após excluí-lo definitivamente. Movê-lo para outro espaço seu não reduz o uso da conta.

## Resultado esperado

Você identifica o limite exato que impede o próximo envio: capacidade do proprietário, limite total do espaço ou por membro. O limite salvo reaparece após atualizar. Um envio pequeno e controlado aumenta o uso no espaço desejado sem ultrapassar nenhum dos dois limites de armazenamento.

## Guias relacionados

- [Configure políticas do espaço de trabalho](/workspaces/policies)
- [Entenda o uso do armazenamento](/uploading/storage-usage)
- [Adicione armazenamento](/account/upgrade-storage)
