---
{
  "articleId": "hc-workspace-policy-member-test",
  "locale": "pt-br",
  "revision": 1,
  "title": "Testar uma mudança de política como membro comum",
  "summary": "Valide uma política do espaço de trabalho na sessão de um membro comum, registre a recusa ou o sucesso exato e diferencie efeitos de função, página, alcance e configurações em cache.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-member-test",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/settings.tsx, apps/web/src/pages/role-create.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/kv-cache.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. As configurações em produção não foram alteradas.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "teste de política do espaço de trabalho como membro",
    "aplicação das políticas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "f210504dceff0c67ef343f038d1f0b0e64f9961abf4dd468e2b663065f85f124"
}
---
Valide a política com uma conta sem acesso de administrador. O acesso do proprietário pode esconder falhas de permissão. Teste uma operação controlada após a propagação da mudança de configuração ou função.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" alt="Mapa de teste com membro, em quatro etapas: confirmação exata do salvamento, função e alcance efetivos, atualização em 60 segundos e registro do resultado de uma ação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mude uma regra, aguarde Configurações atualizadas, Função atualizada ou Limite atualizado e registre um resultado representativo na sessão do membro. <a class="workflow-map-full" href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-member-test-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Registre função do membro, pasta de acesso restrito, espaço de trabalho ativo, cliente usado e política a alterar.
- Use conteúdo descartável cujo envio, compartilhamento, renomeação ou exclusão não afete outra pessoa.
- Os caches de configurações e participação podem continuar desatualizados por um breve período entre workers distribuídos.

## Etapas

1. Como administrador autorizado, mude uma política ou permissão e aguarde a confirmação: **Configurações atualizadas**, **Função atualizada** ou **Limite atualizado — Seu limite máximo foi salvo.**
2. Em **Equipe**, confira a função do membro de teste e **Espaço de trabalho inteiro** ou o nome da pasta.
3. Aguarde cerca de 60 segundos. Recarregue a aba do app web do membro ou reconecte o cliente de protocolo.
4. Confirme que o membro está no espaço de trabalho correto e consegue acessar a página necessária para o teste.
5. Execute exatamente uma ação representativa e registre o resultado visível ou o erro exato do servidor, sem repetir tentativas.
6. Compare o resultado com a política configurada, a permissão da função, o limite de acesso a pastas e qualquer condição de horário ativo, IP ou uso.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência para testar uma mudança de política como membro comum: controles de políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para testar uma mudança de política como membro comum: controles de políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entenda uma recusa

**You don’t have access to …** indica uma restrição de página. **You don’t have permission …** indica a permissão exigida pela operação. Um recurso ausente pode resultar de restrição a pastas ou conteúdo oculto. Mensagens de cota, extensão, senha, validade de links, horário ativo, IP e limite de requisições vêm de verificações separadas.

Mudar vários controles de uma vez deixa o resultado ambíguo. Restaure a configuração usada no teste quando terminar. Ações concluídas não são desfeitas se a política ficar mais restrita depois.

## Resultado esperado

A ação do membro comum é permitida ou recusada exatamente como prevê a única regra alterada. O registro do teste inclui espaço de trabalho, função, alcance, cliente, horário e mensagem.

## Solução de problemas

**O resultado corresponde à configuração antiga.** Aguarde um minuto, recarregue ou reconecte e faça uma nova requisição.

**O item não aparece na navegação.** Confira a permissão **Access …** correspondente antes da permissão da ação.

**O teste web passa, mas um protocolo falha.** Confira **Usar WebDAV**, **Usar o gateway S3** ou **Acesso SFTP**, além das condições de IP que o gateway pode aplicar.

## Guias relacionados

- [Defina políticas do espaço de trabalho](/workspaces/policies)
- [Escolha funções](/workspaces/roles)
