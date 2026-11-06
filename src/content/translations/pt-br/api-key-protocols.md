---
{
  "articleId": "hc-api-key-protocols",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restrinja uma chave de API aos protocolos escolhidos",
  "summary": "Restrinja uma chave de API a REST, WebDAV, SFTP ou S3. Teste um protocolo permitido e um recusado e evite combinações que o servidor não consegue aplicar.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/sftp.ts. Status em produção: a matriz de compatibilidade dos protocolos aguarda confirmação no serviço ao vivo.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "chave restrita por protocolo",
    "chave WebDAV",
    "chave S3",
    "chave SFTP",
    "chave de API REST",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
Os controles de protocolo definem quais interfaces de rede aceitam um segredo. Valem junto com a permissão, o alcance no espaço de trabalho, a função, as condições de origem e os limites de uso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Quatro painéis: escolher protocolos necessários, preparar credenciais S3 separadas e acesso da função, testar um protocolo permitido e conferir a recusa em JSON, DAV, S3 ou no cliente do protocolo não marcado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher protocolos necessários, preparar credenciais S3 separadas e acesso da função, testar um protocolo permitido e conferir a recusa em JSON, DAV, S3 ou no cliente do protocolo não marcado. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Protocolos disponíveis

Em **Restrições e validade** → **Até onde ela alcança?**, escolha **Todos os protocolos** ou **Somente os que eu escolher**. Os protocolos disponíveis são **WebDAV**, **SFTP**, **Gateway S3** e **API REST**.

Ao selecionar protocolos individualmente, marque pelo menos um. Se a seleção ficar vazia, o modelo de criação envia uma indicação de ausência de restrição, que o servidor armazena como acesso irrestrito a todos os protocolos.

## Etapas

1. Identifique a interface realmente usada pelo cliente. Não deduza pelo nome do produto.
2. Abra **Criar chave de API**, escolha a permissão de operações mais restrita possível e expanda **Restrições e validade**.
3. Selecione **Somente os que eu escolher** e marque cada protocolo necessário. Deixe os demais desmarcados.
4. Confira o alcance no espaço de trabalho e não combine uma pasta de acesso restrito com REST ou SFTP. Credenciais restritas a uma pasta só funcionam por WebDAV e S3, mesmo que outras caixas estejam marcadas.
5. Gere e guarde a chave. Para S3, escolha **Ativar** separadamente em **Credenciais S3** e copie o ID da chave de acesso e o segredo exibidos uma só vez, junto com o endpoint e a região.
6. Execute uma requisição inofensiva por um protocolo marcado. Depois, teste um desmarcado e confirme que recebe a recusa desse protocolo, em vez do sucesso da operação.

## Regras de compatibilidade

Selecionar um protocolo não concede capacidade de leitura nem gravação. Uma chave **Somente leitura** não pode fazer alterações por um protocolo ativado, e **Somente envio** não ganha direito de listagem. A função atual também precisa de `access_webdav`, `access_sftp` ou `access_s3` para esses gateways. Rotas REST aplicam suas próprias permissões de função.

A restrição a uma pasta só é aplicada por WebDAV e S3. Adicionar REST ou SFTP não torna essa combinação utilizável. S3 nunca autentica com o valor `dos_…` exibido. Precisa do ID da chave de acesso e da chave de acesso secreta, ativados separadamente. Uma chave com **Faixas de IP permitidas** não pode usar SFTP, pois o servidor SFTP se conecta em nome do usuário. A recusa explica que não é possível verificar o endereço de origem e orienta a usar outro protocolo ou remover a restrição de IP.

O corpo da recusa depende do protocolo. REST retorna JSON, como `This API key is not permitted to use the api surface`. WebDAV retorna um erro XML DAV com sua mensagem. S3 retorna XML `AccessDenied`. SFTP apresenta no cliente uma falha de autenticação ou de operação, em vez de JSON REST.

Mudar o acesso por protocolo exige uma chave substituta, pois credenciais salvas são imutáveis. Valide o novo protocolo antes de revogar a linha antiga de forma irreversível.

## Resultado esperado

A autenticação funciona em cada protocolo selecionado de que o cliente precisa. Um protocolo excluído retorna sua resposta 403 específica ou uma falha no cliente. Nenhuma seleção amplia a permissão de operações da credencial.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Painel de restrições de chaves de API do dosya com seleção de protocolos e controles de local." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Uma chave restrita aos protocolos escolhidos reduz o impacto de reutilizá-la por engano. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Conecte por WebDAV](/integrations/webdav)
- [Use rclone](/integrations/rclone)
