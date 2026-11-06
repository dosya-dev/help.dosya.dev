---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrigir endpoint ou região divergentes no S3",
  "summary": "Corrija o caminho base S3 do dosya, o endereçamento por caminho, o bucket do espaço de trabalho e os dados de assinatura. Use us-east-1 como padrão publicado e testado do cliente.",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Corrigir endpoint ou região divergentes no S3” conforme a implementação lançada em 2026-10-14: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 corrigir endpoint região",
    "detalhes de confiabilidade da conexão compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
O gateway S3 do dosya fica sob o host da API. A configuração lançada usa endpoint `https://api.dosya.dev/s3`, região publicada `us-east-1`, endereçamento por caminho e nome de bucket igual ao ID do espaço de trabalho, como `wks_…`. A região preenche um campo obrigatório do cliente. O gateway não exige uma única região fixa para assinatura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para corrigir endpoint ou região S3: defina https://api.dosya.dev/s3, mantenha o caminho base /s3. Use o valor publicado us-east-1, outra região com assinatura consistente é aceita. Ative endereçamento de bucket por caminho, envie /s3/{workspace-id}/{key}. Liste um prefixo permitido após corrigir, confira as chaves de objeto retornadas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como corrigir endpoint ou região S3: de “Defina o endpoint como https://api.dosya.dev/s3, mantenha o caminho base /s3.”, passa por “Use o valor publicado us-east-1, outra região com assinatura consistente é aceita.” e “Ative endereçamento de bucket por caminho, envie /s3/{workspace-id}/{key}.” e termina em “Liste um prefixo permitido após corrigir, confira as chaves de objeto retornadas.”. <a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use uma credencial S3 cuja chave de API permita o **Gateway S3**. O usuário ainda deve ser membro do espaço de trabalho do bucket, e sua função precisa de acesso S3. Listar objetos também exige acesso a arquivos.

A região de assinatura é uma configuração do protocolo, não o local físico de armazenamento dos bytes enviados. O dosya salva novos objetos na região configurada do espaço de trabalho. As instruções do cliente e a resposta de compatibilidade publicam `us-east-1`. A verificação da assinatura deriva a chave de assinatura da região e do serviço escritos no escopo da credencial de cada requisição.

## Etapas

1. Abra o perfil do cliente sem expor o segredo e compare o endpoint caractere por caractere com `https://api.dosya.dev/s3`.
2. Use `us-east-1` na configuração publicada e testada em produção. Outra região não é divergência por si só se o cliente usar o mesmo valor de forma consistente no escopo da credencial e na chave de assinatura.
3. Ative o endereçamento por caminho para que a requisição tenha o formato `/s3/{workspace-id}/{key}`, em vez de um subdomínio do espaço de trabalho.
4. Defina o bucket como o ID exato do espaço retornado pelo dosya, não o nome exibido, slug ou nome de pasta.
5. Teste de novo com uma listagem restrita da raiz ou requisição `HEAD`. Para **SignatureDoesNotMatch**, confira em conjunto o segredo, o caminho canônico, os parâmetros de consulta, os cabeçalhos assinados, o hash do corpo, a data, a região e o serviço. Mudar só a região não corrige outra falha de assinatura.
6. Se funcionar, liste um prefixo de teste permitido e confira os nomes das chaves retornadas antes de retomar a carga normal do cliente.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para corrigir endpoint ou região divergentes no S3: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para corrigir endpoint ou região divergentes no S3: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente assina o caminho real `/s3` da requisição e acessa o bucket do espaço de trabalho pretendido. Uma listagem válida só retorna espaços e objetos permitidos pela chave de API, função do membro e pasta opcional de acesso restrito.

**InvalidAccessKeyId** indica ID de acesso S3 desconhecido ou revogado. **SignatureDoesNotMatch** indica que cliente e gateway calcularam requisições canônicas ou chaves de assinatura diferentes. Não prova que uma região diferente de `us-east-1` causou a falha. **NoSuchBucket** indica ID de espaço de trabalho incorreto ou indisponível para o usuário.

## Guias relacionados

- [Conectar com ferramentas compatíveis com S3](/integrations/s3-connect)
- [Resolver problemas de acesso S3](/troubleshooting/s3)
