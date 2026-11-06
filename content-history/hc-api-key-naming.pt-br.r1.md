---
{
  "articleId": "hc-api-key-naming",
  "locale": "pt-br",
  "revision": 1,
  "title": "Nomeie a chave de API pelo responsável e pela finalidade",
  "summary": "Use um nome pesquisável de até 64 caracteres que identifique cliente e finalidade. Se precisar mudar o rótulo, substitua a credencial com segurança.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts e apps/api/src/lib/api-key-limits.ts. Status em produção: o fluxo reescrito de nomeação e substituição ainda não foi conferido ao vivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "nomear chaves de API",
    "operações com chaves de API",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
O nome da chave de API é um rótulo pesquisável salvo junto à credencial. O dosya não o separa em campos de responsável, ambiente ou finalidade. Rótulos duplicados são permitidos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher padrão de cliente/finalidade, informar nome de até 64 caracteres, encontrar a linha com chave parcialmente oculta pela busca e substituí-la se o rótulo ficar desatualizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher padrão de cliente/finalidade, informar nome de até 64 caracteres, encontrar a linha com chave parcialmente oculta pela busca e substituí-la se o rótulo ficar desatualizado. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha um padrão útil

Em **Perfil → Chaves de API**, o diálogo **Criar chave de API** pergunta **Para que serve?** e sugere `e.g. rclone backup`. Um padrão prático é `client-environment-owner` ou `client-purpose`, como `rclone-prod-ops`. É uma escolha de organização, não um formato exigido pelo servidor.

## Etapas

1. Identifique o único app, ambiente e equipe ou pessoa responsável pela credencial.
2. Crie um rótulo curto com dados que a diferenciem, sem segredos, dados de clientes ou números de chamados temporários.
3. Informe o rótulo em **Para que serve?** e respeite o limite de 64 caracteres.
4. Defina as permissões e restrições, pressione **Gerar chave** e guarde o valor `dos_…` exibido uma única vez, separado do rótulo.
5. Volte à tabela de chaves de API e use **Buscar nome ou prefixo** para confirmar que encontra a nova linha sem ambiguidade.
6. Se o rótulo ficar incorreto depois, copie as configurações para uma chave substituta com nome correto, migre o cliente e revogue a antiga.

## Validação e identidade

Os erros exatos da API são `Name is required` e `Name must be 64 characters or less`. O texto de ajuda web diz **É só um rótulo para você reconhecer a chave depois.** O nome não é uma credencial de autenticação e não precisa ser único.

A lista mostra um identificador parcial, com os demais caracteres ocultos, e permite buscar por nome ou prefixo salvo. Não se pode editar nomes existentes. A substituição cria outro segredo. Atualize o cliente antes de revogar a chave antiga.

A conta pode ter até 20 chaves de API. O plano gratuito permite 3. Linhas vencidas continuam contando até serem excluídas.

## Resultado esperado

Você reconhece a linha pelo rótulo e pelo identificador parcial, sem revelar a credencial, e consegue relacioná-la a um cliente antes de renovar ou revogar a chave.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência de nomeação da chave de API pelo responsável e finalidade: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de nomeação da chave de API pelo responsável e finalidade: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
