---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrigir acesso SFTP a uma pasta restrita",
  "summary": "Diagnostique uma restrição de caminho SFTP, distinga vínculos a espaço de trabalho de restrições de pasta incompatíveis e restaure o acesso sem ampliar a chave de novo.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/vfs.ts. Nenhuma restrição de produção foi alterada.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP corrigir pasta restrita",
    "detalhes de confiabilidade da conexão SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
O SFTP não implementa credenciais do dosya restritas a uma pasta. Uma chave vinculada a uma pasta é recusada de propósito na autenticação, pois este gateway não consegue impor esse limite. O SFTP respeita o vínculo a um espaço de trabalho, a participação atual nele, a decisão `access_sftp` da função e suas permissões comuns de arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: inspecionar restrições da chave, identificar uma pasta de acesso restrito incompatível, criar uma chave SFTP vinculada ao espaço de trabalho e testar o caminho pretendido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: inspecionar restrições da chave, identificar uma pasta de acesso restrito incompatível, criar uma chave SFTP vinculada ao espaço de trabalho e testar o caminho pretendido. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Essa distinção evita uma solução perigosa: remover todas as restrições para conseguir login exporia mais espaços de trabalho do que a tarefa exige. Substitua só a parte incompatível da credencial. Mantenha protocolo SFTP selecionado, validade, horários ativos, escopo e alcance por espaço de trabalho tão restritos quanto possível.

## Etapas

1. Abra **Perfil → Chaves de API**, encontre a credencial do cliente que falha e expanda sua configuração. Registre **Permissão**, **Protocolos**, **Alcance**, validade, horários ativos e prefixo da chave, sem expor o segredo.
2. Se **Alcance** indicar uma pasta, pare de tentar essa chave no SFTP. O formulário de criação informa que uma chave restrita a uma pasta funciona em WebDAV ou no gateway S3. O SFTP a recusa, em vez de ignorar silenciosamente a pasta de acesso restrito.
3. Crie uma chave substituta para o mesmo cliente. Inclua **SFTP**, vincule-a ao **Espaço de trabalho** necessário, deixe **Pasta** sem definir e o campo **Faixas de IP permitidas** vazio, pois o gateway não encaminha o endereço original do cliente.
4. Escolha **Somente leitura** para listar e baixar ou **Acesso total** para gravar. Salve o segredo exibido só uma vez. Confirme que a função do usuário nesse espaço de trabalho permite SFTP e a ação de arquivo pretendida.
5. Troque a senha no cliente, mantendo `sftp.dosya.dev`, porta `2222` e email exato da conta. Conecte-se em `/`, onde o servidor lista raízes de espaços de trabalho permitidos, não uma pasta de acesso restrito.
6. Entre no espaço de trabalho vinculado e liste a pasta de destino. Teste uma operação de leitura conhecida ou uma gravação descartável não vazia. Após o sucesso, revogue a chave antiga incompatível para impedir seu reuso em WebDAV ou S3.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral SFTP do dosya com Get API Key e etapas de conexão na porta 2222 usadas após substituir uma credencial incompatível." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral SFTP do dosya com Get API Key e etapas de conexão na porta 2222 usadas após substituir uma credencial incompatível. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Permission denied** num caminho de espaço de trabalho significa que a função ou a chave não pode usar esse espaço. **No such file or directory** indica que a árvore visível não tem o segmento informado. Nomes e slugs dos espaços diferenciam maiúsculas e minúsculas no caminho. Mover ou renomear uma pasta em outro local pode invalidar um favorito antigo do cliente, mesmo com a chave correta.

Uma substituição bem-sucedida restringe o acesso ao espaço de trabalho escolhido, não a uma subpasta. Se precisar impor um limite por pasta, use WebDAV com a pasta de acesso restrito. O SFTP não oferece esse limite.

## Resultado esperado

A chave substituta se autentica por SFTP, `/` expõe só os espaços de trabalho permitidos e o caminho pretendido funciona nesse espaço. A credencial SFTP não tem pasta de acesso restrito incompatível nem lista de IPs permitidos.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Resolver problemas de SFTP](/troubleshooting/sftp)
