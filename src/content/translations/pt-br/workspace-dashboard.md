---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "pt-br",
  "revision": 1,
  "title": "Consulte o painel dos espaços de trabalho",
  "summary": "Leia corretamente o armazenamento total, as origens da capacidade, o uso dos seus espaços de trabalho e os espaços compartilhados com você no painel da conta.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts e lib/workspace-dashboard.ts, com seus testes de snapshot e unitários. Sem implantação ou acesso a dados de produção.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "painel dos espaços de trabalho",
    "painel dos espaços de trabalho e membros",
    "uso do armazenamento na nuvem por espaço de trabalho",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
O **Painel dos espaços** da conta responde a duas perguntas: quanto armazenamento você tem nos seus espaços de trabalho e quais espaços outros proprietários compartilharam com você. Ele não mostra atividades recentes nem a contagem de membros.

Basta entrar na conta para acessar esta página. As permissões de cada espaço de trabalho continuam valendo ao abrir uma linha. Um espaço compartilhado pode mostrar **Proprietário**, **Administrador**, **Membro**, **Leitor** ou **Função própria**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Visão do painel Workspace da conta com armazenamento total, origens da capacidade, espaços de trabalho próprios e espaços compartilhados por outros proprietários." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Consulte **Your storage** junto com a distribuição por origem e separe o uso dos seus espaços das linhas que indicam apenas sua participação, em **Shared with you**. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Seções do painel

| Seção | O que informa |
| --- | --- |
| **Seu armazenamento** | Bytes usados por todos os espaços de trabalho de sua propriedade, bytes livres e limite efetivo da conta. O espaço livre nunca aparece abaixo de zero. |
| Barra de uso empilhada | Parcela do espaço usado que cabe a cada espaço de trabalho seu. A porcentagem na linha de um espaço próprio é o uso dele dividido pela capacidade total disponível, arredondada para um número inteiro. |
| **Seus espaços de trabalho** | Nome, ícone, bytes usados e porcentagem do limite da conta. Selecionar uma linha ativa aquele espaço de trabalho e abre seu Painel principal. |
| **Origem do seu espaço** | Plano base e linhas elegíveis de adicionais, pacotes personalizados, licenças ativas e indicações. A soma dos bytes corresponde ao total em **Seu armazenamento**. |
| **Compartilhado com você** | Espaços de trabalho de outras pessoas, com nome do proprietário e sua função. Os bytes dos arquivos são cobrados do proprietário e ficam fora do seu total de propósito. |

A resposta é privada e pode ficar em cache por até 60 segundos. Por isso, após um envio, exclusão, conciliação de plano ou alteração de licença, talvez seja preciso aguardar esse intervalo e atualizar a página para ver a mudança no painel.

## Etapas

1. Abra o seletor de espaços de trabalho na barra lateral e selecione **Painel dos espaços**.
2. Em **Seu armazenamento**, anote os valores formatados `used`, `free of`, o total e a porcentagem abaixo da barra.
3. Some as linhas em **Origem do seu espaço**. A soma deve ser igual ao total exibido. Origens opcionais com zero bytes não aparecem.
4. Consulte **Seus espaços de trabalho**. Passe o cursor sobre os segmentos coloridos ou leia-os para identificar como os bytes dos espaços próprios compõem a parte preenchida da barra.
5. Consulte **Compartilhado com você** separadamente. O subtítulo informa: **Eles usam o armazenamento do proprietário, não o seu.** O nome do proprietário e sua função explicam por que um espaço visível não usa bytes da sua capacidade.
6. Selecione uma linha própria ou compartilhada só depois de conferir nome e ícone. O clique muda o espaço ativo e abre seu Painel.
7. Use **Obter mais armazenamento** quando o total do proprietário for o limite que impede a operação. Ele abre Cobrança. Se for um limite explícito do espaço de trabalho que bloqueia gravações, use **Configurações → Limites rigorosos** nesse espaço.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Visão de Team no espaço de trabalho ativo, usada após o painel da conta para conferir o espaço selecionado e as funções dos membros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O painel lista sua participação e dados do proprietário; abra Team no espaço de trabalho selecionado quando precisar dos detalhes de cada membro. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resolva divergências nos valores

**Um espaço de trabalho compartilhado não aparece no uso.** Isso é esperado: ele usa o armazenamento do proprietário. Consulte **Compartilhado com você**, que mostra o proprietário e sua função.

**A porcentagem de uma linha própria parece menor que sua parcela dos bytes usados.** A porcentagem da linha usa toda a capacidade disponível como denominador. Cada segmento colorido ocupa uma parcela da parte já usada da barra.

**Uma linha de origem sumiu após o vencimento.** Contas gratuitas ou com plano vencido excluem adicionais e pacotes personalizados pagos da distribuição efetiva das origens. Bytes de licenças resgatadas ativas e armazenamento elegível por indicação são apurados separadamente.

**Os valores não mudaram na hora.** Aguarde os 60 segundos do cache privado e recarregue uma vez. Se o valor continuar desatualizado, abra o espaço de trabalho e compare a visão de armazenamento dele antes de repetir qualquer transferência.

**Não foi possível carregar o painel dos espaços de trabalho**. Confirme se a sessão ainda é válida, tente carregar a página de novo e evite decidir sobre capacidade com uma visão parcial ou em branco.

## Resultado esperado

A soma das origens da capacidade corresponde ao limite total, os bytes dos espaços de trabalho próprios correspondem ao valor usado e a participação em espaços compartilhados fica fora do cálculo de armazenamento da sua conta. Abrir uma linha ativa o espaço cujo nome e proprietário você conferiu.

## Guias relacionados

- [Funções do espaço de trabalho](/workspaces/roles)
- [Convide membros para a equipe](/workspaces/invite-team)
