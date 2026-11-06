---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver acesso negado a um prefixo S3",
  "summary": "Confira o bucket, o prefixo relativo, o espaço de trabalho ou a pasta de acesso restrito da chave de API, as permissões da função e o escopo de leitura antes de ampliar o acesso.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Resolver acesso negado a um prefixo S3” conforme a implementação lançada em 2026-10-14: `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/lib/s3/operations/put-object.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 resolver prefixo negado",
    "detalhes de confiabilidade da conexão compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
O alcance S3 é a interseção de protocolo, escopo, espaço de trabalho e pasta de acesso restrito da chave de API, função do usuário como membro, condições de IP e horário e limites de uso. Não é possível editar chaves existentes para ampliar essa interseção.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para resolver acesso negado a um prefixo S3: associe o bucket ao espaço de trabalho vinculado à chave, use seu ID wks_… exato. Resolva a chave solicitada sob a pasta de acesso restrito, mantenha-a relativa à pasta. Use escopo de leitura ou acesso total para listar, a função do membro também deve permitir leitura. Duplique configurações só para ampliar o acesso, nunca amplie a chave antiga no lugar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como resolver acesso negado a um prefixo S3: de “Associe o bucket ao espaço de trabalho vinculado à chave, use seu ID wks_… exato.”, passa por “Resolva a chave solicitada sob a pasta de acesso restrito, mantenha-a relativa à pasta.” e “Use escopo de leitura ou acesso total para listar, a função do membro também deve permitir leitura.” e termina em “Duplique configurações só para ampliar o acesso, nunca amplie a chave antiga no lugar.”. <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Expanda a chave em **Perfil → Chaves de API** e leia **Protocolos**, **Espaço de trabalho** e, se houver, **Pasta**. A pasta de acesso restrito aparece como raiz S3, por isso as chaves de objeto são relativas a ela.

Recusas comuns incluem **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** e **API key scope 'upload' cannot list files**.

## Etapas

1. Compare o bucket configurado com o ID do espaço de trabalho vinculado à chave. Corrija o cliente se ele indicar outro espaço ou um nome exibido.
2. Remova do prefixo solicitado o caminho superior à pasta de acesso restrito. Para uma chave restrita a `Projects`, peça `2026/report.pdf`, não `Projects/2026/report.pdf`.
3. Confira se a pasta de acesso restrito ainda existe e não está na lixeira, e se a restrição atual do membro ainda contém a pasta da credencial.
4. Confira se a operação corresponde ao escopo da chave: leitura ou acesso total para listar, envio ou acesso total para novos objetos.
5. Confira na função do membro o acesso S3, o acesso a arquivos para listar, a permissão de envio para gravar e a de criar pastas para os segmentos de prefixo ausentes.
6. Se for mesmo preciso ampliar o alcance, use **Duplicar configurações**, escolha o novo alcance mais restrito possível para o espaço de trabalho ou a pasta, gere e ative as credenciais S3. Teste de novo antes de revogar a chave antiga.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para resolver acesso negado a um prefixo S3: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para resolver acesso negado a um prefixo S3: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente opera dentro da subárvore permitida do espaço de trabalho, sem ganhar acesso acima dela. Outra pasta de acesso restrito exige uma chave substituta: as chaves do dosya seguem a lógica de criar e revogar, em vez de permitir editar o alcance.

Quando só é preciso gravar, uma chave só de envio pode estar correta mesmo com a listagem negada. Verifique o objeto criado no app web do dosya ou com outra identidade autorizada a ler, em vez de ampliar essa credencial de envio só para confirmar.

## Guias relacionados

- [Conectar com ferramentas compatíveis com S3](/integrations/s3-connect)
- [Resolver problemas de acesso S3](/troubleshooting/s3)
