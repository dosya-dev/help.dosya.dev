---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trocar uma chave de acesso S3 sem interrupção",
  "summary": "Crie e ative outra chave de API com S3, salve o segredo exibido só uma vez, migre e teste todos os clientes. Depois, revogue com segurança a chave antiga.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Trocar uma chave de acesso S3 sem interrupção” conforme a implementação lançada em 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`, `apps/web/src/lib/api-keys.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito. A correção específica do cache de revogação foi conferida no código em 2026-10-22 contra apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts e testes específicos de chave de API e cache. A data lastReviewed do artigo completo não mudou. Nenhuma credencial de produção foi usada.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 trocar chave de acesso com segurança",
    "detalhes de confiabilidade da conexão compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
Uma credencial S3 pertence a uma chave de API do dosya e não pode ser regenerada na mesma chave. A troca segura cria outra chave de API, ativa um novo par S3, comprova seu funcionamento, migra os clientes e só então revoga a linha antiga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para trocar uma chave de acesso S3 sem interrupção: duplique as restrições da chave de API antiga, preserve espaço de trabalho, pasta, escopo e limites. Ative S3 na substituta e gere-a, salve o ID de acesso e o segredo exibido só uma vez. Migre todos os clientes S3 à nova chave, comprove o sucesso de uma requisição com escopo restrito. Revogue a chave antiga após migrar, exija a recusa do ID de acesso dela." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como trocar uma chave de acesso S3 sem interrupção: de “Duplique as restrições da chave de API antiga, preserve espaço de trabalho, pasta, escopo e limites.”, passa por “Ative S3 na substituta e gere-a, salve o ID de acesso e o segredo exibido só uma vez.” e “Migre todos os clientes S3 à nova chave, comprove o sucesso de uma requisição com escopo restrito.” e termina em “Revogue a chave antiga após migrar, exija a recusa do ID de acesso dela.”. <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Liste todos os usos do ID da chave de acesso antiga. Registre escopo, protocolo S3, espaço de trabalho ou pasta de acesso restrito, faixas de IP, horários ativos, validade e limites de uso da chave de origem. **Duplicar configurações** copia as restrições visíveis, mas deixa os limites de uso em branco e redefine a validade como **Nunca expira**.

O novo segredo S3 de 40 caracteres aparece só uma vez. Guarde-o no gerenciador de segredos do cliente. Não o coloque na linha de comando, em capturas de tela ou em chamados.

## Etapas

1. Abra **Perfil → Chaves de API**, expanda a chave antiga e escolha **Duplicar configurações**.
2. Dê à nova chave um nome que identifique a troca, restaure os limites de uso e a validade necessários, mantenha **Gateway S3** ativo e escolha **Gerar chave**.
3. Expanda a nova linha, selecione **Ativar** e salve o novo **ID da chave de acesso**, a **Chave de acesso secreta**, o endpoint e a região de **Credenciais S3**.
4. Configure um cliente de teste com o novo par. Verifique uma operação permitida pelo escopo no espaço de trabalho ou prefixo pretendido.
5. Substitua o par antigo em todos os clientes de produção, reinicie ou recarregue cada um conforme necessário e confirme que as requisições bem-sucedidas usam a nova chave.
6. Na linha da chave de API antiga, escolha **Revogar** e confirme o diálogo irreversível. Depois, use requisições inofensivas para verificar se o ID S3 antigo é recusado com **InvalidAccessKeyId**, considerando o intervalo do cache descrito abaixo.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para trocar uma chave de acesso S3 sem interrupção: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para trocar uma chave de acesso S3 sem interrupção: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Novas requisições se autenticam com o par substituto. Excluir a chave de API antiga inicia a invalidação do cache normal dela e do cache da credencial S3 vinculada. Outra instância isolada do worker ou cache de borda pode manter a autorização brevemente após a confirmação na interface. O TTL do cache de chaves de API é de cinco minutos. Continue usando a substituta testada e envie requisições inofensivas com o par antigo até ele ser recusado. Não há interrupção quando os dois pares coexistem até o fim dos testes.

Se não conseguir ativar um novo par S3, confira se a substituta inclui S3, não expirou e está vinculada a um espaço de trabalho onde a função do usuário permite S3. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** confirma que não é possível trocar o segredo na mesma chave.

## Guias relacionados

- [Conectar com ferramentas compatíveis com S3](/integrations/s3-connect)
- [Resolver problemas de acesso S3](/troubleshooting/s3)
