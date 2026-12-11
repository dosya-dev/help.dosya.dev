---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "pt-br",
  "revision": 2,
  "title": "Conectar o FileZilla ao dosya por SFTP",
  "summary": "Configure o FileZilla para SFTP do dosya na porta 2222, use uma chave de API como senha, verifique a chave do host SSH e abra com segurança o espaço de trabalho permitido.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts e apps/ftp-server/src/access.ts. O FileZilla não foi testado. A impressão digital da chave do host de produção (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) foi conferida em 2026-12-11 com o ssh-keyscan do gateway de produção e corresponde ao arquivo de chave no gateway.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP conectar FileZilla",
    "operações de cliente SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ee03dfa329f73a4c779aee6367c3230f3a93482685080744a2ccf552c10a9f2"
}
---
O FileZilla deve usar **SFTP - SSH File Transfer Protocol**, não FTP nem FTPS. O dosya atende em `sftp.dosya.dev:2222`. O usuário é o email exato da conta do proprietário da chave de API. O campo de senha recebe a chave de API `dos_…` completa. Não há login com chave pública SSH nem shell interativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: criar o site no FileZilla na porta 2222, conferir a chave do host SSH, abrir um espaço de trabalho permitido e fazer a transferência de uma amostra inofensiva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: criar o site no FileZilla na porta 2222, conferir a chave do host SSH, abrir um espaço de trabalho permitido e fazer a transferência de uma amostra inofensiva. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Crie uma credencial dedicada em **Perfil → Chaves de API → Criar chave de API**. Escolha **Somente leitura** para navegar e baixar ou **Acesso total** se o FileZilla precisar enviar, renomear, mover ou excluir. Nas restrições de protocolo, inclua **SFTP**. Você pode vincular a chave a um espaço de trabalho, mas pastas de acesso restrito e restrições de IP permitido tornam a chave inutilizável neste gateway.

## Etapas

1. No FileZilla, abra **File → Site Manager**, escolha **New site** e defina **Protocol** como **SFTP - SSH File Transfer Protocol**.
2. Preencha **Host** com `sftp.dosya.dev` e **Port** com `2222`. Use login por senha, informe o email exato do proprietário da chave em **User** e não ponha a chave de API no nome do site nem nos comentários.
3. Conecte-se e inspecione o pedido de confirmação da chave do host SSH antes de enviar a senha. Ele deve mostrar `sftp.dosya.dev` na porta `2222`, o tipo de chave ED25519 e a impressão digital SHA256 `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Publicamos esse valor na central de ajuda e no nosso whitepaper de segurança, canais independentes da conexão SSH.
4. Compare a impressão digital caractere por caractere. Aceite e salve a chave do host somente se ela for idêntica. Depois, digite a chave de API completa como senha. Se for diferente, cancele, não envie a chave de API e escreva para security@dosya.dev com a impressão digital que você viu, o horário e a rede que estava usando.
5. No painel remoto, abra um espaço de trabalho exibido em `/` e liste uma pasta conhecida. Uma função sem `access_sftp` oculta ou recusa esse espaço mesmo após autenticação bem-sucedida.
6. Baixe um arquivo conhecido inofensivo ou envie uma amostra não vazia com nome único, se a chave e a função permitirem. Confira o nome e o tamanho em bytes resultantes em **Arquivos** do dosya antes de salvar o site para uso regular.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP do dosya que cita o FileZilla como cliente compatível e mostra o comando de conexão na porta 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP do dosya que cita o FileZilla como cliente compatível e mostra o comando de conexão na porta 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se o FileZilla indicar falha de autenticação, confirme que o protocolo é SFTP, não FTP. Confira de novo as maiúsculas e minúsculas do email e a chave completa. Depois confira validade, horários ativos, protocolo selecionado, vínculo ao espaço de trabalho e condições incompatíveis de pasta e IP. Cinco credenciais recusadas do mesmo endereço em um minuto causam banimento temporário de 15 minutos. Corrija o perfil antes de tentar de novo.

Se a listagem abre, mas as gravações são recusadas, a causa costuma ser **Somente leitura**, falta de permissão de envio da função, bloqueio de conteúdo ou recusa por política ou cota. O envio SFTP é confirmado em CLOSE do arquivo. Mantenha o FileZilla aberto até aparecer o resultado final da fila.

## Resultado esperado

O FileZilla se autentica com a chave de API dedicada. O painel remoto só mostra espaços de trabalho permitidos pela participação atual e pelo acesso SFTP da função. A transferência de teste é concluída com os bytes esperados.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Conectar por SFTP com uma chave restrita](/integrations/sftp-restricted-key)
