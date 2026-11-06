---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "pt-br",
  "revision": 1,
  "title": "Substituir uma chave de API de automação",
  "summary": "Substitua uma credencial de automação sem interrupção, teste o novo segredo e revogue a chave antiga para que toda requisição posterior use o acesso desejado.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts e apps/api/src/lib/api-key-limits.ts. O comportamento de “Substituir uma chave de API de automação” não foi testado em produção. Esta revisão aguarda publicação. Correção revisada localmente no código em 2026-10-22 com base em apps/web/src/lib/api-keys.ts (emptyDraft e draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx e apps/web/src/pages/profile/shared.tsx. Confirmados o caminho por Perfil, os limites de uso vazios ao duplicar e o padrão Nunca expira. A imagem histórica do fluxo foi conferida visualmente, e suas limitações estão descritas abaixo. Nenhuma requisição em produção.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "substituir chave de API de automação",
    "automação Zapier e n8n",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
Substitua uma chave de API mantendo as credenciais antiga e nova ativas juntas só pelo tempo necessário para testar a nova. Chaves do dosya não podem ser editadas, e o segredo `dos_…` completo só aparece uma vez. Salve-o diretamente no campo criptografado de credenciais da automação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Mapa histórico de troca de chave de API em quatro etapas. Chama a entrada de Settings e sugere copiar limites. O fluxo atual usa Profile → API keys. Duplicate settings inicia os limites de uso vazios e a validade em Never expires." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa histórico usa Settings e sugere que os limites de uso são copiados. Siga as etapas atuais abaixo: abra **Profile → API keys** e restaure explicitamente os limites de uso e a validade após **Duplicate settings**. A última etapa continua sendo revogar a chave antiga e conferir a substituta. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **Perfil → Chaves de API**, expanda a chave usada pela automação e anote **Permissão**, **Protocolos**, **Alcance**, validade, lista de IPs permitidos e horários ativos.
2. Escolha **Duplicar configurações** e dê um nome distinto à substituta. Confira permissão, protocolos, alcance, faixas de IP e horários ativos preenchidos. Os limites de uso começam vazios, e a validade começa em **Nunca expira**. Insira de novo os limites e a validade desejados antes de criar a substituta. Restrinja o acesso se a automação precisar de menos.
3. Copie a chave recém-criada da janela **is ready** antes de fechá-la. O dosya não pode revelar esse segredo novamente.
4. Substitua a credencial no Zapier, n8n ou sistema que faz as chamadas. Execute uma leitura ou envio compatível com o escopo da chave e confirme o sucesso.
5. Volte à lista de chaves e compare **Último uso**. Confirme que o teste foi feito com a substituta, sem depender de um resultado em cache.
6. Expanda a linha antiga, escolha **Revogar**, aprove a exclusão irreversível e execute a mesma automação mais uma vez para provar que só a chave nova funciona.

Uma chave revogada é recusada assim que sua entrada no cache é removida. A interface confirma **Chave revogada** e informa que tudo que ainda a usar será recusado. Uma conta grátis pode ter 3 chaves, e toda conta tem um máximo absoluto de 20. Revogue primeiro uma chave sem uso se a criação indicar o teto. Revogar uma chave `wp_site` também desconecta esse site WordPress. Substitua essas credenciais pelo fluxo de conexão do site.

## Resultado esperado

A linha da substituta tem as restrições desejadas, a automação em produção funciona com o segredo recém-salvo e requisições com a chave antiga são recusadas na autenticação. Mantenha o segredo novo no armazenamento de credenciais da automação, não em uma anotação de tarefa nem no registro de execução.

## Guias relacionados

- [Conectar o Zapier](/integrations/zapier)
- [Conectar o n8n](/integrations/n8n-connect)
