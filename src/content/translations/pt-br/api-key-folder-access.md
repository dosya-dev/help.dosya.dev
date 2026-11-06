---
{
  "articleId": "hc-api-key-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restrinja uma chave de API a uma pasta do espaço de trabalho",
  "summary": "Restrinja uma credencial a uma pasta para WebDAV ou S3, confira a subárvore montada e saiba o que acontece ao mover a pasta para a lixeira ou excluí-la permanentemente.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts e apps/web/src/components/api-keys/api-keys-section.tsx. Status em produção: o comportamento da pasta de acesso restrito ao vivo ainda precisa ser conferido após a publicação.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "chave de API restrita a pasta",
    "chave do espaço de trabalho",
    "pasta de acesso restrito",
    "credencial restrita",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
A pasta de acesso restrito torna a subárvore escolhida a raiz visível para a credencial. Essa restrição é aplicada nos gateways WebDAV e S3, não em REST nem SFTP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Quatro painéis: escolher pasta de acesso restrito, preparar credenciais WebDAV ou S3 de exibição única, conferir permissão do protocolo na função e recusar caminho de pasta irmã." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher pasta de acesso restrito, preparar credenciais WebDAV ou S3 de exibição única, conferir permissão do protocolo na função e recusar caminho de pasta irmã. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Combinação compatível

Abra **Perfil → Chaves de API**, escolha **Criar chave de API** e expanda **Restrições e validade**. Em **Até onde ela alcança?**, selecione um espaço de trabalho e use **Escolher pasta…**. O seletor tem o título **Limitar a chave a uma pasta** e a confirmação **Selecionar pasta**.

Selecione **WebDAV** ou **Gateway S3** em Protocolos. A função do espaço de trabalho precisa incluir `access_webdav` para WebDAV ou `access_s3` para S3. REST comum responde em JSON com `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`. Já o cliente SFTP informa a falha de autenticação ou de requisição do gateway.

## Etapas

1. Crie uma estrutura descartável no espaço de trabalho, com um arquivo dentro da pasta de acesso restrito pretendida e outro em uma pasta irmã.
2. No diálogo da chave, escolha a permissão de operações necessária, fixe o espaço de trabalho, selecione a pasta por **Escolher pasta…** e permita WebDAV ou S3.
3. Gere o segredo `dos_…` para WebDAV. Para S3, expanda a chave salva, escolha **Ativar** em **Credenciais S3** e copie **ID da chave de acesso**, **Chave de acesso secreta**, **Endpoint** e **Região**, exibidos uma só vez.
4. Confirme que a função do membro tem a permissão do protocolo. Monte WebDAV ou acesse o espaço de trabalho via S3 e confirme que a raiz começa na pasta selecionada.
5. Leia ou grave o item de teste permitido nessa subárvore, conforme a permissão escolhida para a chave.
6. Faça uma requisição ao caminho da pasta irmã e confirme a recusa. Registre o limite verificado e depois revogue a chave descartável.

## Ciclo de vida da pasta de acesso restrito

Escopo, protocolo, função atual do membro, bloqueios e outras condições da chave continuam valendo. WebDAV retorna textos como `This API key is not permitted to use WebDAV` ou `This role is not permitted to use WebDAV`. S3 retorna XML `AccessDenied` com a mensagem equivalente de gateway ou função. A restrição do próprio membro a uma pasta pode limitar ainda mais a credencial. Uma combinação incompatível retorna `This API key is anchored outside your permitted folder`.

Mover a pasta de acesso restrito para a lixeira faz WebDAV e S3 responderem `This API key's anchor folder is no longer available`. Restaurar a pasta ao estado ativo pode tornar seu ID utilizável de novo. Excluir permanentemente essa pasta ou uma subárvore que a contenha exclui todas as chaves restritas a ela e limpa seus caches de autenticação REST/S3. A remoção dessas chaves é irreversível.

Mover ou renomear uma pasta ativa de acesso restrito mantém o ID armazenado. Os clientes veem a mesma subárvore no novo local ou com o novo nome, sem receber uma credencial com outro escopo.

## Resultado esperado

A raiz do protocolo expõe a pasta selecionada e seus descendentes. Dados de pastas irmãs ficam inacessíveis. Se a pasta restrita for movida para a lixeira ou excluída permanentemente, o acesso é recusado e o alcance não aumenta.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Controles de restrição de chaves de API do dosya para limites de espaço de trabalho, pasta e protocolo." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Combine a pasta de acesso restrito com uma permissão de operações adequada. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Escolha a permissão da chave](/developers/api-key-scopes)
- [Restrinja um membro a uma pasta](/workspaces/folder-access)
