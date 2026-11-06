---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender a região de armazenamento e o roteamento do espaço de trabalho",
  "summary": "Confira o local escolhido ao criar o espaço de trabalho. Entenda a distribuição regional e o roteamento e migre os dados com segurança se precisar de outro local.",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com base em apps/web/src/pages/create-workspace.tsx e settings.tsx, apps/api/src/pages/api/regions.ts, workspaces/index.ts, workspaces/[id]/index.ts, lib/workspace/region.ts, lib/workspace-do/location.ts e seus testes. Nenhuma requisição em produção foi feita.",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "região de armazenamento",
    "local dos dados",
    "roteamento de transferências",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
O **Local** é escolhido ao criar o espaço de trabalho. O dosya usa esse local salvo para definir onde ficam o serviço do espaço e o bucket regional aprovado. Esse local não pode ser alterado para cada arquivo enviado.

O local do espaço de trabalho é fixo. Um caminho de rede mais rápido, uma borda próxima, um endpoint de protocolo ou o local de onde alguém envia não o alteram.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="Revisão do local do espaço de trabalho: escolha fixa na criação, valor atual em Settings e plano de cópia verificada para outro local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o local salvo em Informações do espaço de trabalho. Se os requisitos mudarem, crie um espaço de destino e confira as cópias antes de remover os dados de origem. <a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como o local é escolhido

O formulário carrega o catálogo atual e pré-seleciona um local sugerido pelo país ou continente da requisição. Se o catálogo não carregar, o formulário continua disponível e o servidor escolhe uma sugestão. Sem dados geográficos, o padrão é Sydney (`ap-southeast-2`). Um código enviado que não seja reconhecido é recusado com **Unknown location**.

O catálogo tem atualmente 46 cidades na América do Norte, América do Sul, Europa, Ásia-Pacífico, Oriente Médio e África. O nome da cidade é a opção mostrada na criação. Vários nomes podem corresponder ao mesmo bucket regional ou à mesma indicação de local do serviço. Nove opções em países membros da União Europeia usam a jurisdição da UE. Londres e Istambul ficam na Europa no catálogo, mas não usam esse mapeamento de jurisdição da UE.

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Seletor Location na criação do espaço de trabalho, com uma cidade escolhida antes de confirmar o local permanente." width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>O seletor Location aparece na criação porque não é possível mudar o local do espaço de trabalho depois. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Mude para o espaço de trabalho cujo local quer conferir.
2. Abra **Configurações → Informações do espaço de trabalho** e leia a linha **Local**, só para leitura. Ela mostra a cidade e, quando diferente, o código da região salvo entre parênteses.
3. Compare com a região registrada na decisão da organização sobre o local dos dados. Não deduza onde ficam os dados pela latência, geolocalização do IP ou endpoint de uma integração.
4. Se o local atual atender aos requisitos, mantenha-o. Não há controle de salvar o local.
5. Se precisar de outro local, abra **Criar espaço de trabalho**, escolha o **Local** de destino e, se quiser, defina um limite de armazenamento que caiba na capacidade não alocada da conta.
6. Copie ou envie uma amostra controlada ao novo espaço. Confira nome, tamanho exato em bytes, conteúdo e espaço de destino antes de migrar todos os dados.
7. Em **Destination access**, recrie membros, credenciais de API, links de compartilhamento, solicitações de arquivos e destinos de automação conforme necessário. Esses registros vinculados ao espaço não se tornam recursos do destino só porque os bytes foram copiados.
8. Mantenha a origem até conferir contagens e bytes e até que destinatários ou integrações usem os novos links. Excluir o espaço de origem remove definitivamente arquivos restantes, versões, lixeira, compartilhamentos e membros.

## Detalhes do roteamento que não mudam o local

- A posição aproximada de quem envia pode ser registrada nos metadados de origem quando a configuração do espaço está ativada. Isso não define onde fica o objeto.
- Envios e downloads pelo navegador usam URLs de objetos assinadas, de curta duração, para o bucket do espaço. A requisição pode passar pela rede da Cloudflare sem mudar a escolha salva.
- Clientes compatíveis com S3 usam a região de assinatura e o endpoint do gateway documentados. Essa configuração de protocolo não prova que o espaço de trabalho mudou de local.
- Os metadados mantêm a região do espaço ao copiar dentro dele. Um espaço de destino grava novos registros conforme seu próprio local.

## Erros e recuperação

**Location is fixed when a workspace is created.** O servidor retorna HTTP 409 para qualquer tentativa de alterar `default_region`. Nenhuma função ou permissão pode contornar isso. Crie um espaço no local necessário e faça uma migração verificada.

**Couldn't load the list of locations. Try again.** Repita a requisição do catálogo. Se ele continuar indisponível, você pode criar sem escolher manualmente. O servidor usará sua sugestão geográfica atual.

**Escolha um local para este espaço de trabalho.** O seletor carregou, mas nenhuma opção está selecionada. Escolha a cidade aprovada antes de enviar.

**Only … GB of your plan is unallocated.** O limite opcional do destino supera a alocação restante em GB inteiros. Reduza o novo limite, diminua o de outro espaço seu ou adicione armazenamento.

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** A escolha da região não depende do plano, mas um proprietário no plano Gratuito com três espaços só pode criar o destino da migração após mudar para um plano maior ou reduzir quantos espaços possui.

## Resultado esperado

A seção Informações do espaço de trabalho mostra o mesmo local fixo após atualizar. Se foi preciso migrar, o espaço de destino mostra o local escolhido separadamente. As cópias conferidas ficam acessíveis lá antes de qualquer limpeza irreversível da origem.

## Guias relacionados

- [Crie um espaço de trabalho e escolha o local](/workspaces/create-and-choose-region)
- [Mude de espaço de trabalho](/account/switch-workspaces)
