---
{
  "articleId": "hc-api-key-full-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie com segurança uma chave de API com acesso total",
  "summary": "Crie uma chave Acesso total com controles explícitos de alcance, protocolo, origem, uso e validade. Teste a alteração necessária e o limite configurado.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts e apps/api/src/middleware.ts. Status em produção: o fluxo de trabalho revisado de Acesso total aguarda verificação ao vivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "chave de API com acesso total",
    "operações com chaves de API",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Acesso total** permite todas as classes de operação dentro do alcance da credencial definido pelos demais controles. A função do membro da conta e todos os controles configurados continuam valendo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher Acesso total, evitar restrições de IP para SFTP e ativar credenciais S3 separadas, testar as operações necessárias e comprovar um limite configurado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher Acesso total, evitar restrições de IP para SFTP e ativar credenciais S3 separadas, testar as operações necessárias e comprovar um limite configurado. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Decida se precisa de Acesso total

A interface descreve essa permissão como **Tudo o que sua conta pode fazer: ler, enviar, mover e excluir.** Escolha essa permissão para um cliente que precise fazer alterações de gerenciamento, como renomear, mover, criar compartilhamentos ou excluir. Para leitura, relatórios ou apenas entrada de arquivos, use uma permissão mais restrita.

## Etapas

1. Acesse **Perfil → Chaves de API**, pressione **Criar chave de API** e informe um nome que descreva a finalidade em **Para que serve?**.
2. Em **O que ela pode fazer?**, selecione **Acesso total** e leia o indicador **mais permissiva** antes de continuar.
3. Abra **Restrições e validade**, escolha apenas os protocolos usados pelo cliente e fixe um espaço de trabalho se o alcance de toda a conta for desnecessário.
4. Configure faixas de IP permitidas, horários de atividade, limites de uso e validade de 30 ou 90 dias quando forem adequados ao cliente. Não adicione uma faixa de IP a uma chave que precise usar SFTP.
5. Pressione **Gerar chave** e guarde o valor `dos_…`, exibido uma só vez. Para S3, expanda a linha, escolha **Ativar** em **Credenciais S3** e guarde o ID da chave de acesso separado, o segredo exibido uma só vez, o endpoint e a região antes de testar.
6. Tente ultrapassar um limite configurado sem causar dano, como usar um protocolo excluído ou outro espaço de trabalho. Confirme a recusa antes de usar a chave com dados de produção.

## Permissão efetiva

Acesso total não ignora a função atual do membro, políticas do espaço de trabalho, restrição a espaço de trabalho ou pasta, dados ocultos ou bloqueados, seleção de protocolos, condições de IP ou horário, limites de uso, limites do plano nem bloqueios de backup. Cada regra aplicável restringe a requisição.

Restringir a chave a uma pasta só é válido para WebDAV e S3. Para gerenciamento por REST, fixe um espaço de trabalho sem pasta de acesso restrito. Chaves restritas por IP não podem usar SFTP, pois o proxy não consegue verificar o endereço de origem da pessoa. Não é possível editar chaves após criá-las. **Duplicar configurações** gera um novo segredo quando é preciso mudar restrições.

O valor `dos_…` só aparece no diálogo **is ready**, e o segredo S3 só aparece ao ativar suas credenciais. Revogar exclui a linha da chave de forma irreversível e agenda a invalidação dos caches REST e S3. A autenticação em cache pode continuar válida por até cinco minutos. Pare o cliente e confirme que todas as credenciais retiradas de uso são recusadas antes de considerar o acesso encerrado.

## Resultado esperado

A credencial executa a alteração de gerenciamento e a leitura específicas de que o cliente precisa. O espaço de trabalho, protocolo, origem ou período excluído de propósito continua inacessível.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para criar chave de API com acesso total com segurança: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para criar chave de API com acesso total com segurança: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
