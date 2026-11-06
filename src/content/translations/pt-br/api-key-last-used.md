---
{
  "articleId": "hc-api-key-last-used",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira quando uma chave de API do dosya foi usada pela última vez",
  "summary": "Use Último uso na tabela de chaves de API como indício aproximado de atividade. Compare com o cliente responsável e só revogue depois de confirmar que não há uso.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts e apps/api/src/lib/usage-throttle.unit.test.ts. Status em produção: o tempo de atualização de Último uso ao vivo ainda não foi medido para esta revisão.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "último uso da chave de API",
    "operações com chaves de API",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
A coluna **Último uso** ajuda a manter as credenciais em ordem. É um indício de atividade atualizado com atraso, não um registro de auditoria de cada requisição nem uma prova de que um cliente foi desativado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Quatro painéis: localizar a linha exata da chave, expandir configurações, comparar Último uso aproximado com evidências do cliente e revogar só após um período sem atividade." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: localizar a linha exata da chave, expandir configurações, comparar Último uso aproximado com evidências do cliente e revogar só após um período sem atividade. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a tabela mostra

Abra **Perfil → Chaves de API**. Cada linha mostra Nome, Permissão, Protocolos, Alcance e Último uso. Ao expandir a linha, também aparecem Criado em, Expira, lista de IPs permitidos, horários de atividade e um identificador parcial mascarado da chave.

`Never` significa que o servidor não tem valor em `last_used_at`. O resumo marca a chave como **sem uso há mais de 90 dias** se o último uso registrado foi há mais de 90 dias. Para uma credencial nunca usada, a comparação usa `created_at`.

## Etapas

1. Pesquise pelo nome da chave ou pelo prefixo mascarado e expanda a linha correspondente. Não avalie uma credencial de nome parecido.
2. Compare Permissão, Protocolos, Alcance, Criado em, Expira e os detalhes dos controles com o inventário de clientes mantido pelo responsável.
3. Leia **Último uso** como data e hora aproximadas e anote se aparece o indicador de mais de 90 dias sem uso.
4. Confira os registros da integração e a análise de chaves de API do dosya em busca das chamadas recentes esperadas. Não copie o segredo para os diagnósticos.
5. Primeiro, desative ou substitua a credencial no cliente. Depois, observe um período sem atividade adequado a tarefas agendadas ou pouco frequentes.
6. Selecione **Revogar** só depois de identificar o responsável, aceite o aviso de irreversibilidade e monitore recusas inesperadas no cliente.

## Por que o valor pode demorar a mudar

REST, SFTP, WebDAV e S3 atualizam `last_used_at` como telemetria em segundo plano, sem garantia de registro. SFTP chega ao middleware REST pela requisição classificada do gateway, então o tráfego aceito atualiza o mesmo campo da chave. Cada instância isolada do worker grava no máximo uma vez por chave a cada 15 minutos. Uma requisição pode funcionar sem mudar o valor exibido na hora, e instâncias diferentes podem gravar em seus próprios intervalos.

Use a análise de uso ou evidências do app quando precisar do histórico exato de requisições. Último uso serve para encontrar candidatas à revisão, não para comprovar ausência de atividade.

## Resultado esperado

Para cada chave inesperada ou sem uso recente, há um responsável identificado e evidências do cliente. As linhas revogadas correspondem apenas a integrações confirmadas como inativas ou já migradas para uma credencial substituta.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para conferir o último uso de chave de API: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para conferir o último uso de chave de API: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
