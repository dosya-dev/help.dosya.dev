---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "pt-br",
  "revision": 1,
  "title": "Definir endpoint e região num cliente S3",
  "summary": "Configure um cliente S3 com endpoint exato do dosya, região de assinatura us-east-1, endereçamento por caminho, bucket do espaço de trabalho e credenciais exibidas uma vez.",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Definir endpoint e região num cliente S3” conforme a implementação lançada em 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/web/src/lib/integrations.ts`, `packages/prod-smoke/src/lanes/s3.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "S3 endpoint região",
    "fluxos de uso de clientes de protocolo",
    "ajuda dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
Crie credenciais S3 a partir de uma chave de API existente do dosya. Configure então os valores exatos do gateway retornados pelo diálogo da versão lançada. O segredo S3 não pode ser recuperado após fechar esse diálogo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas para definir endpoint e região num cliente S3: ative S3 nas configurações da chave de API, exija a restrição S3 gateway. Copie o ID de acesso e o segredo exibido uma vez, salve ambos antes de fechar o diálogo. Configure endpoint /s3 e us-east-1, selecione endereçamento por caminho. Liste um prefixo de chave permitido, exija tanto escopo da API quanto função do membro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como definir endpoint e região num cliente S3: de “Ative S3 nas configurações da chave de API, exija a restrição S3 gateway.”, passa por “Copie o ID de acesso e o segredo exibido uma vez, salve ambos antes de fechar o diálogo.” e “Configure endpoint /s3 e us-east-1, selecione endereçamento por caminho.” e termina em “Liste um prefixo de chave permitido, exija tanto escopo da API quanto função do membro.”. <a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Em **Perfil → Chaves de API**, use uma chave sem restrições de protocolo ou que inclua **Gateway S3** explicitamente. Uma chave vinculada a um espaço de trabalho também exige participação atual e função com acesso S3. Chaves expiradas não podem ser ativadas.

Escolha **Somente leitura**, **Somente envio** ou **Acesso total** conforme a tarefa e restrinja a chave ao espaço de trabalho ou à pasta quando possível. A pasta de acesso restrito vira a raiz S3 visível à credencial.

## Etapas

1. Expanda a linha da chave de API pretendida e escolha **Ativar** na seção S3. Se não houver chave, crie uma e inclua **Gateway S3** nas restrições de protocolo.
2. Em **Credenciais S3**, copie **ID da chave de acesso** e **Chave de acesso secreta** para um perfil protegido do cliente antes de fechar o diálogo.
3. Defina **Endpoint** como `https://api.dosya.dev/s3` e **Região** como `us-east-1`, exatamente como exibidos.
4. Ative o endereçamento por caminho e use o ID exato do espaço de trabalho como nome do bucket.
5. Execute uma listagem do bucket ou prefixo que não altere dados e seja permitida pelo escopo da chave e pela função. Uma chave só de envio não pode listar arquivos existentes.
6. Confirme que o espaço esperado aparece e que uma chave conhecida e permitida é retornada. Depois remova as credenciais do histórico do terminal ou dos arquivos temporários.

## Resultado esperado

O cliente acessa o dosya por AWS Signature V4 em `/s3/{workspace-id}/…`. A chave de acesso continua visível na linha da chave de API. Reabrir **Credenciais S3** mostra que o segredo não é recuperável e que substituí-lo exige outra chave de API.

Se **Ativar** não aparecer, confira a restrição de protocolo e a validade da chave. O servidor recusa criar credenciais S3 se a chave excluir S3 ou estiver expirada, se a participação no espaço de trabalho tiver terminado ou se a função não tiver acesso S3.

## Guias relacionados

- [Conectar com WebDAV](/integrations/webdav)
- [Restringir acesso por protocolo](/developers/api-key-protocols)
