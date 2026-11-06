---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva erros de bloqueio e permissão do WebDAV",
  "summary": "Distinga recusas de permissão 403, conflitos de pré-condição 412 e bloqueios de conteúdo 423 no WebDAV. Tente de novo só após corrigir a causa informada.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts e apps/api/src/lib/backup-lock.ts. Erros em produção não foram reproduzidos.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "erros de bloqueio e permissão WebDAV",
    "operações de unidade montada WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
Clientes WebDAV costumam resumir respostas diferentes como “permissão negada” ou “arquivo bloqueado”. Preserve o status e o corpo HTTP antes de mudar credenciais: o dosya usa 403 para recusa de autorização/política, 412 para pré-condição de estado não atendida, 423 para conteúdo protegido e 429 para limite de requisições ou uso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: registrar status WebDAV, corrigir a permissão citada no 403, conciliar a pré-condição 412 e resolver o bloqueio de produto 423." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: registre o status WebDAV, corrija a permissão citada no 403, concilie a pré-condição 412 e resolva o bloqueio de produto 423. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O dosya anuncia bloqueio WebDAV classe 2 por compatibilidade. Um LOCK normal recebe um token opaco com tempo limite de uma hora. Esse token não é um bloqueio persistente de conteúdo do dosya. Respostas 423 reais vêm de proteção de arquivo/pasta, bloqueio ancestral, destino Vault selado ou backup WordPress bloqueado.

## Etapas

1. Pare tentativas automáticas e anote verbo, caminho de origem, caminho de destino, status HTTP, resposta, horário e versão do cliente. Remova cabeçalhos de autorização e segredos `dos_…` antes de salvar um registro.
2. Para 403, leia o corpo: escopo da chave, seleção de WebDAV, condições de IP/horário da chave/função, fixação a espaço de trabalho, participação, permissão WebDAV da função, ação, visualização inteligente, política de extensões e pasta de acesso restrito exigem soluções diferentes.
3. Para 412 **Precondition Failed**, atualize o alvo e compare com o item local. `If-Match` impede a substituição após mudança de ETag. `If-None-Match: *` ou `Overwrite: F` impedem a substituição de um nome que já existe.
4. Para 423 **Locked**, confira o alvo e cada pasta ancestral do destino no dosya. Desbloqueie pelo controle de arquivo, pasta, Vault ou backup correspondente. Repetir WebDAV UNLOCK não contorna bloqueios do produto.
5. Para 429, pause trabalho simultâneo e respeite `Retry-After`. O dosya limita 1.200 requisições/minuto por IP, 600 por usuário, além dos limites explícitos de uso da chave ou função.
6. Repita uma operação não destrutiva após a causa mudar e atualize a pasta que a contém. Se o status persistir, guarde as evidências e peça ajuda sem ampliar permissões não relacionadas.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Visão geral do WebDAV do dosya com etapas Get API Key, Connect e Browse para o fluxo de unidade montada." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do WebDAV do dosya com etapas Get API Key, Connect e Browse para o fluxo de unidade montada. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Uma chave só de leitura retorna 403 antes de gravar. MOVE exige escopo total e permissão para renomear se o nome muda, para enviar se a pasta pai muda e para excluir ao substituir um destino existente. Se a origem ou o destino estiver bloqueado, a resposta é 423. Um destino alterado simultaneamente pode retornar 409 com pedido para tentar de novo, em vez de 412.

Evite excluir e recriar a montagem como primeira resposta. Isso pode apagar detalhes úteis do status e não muda a função no servidor, o bloqueio, o escopo da chave nem a pré-condição de conteúdo.

## Resultado esperado

O cliente só tenta de novo após corrigir a causa do status: 403 após corrigir permissão ou política, 412 após conciliar estado alterado, 423 após desbloqueio autorizado ou 429 após o intervalo entre tentativas. Nenhum limite de acesso é ampliado só para silenciar a mensagem.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Conecte o dosya ao Cyberduck](/integrations/webdav-cyberduck)
