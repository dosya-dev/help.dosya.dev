---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "pt-br",
  "revision": 1,
  "title": "Criar uma conexão remota rclone dedicada",
  "summary": "Crie uma conexão remota WebDAV no rclone para uma tarefa, com chave restrita por protocolo e espaço de trabalho. Confira a raiz sem expor o segredo salvo.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts e apps/api/src/pages/webdav/[...path].ts. O comportamento de “Criar uma conexão remota rclone dedicada” não foi testado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "criar conexão remota rclone dedicada",
    "detalhes de automação rclone",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Crie uma conexão remota WebDAV separada para cada tarefa sem acompanhamento ou para cada limite de confiança. Um nome descritivo e uma chave de API restrita por protocolo e espaço de trabalho permitem conferir o destino efetivo sem compartilhar uma credencial ampla.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas: criar chave dedicada, copiar a URL WebDAV, configurar vendor other com usuário e senha oculta e listar a raiz da conexão remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em quatro etapas: criar chave dedicada, copiar a URL WebDAV, configurar vendor other com usuário e senha oculta e listar a raiz da conexão remota. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Em **Perfil → Chaves de API** do dosya, crie uma chave com rótulo da máquina e da tarefa. Escolha **Somente leitura** para buscar arquivos ou **Acesso total** se a tarefa enviar, mover ou excluir.
2. Em **Restrições e validade**, permita **WebDAV**, restrinja ao espaço de trabalho desejado e defina validade se planejar a substituição. Salve a chave completa exibida uma vez.
3. Abra **Integrações → WebDAV** desse espaço de trabalho e copie o endereço HTTPS de montagem inteiro, incluindo caminho, caracteres codificados e barra final.
4. Execute `rclone config`, escolha **New remote** e use um nome exclusivo, como `dosya-archive`. Selecione `webdav`, vendor `other`, a URL copiada, o e-mail do proprietário da chave e a chave de API no prompt de senha oculta.
5. Deixe **Bearer token** vazio, recuse mudanças avançadas no primeiro teste, salve a conexão remota e execute `rclone config redacted dosya-archive` antes de compartilhar diagnósticos.
6. Execute `rclone lsf dosya-archive:`. Uma raiz comum lista **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Uma chave restrita a uma pasta expõe diretamente a pasta permitida.

A senha ofuscada na configuração do rclone é uma proteção reversível, não criptografia. Restrinja o acesso ao arquivo de configuração à conta da tarefa e nunca cole uma chave sem ocultação em registros ou argumentos de linha de comando.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Criar uma conexão remota rclone dedicada”: página de visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Criar uma conexão remota rclone dedicada”: página de visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A conexão remota nomeada lista só o alcance desejado no dosya, usa o e-mail do proprietário da chave dedicada e não permite operações fora do escopo da chave, da seleção de protocolos, da restrição a espaço de trabalho/pasta ou das permissões de membro.

`401 Unauthorized` indica problema no par e-mail/chave, validade ou revogação. **This API key is not permitted to use WebDAV** e **This role is not permitted to use WebDAV** identificam restrições separadas. A ausência de **All** pode ser correta em uma conexão remota restrita a uma pasta.

## Guias relacionados

- [Usar rclone com dosya](/integrations/rclone)
- [Simular uma sincronização com rclone](/integrations/rclone-sync-dry-run)
