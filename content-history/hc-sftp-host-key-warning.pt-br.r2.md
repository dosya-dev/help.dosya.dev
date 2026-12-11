---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "pt-br",
  "revision": 2,
  "title": "Resolver um aviso de chave do host SFTP",
  "summary": "Pare no pedido de confirmação da chave do host SFTP, compare a impressão digital do servidor com o valor que publicamos e conecte-se sem contornar a verificação de identidade SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md e apps/status/src/probes/sftp.ts. Nenhum pedido real de confirmação da chave do host foi testado num cliente. A impressão digital da chave do host de produção (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) foi conferida em 2026-12-11 com o ssh-keyscan do gateway de produção e corresponde ao arquivo de chave no gateway.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP aviso de chave do host",
    "operações de cliente SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
Um aviso de chave do host SSH trata da identidade do servidor, não da sua senha no dosya ou chave de API. Pare antes de autenticar se o pedido for inesperado, citar outro host ou porta ou informar mudança numa chave salva. Trocar a credencial `dos_…` não resolve uma divergência de chave do host.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: cancelar no aviso de chave do host, confirmar o endpoint do dosya, comparar a impressão digital com o valor publicado e aceitar só uma correspondência exata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: cancelar no aviso de chave do host, confirmar o endpoint do dosya, comparar a impressão digital com o valor publicado e aceitar só uma correspondência exata. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O destino de conexão de produção no app é `sftp.dosya.dev`, porta `2222`. A chave do host é ED25519, com a impressão digital `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Publicamos esse valor na central de ajuda via HTTPS e no nosso whitepaper de segurança, canais independentes da conexão SSH. O comando `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` exibe a chave que chega até você pela sua rede. Isso, por si só, não prova que a chave é do dosya. O que prova é a comparação com o valor publicado.

## Etapas

1. Cancele a conexão sem aceitar a chave exibida nem digitar a chave de API como senha. Preserve hostname, porta, algoritmo da chave, impressão digital, nome do cliente e horário exatos do pedido.
2. Confirme que o site salvo aponta para `sftp.dosya.dev:2222`. Avisos para porta 22, IP direto, hostname de proxy, FTP ou FTPS não se referem ao endpoint SFTP documentado do dosya.
3. Identifique se é a primeira conexão, um novo dispositivo sem registro de confiança ou **REMOTE HOST IDENTIFICATION HAS CHANGED!** para um registro existente. Trate a mudança de chave como risco maior.
4. Compare a impressão digital exibida, caractere por caractere, e o tipo de chave com o valor publicado acima. O OpenSSH a exibe exatamente neste formato, com `SHA256:`. Não use o próprio diálogo de aviso para confirmar a autenticidade.
5. Se os valores corresponderem, aceite a chave no cliente original e continue com autenticação por senha. Se divergirem, mantenha a conexão fechada, não envie a chave de API e escreva para security@dosya.dev com a impressão digital que você viu, o horário e a rede que estava usando. Se algum dia mudarmos a chave, avisaremos com antecedência na central de ajuda e no whitepaper.
6. Após aceitar, conecte-se com o email exato da conta e a chave de API dedicada, liste o espaço de trabalho pretendido e faça um teste só de leitura. Nunca ative uma solução permanente de “aceitar qualquer chave do host” ou `StrictHostKeyChecking=no`.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral SFTP do dosya com o comando de terminal na porta 2222 cujo hostname e porta devem corresponder ao aviso de chave do host." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral SFTP do dosya com o comando de terminal na porta 2222 cujo hostname e porta devem corresponder ao aviso de chave do host. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um pedido no primeiro uso pode ser normal, pois o cliente não tem registro de confiança salvo. Um aviso de mudança de chave também pode vir de uma troca legítima no servidor. Excluir o registro antigo antes da verificação independente remove a proteção do aviso. Interceptação de rede e conexão ao host errado salvo no cliente causam o mesmo sintoma, então o aviso sozinho não permite distingui-los.

Não cole chaves de API, arquivos de hosts salvos nem logs completos de depuração no seu relato. Host, porta, algoritmo, impressão digital, data e hora, rede e versão do cliente bastam para verificar a identidade.

## Resultado esperado

O cliente só armazena uma chave do host depois que a impressão digital exibida corresponde ao valor publicado nesta central de ajuda. Só então se autentica em `sftp.dosya.dev:2222`. Qualquer divergência mantém a sessão fechada e impede o envio das credenciais.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Conectar por SFTP com uma chave restrita](/integrations/sftp-restricted-key)
