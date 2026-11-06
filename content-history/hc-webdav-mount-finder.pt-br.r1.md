---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Monte o WebDAV do dosya no Finder do macOS",
  "summary": "Monte o espaço de trabalho ativo no Finder do macOS com a URL WebDAV do dosya, email como usuário e chave de API restrita. Depois diagnostique falhas de montagem.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts e funções de métodos WebDAV. Nenhuma montagem no Finder ou credencial em produção foi testada.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "montar WebDAV no Finder",
    "montagem de armazenamento na nuvem no macOS",
    "URL WebDAV do dosya",
    "chave WebDAV restrita"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
O Finder pode montar um espaço de trabalho do dosya como volume de rede. Use o endpoint mostrado para esse espaço de trabalho em **Integrações → WebDAV**. Ele contém ID do espaço de trabalho, rótulo de exibição codificado e barra final. O ID escolhe o espaço de trabalho. O nome final só rotula o volume, então renomear o espaço de trabalho não invalida uma montagem existente.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="Sequência WebDAV no Finder com endpoint do espaço de trabalho dosya, email da conta como usuário, chave de API como senha e volume montado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use o endereço HTTPS específico do espaço de trabalho e credenciais HTTP Basic. Confirme que o Finder mostra a árvore desejada do dosya. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Sua função no espaço de trabalho deve incluir **WebDAV access**. Se não incluir, a integração mostra **Sua função não permite usar WebDAV** e explica que as credenciais serão recusadas. Peça a um proprietário ou administrador para mudar a função antes de investigar o Finder.

Crie uma chave separada em **Perfil → Chaves de API**. Em **Restrições e validade → Até onde ela alcança?**, escolha **Somente os que eu escolher** e ative **WebDAV**. Uma chave **Somente leitura** lista e baixa. Use **Acesso total** só se o Finder precisar enviar, mover, renomear ou excluir. Você pode fixar a chave neste espaço de trabalho. Uma pasta de acesso restrito opcional torna essa pasta a raiz da montagem e oculta tudo acima ou ao lado dela, inclusive as visualizações inteligentes `Documents`, `Videos`, `Images`, `Shared` e `Deleted`.

Copie a chave ao aparecer e guarde-a com segurança. O Finder usa como usuário o email da conta do proprietário da chave no dosya e a chave `dos_…` completa como senha.

## Etapas

1. No dosya, mude para o espaço de trabalho a montar e abra **Integrações → WebDAV**.
2. Copie o endereço em **Endpoint e credenciais**. O formato é `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`. Mantenha a barra final.
3. No Finder, escolha **Go → Connect to Server…** ou pressione <kbd>Command</kbd>+<kbd>K</kbd>.
4. Cole o endereço HTTPS e selecione **Connect**.
5. Escolha autenticação de usuário registrado quando o Finder pedir. Digite o email da conta do proprietário da chave de API em **Name** e cole a chave `dos_…` em **Password**.
6. Conclua a conexão e abra o novo volume do Finder. Confira uma pasta conhecida e baixe um arquivo pequeno de teste. Com uma chave que permita gravação, crie uma pasta descartável e remova-a após verificar.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página de integração WebDAV do dosya com endpoint do espaço de trabalho e instrução de conexão do Finder do macOS visíveis." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A integração fornece o endpoint exato do espaço de trabalho ativo e informa autenticação por email e chave de API. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Solução de problemas

- Pedidos repetidos de credenciais costumam indicar par Basic recusado. Confirme que o usuário é o email do proprietário da chave, a senha começa com `dos_`, a chave está ativa e seus protocolos incluem WebDAV. Um par malformado ou inválido retorna `Unauthorized`.
- **This API key is pinned to a different workspace** indica que endereço e chave apontam a espaços de trabalho diferentes. Copie o endpoint de novo após mudar para o espaço de trabalho fixado.
- **This role is not permitted to use WebDAV** é uma permissão da função. Mudar o Finder não concede acesso.
- **This API key's anchor folder is no longer available** indica pasta da credencial removida ou na lixeira. Restaure-a ou gere chave substituta restrita a uma pasta existente.
- Uma chave restrita a uma pasta falha de propósito em REST e SFTP, mas continua válida em WebDAV e S3. Se o Finder mostrar a raiz do espaço de trabalho em vez da pasta esperada, pare e confira as restrições de **Espaço de trabalho** e **Pasta**.
- Uma chave `Read only` recusa gravações. O Finder pode exibir o volume normalmente enquanto criar, renomear ou excluir falha. Não amplie o escopo só para passar num teste de leitura.

Desconectar o volume do Finder não muda dados na nuvem. Excluir por montagem com acesso total muda o conteúdo do dosya e respeita permissões de exclusão do membro e regras de bloqueio.

## Resultado esperado

O Finder mostra um volume com o nome do rótulo final do endpoint e lista só o espaço de trabalho ou a subárvore permitida pela credencial. O teste de leitura com um arquivo pequeno funciona. Qualquer gravação tentada respeita o escopo da chave e as permissões de arquivos da função.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Use o Cyberduck](/integrations/webdav-cyberduck)
