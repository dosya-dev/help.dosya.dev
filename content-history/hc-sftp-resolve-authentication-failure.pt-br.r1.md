---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver uma falha de autenticação SFTP",
  "summary": "Corrija falhas de senha SFTP do dosya: confira email exato, restrições da chave de API, banimentos temporários de IP e o método obrigatório de autenticação só por senha.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts e apps/ftp-server/src/config.ts. Não houve tentativa de autenticação em produção.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP resolver falha de autenticação",
    "detalhes de confiabilidade da conexão SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
O SFTP do dosya só aceita autenticação por senha: o usuário deve ser exatamente o email do proprietário da chave de API, e a senha deve ser o valor completo iniciado por `dos_`. Senha da conta, chave privada SSH, método de chave pública, nome de espaço de trabalho ou email de outro membro serão recusados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: conferir autenticação SFTP por senha, usar o email exato do proprietário da chave, remover restrições incompatíveis e esperar todo o banimento de 15 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: conferir autenticação SFTP por senha, usar o email exato do proprietário da chave, remover restrições incompatíveis e esperar todo o banimento de 15 minutos. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Separe falha de login de recusa posterior de caminho. A autenticação pode ter sucesso enquanto um espaço de trabalho continua oculto ou retorna **Permission denied**, porque a função atual não tem acesso SFTP. Trocar de cliente não contorna uma restrição do espaço.

## Etapas

1. Confira se o perfil usa SFTP em `sftp.dosya.dev`, porta `2222`, autenticação por senha e nenhuma configuração exclusiva de chave pública SSH. Porta 22 ou protocolo FTP não fazem parte deste serviço.
2. Em **Perfil → Chaves de API**, identifique a chave pelo nome ou prefixo visível. Confirme que não expirou nem foi revogada. Digite o email do proprietário com as mesmas maiúsculas e minúsculas que o dosya retorna para essa chave.
3. Expanda as restrições da chave. **Protocolos** deve incluir SFTP. Uma restrição a **Pasta** ou o campo **Faixas de IP permitidas** preenchido torna a credencial incompatível. O vínculo ao espaço de trabalho deve indicar o espaço pretendido.
4. Confira horários ativos e condições de uso. Confirme então que o segredo é o valor `dos_…` completo, exibido só uma vez, não o prefixo mascarado mostrado depois. Nunca inclua a chave em um argumento do terminal ou em um log de diagnóstico.
5. Pare de adivinhar credenciais após várias falhas. Cinco recusas de credencial do mesmo endereço em um minuto causam banimento de 15 minutos. Após corrigir o perfil, espere todo o intervalo.
6. Reconecte uma vez. Se o login funcionar, execute `ls` e entre no espaço de trabalho. Se falhar de novo, registre data e hora e se o cliente indicou tempo limite ou recusa de senha. Revogue e recrie a chave dedicada, em vez de continuar adivinhando.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP do dosya com Get API Key seguido do comando de conexão email@host na porta 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP do dosya com Get API Key seguido do comando de conexão email@host na porta 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O servidor encerra tentativas de autenticação que não são concluídas em 30 segundos. Um tempo limite no servidor ou uma resposta 5xx ainda pode impedir a sessão, mas esses erros de disponibilidade não contam como credenciais erradas. Uma nova tentativa posterior pode funcionar. Respostas 401 e 403 da API de chave incompatível contam para o banimento do endereço.

Após o login, **access to that workspace is not permitted for this credential** indica falha de participação ou `access_sftp`. Peça ao proprietário ou administrador que corrija a função, em vez de ampliar uma chave de API sem relação.

## Resultado esperado

Uma conexão corrigida se autentica com o email e a chave de API exatos, depois lista os espaços de trabalho permitidos pela chave e pela função. Se a autenticação continuar indisponível, as evidências capturadas distinguem recusa de credencial, banimento temporário e tempo limite do serviço, sem expor o segredo.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Resolver problemas de SFTP](/troubleshooting/sftp)
