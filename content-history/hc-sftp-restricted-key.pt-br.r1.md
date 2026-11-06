---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conectar por SFTP com uma chave restrita",
  "summary": "Crie uma chave de API do dosya exclusiva para SFTP, conecte-se na porta 2222 com o e-mail da conta e entenda quais restrições bloqueiam a autenticação SFTP.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts e apps/ftp-server/src/sftp.ts. Nenhuma tentativa de login SFTP em produção. Correção pontual do código conferida em 2026-10-23 com base em apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Diferenciados os prazos dos caches SFTP da propagação dos caches separados de autorização da API. Ressalvadas a latência configurável das listagens e a substituição de versões, quando aplicável. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma ação em produção.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "chave restrita SFTP",
    "chave de API exclusiva para SFTP",
    "sftp.dosya.dev porta 2222",
    "transferência segura de armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
O SFTP do dosya usa autenticação por senha com uma chave de API. Não usa uma chave privada SSH: o usuário é o e-mail da sua conta no dosya, e a chave de API `dos_…` completa é inserida quando a senha é solicitada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Fluxo de credencial só para SFTP com restrição de protocolo, vínculo opcional a um espaço de trabalho, login por e-mail, porta 2222 e listagem de espaços de trabalho permitidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Restrinja a credencial a SFTP, mantenha desativadas as restrições incompatíveis de pasta e IP e confira se é possível listar o espaço de trabalho desejado. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Crie um conjunto de restrições compatível

Em **Perfil → Chaves de API**, crie uma credencial dedicada e abra **Restrições e validade**:

1. Em **Até onde ela alcança? → Protocolos**, escolha **Somente os que eu escolher** e marque apenas **SFTP**. O formulário explica que todos os protocolos não selecionados recusam a chave.
2. Use **Espaço de trabalho** para limitar a credencial a um espaço de trabalho, se necessário. Essa restrição é compatível com SFTP e impede o acesso aos demais espaços de trabalho.
3. Não restrinja o acesso a uma **Pasta**. Credenciais restritas a uma pasta só funcionam no WebDAV e no gateway S3 e são recusadas deliberadamente pelo SFTP.
4. Deixe **Faixas de IP permitidas** vazio. O formulário avisa **SFTP stops working on this key** porque o servidor SFTP se conecta à API em seu nome e não pode apresentar o endereço do seu cliente.
5. **Active hours:** um período semanal opcional se aplica à credencial. Autenticação e operações fora desse período serão recusadas.
6. Escolha **Somente leitura** para listar e baixar. Use **Acesso total** apenas se o cliente precisar enviar, criar pastas, renomear, mover ou excluir. A função no espaço de trabalho ainda pode negar essas ações.

Sua função em cada espaço de trabalho visível deve permitir `access_sftp`. A página de integração mostra **Sua função não permite usar SFTP** quando o espaço de trabalho atual nega essa permissão. Um proprietário ou administrador deve mudar a função. Outra chave não pode contornar essa permissão.

## Etapas

1. Em um terminal, inicie a conexão `sftp` documentada:

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Digite a chave de API `dos_…` quando a senha for solicitada. Não a inclua na linha de comando: o histórico do shell e a saída de processos podem expô-la.
3. No prompt `sftp>`, execute `ls` para ver as raízes dos espaços de trabalho permitidos pela credencial e pela sua participação como membro.
4. Entre no espaço de trabalho vinculado à chave ou no desejado, liste um caminho conhecido e baixe um arquivo de teste inofensivo com `get`.
5. Se a chave tiver acesso total e forem necessárias gravações, envie um arquivo pequeno descartável com `put`, confira-o em Arquivos do dosya e remova o arquivo de teste por um meio aprovado.

Para salvar um atalho OpenSSH, use:

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Depois, execute `sftp dosya` e forneça a chave de API de forma interativa.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral da integração SFTP dosya com host sftp.dosya.dev, porta 2222, e-mail como usuário e chave de API como senha." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use os valores exatos da integração SFTP: host `sftp.dosya.dev`, porta `2222`, e-mail do proprietário da chave como usuário e chave de API completa como senha. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Solução de problemas

- Uma recusa imediata da senha pode indicar chave inválida ou revogada, usuário diferente do e-mail do proprietário da chave, protocolo SFTP excluído, restrição a uma pasta, restrição de IP ou horário fora do período ativo.
- Cinco falhas de credenciais do mesmo endereço em **1 minuto** causam um bloqueio temporário do IP por **15 minutos**. Corrija a credencial em vez de repetir tentativas por adivinhação.
- Login bem-sucedido seguido de recusa de um caminho indica que o espaço de trabalho está fora da restrição da chave ou dos limites da sua participação como membro, ou não permite SFTP na sua função.
- Uma chave só de leitura pode se conectar e baixar, mas não gravar. Conceder **Acesso total** ainda não contorna permissões de envio/exclusão nem bloqueios de conteúdo do espaço de trabalho.
- O dosya expõe apenas o subsistema SFTP. Canais de shell e execução remota são recusados. Comandos como `ssh host command` não são um teste de conectividade compatível.
- O SFTP mantém logins bem-sucedidos em cache por até **60 segundos**, e a autorização da API tem caches separados. Esse prazo não limita o tempo total da revogação. Após a propagação da invalidação, confira a recusa com uma nova conexão e uma operação inofensiva. Operações em andamento também conferem o acesso ao espaço de trabalho em pontos sensíveis.

Revogar esta chave de API ou deixá-la vencer impede acessos futuros. Isso não exclui arquivos já transferidos. Uma exclusão em uma sessão permitida de acesso total altera dados reais na nuvem. Para recuperar os dados, use o meio de retenção aplicável do dosya, quando disponível.

## Resultado esperado

O cliente se autentica em `sftp.dosya.dev:2222`, lista apenas espaços de trabalho permitidos pela restrição da chave e pelo acesso atual do membro e permite apenas operações autorizadas tanto pelo escopo da chave de API quanto pela função no espaço de trabalho.

## Guias relacionados

- [Conectar com WebDAV](/integrations/webdav)
- [Restringir o acesso por protocolo](/developers/api-key-protocols)
