---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "pt-br",
  "revision": 2,
  "title": "Resolva problemas de conexão ou transferência SFTP no dosya",
  "summary": "Resolva erros de chave do host SFTP, senha, restrições de chave, função, caminho, fechamento de envio, tamanho, cota, limitação de uso e transferência interrompida.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/sftp.ban.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/finalize-session.ts. Nenhuma sessão SFTP ao vivo foi verificada. A impressão digital da chave do host de produção (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) foi conferida em 2026-12-11 com o ssh-keyscan do gateway de produção e corresponde ao arquivo de chave no gateway. Correção pontual conferida em 2026-10-23 com base em apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Diferenciados tempos de validade dos caches SFTP e propagação separada do cache de autorização da API. Qualificadas latência configurável de listagem e substituição de versão quando cabível. Data da revisão integral e capturas mantêm o escopo original. Nenhuma ação foi feita em produção.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "erro de autenticação SFTP no dosya",
    "permissão negada no SFTP",
    "erro de fechamento SFTP",
    "chave do host SFTP mudou"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Identifique se o erro ocorre antes da autenticação, ao listar um espaço de trabalho, na transferência de bytes ou ao fechar o arquivo no servidor. O dosya confirma o envio SFTP em **CLOSE**. O fato de a barra do cliente chegar a 100% não comprova que o arquivo foi aceito na nuvem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="Recuperação SFTP: verificar host SSH, autenticar por senha, listar espaço de trabalho, fazer transferência de amostra, conferir resposta CLOSE e verificar arquivo na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Listar o diretório comprova login e acesso ao caminho. O envio da amostra só termina após CLOSE funcionar e os bytes baixados da nuvem corresponderem. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

| Configuração | Valor do dosya |
| --- | --- |
| Protocolo | SFTP / SSH File Transfer Protocol |
| Host | `sftp.dosya.dev` |
| Porta | `2222` |
| Usuário | E-mail da conta dona da chave de API, respeitando maiúsculas e minúsculas |
| Autenticação | Senha |
| Senha | Chave de API `dos_…` completa |
| Diretório inicial | `/` |

O gateway não aceita senha da conta do dosya, tokens OAuth/MCP, chaves públicas SSH, FTP ou FTPS. Não oferece shell interativo. No OpenSSH, `-P 2222` maiúsculo escolhe a porta. `-p` minúsculo tem outro significado.

Crie uma chave dedicada em **Perfil → Chaves de API**. Ela deve permitir **SFTP** e, se for restrita, ficar vinculada a um espaço de trabalho acessível. Use **Somente leitura** para listar/baixar ou **Acesso total** para gravar. Uma chave **Somente envio** não permite as listagens exigidas pela maioria dos clientes SFTP. O gateway recusa chaves restritas a uma pasta e chaves com restrições de IPs permitidos. Fixe o espaço de trabalho em vez disso. Validade, horários ativos e restrições explícitas de uso continuam valendo.

## Diferencie a identidade do host da senha

Na primeira conexão, compare host, porta, tipo da chave e impressão digital com o valor que publicamos: `sftp.dosya.dev` na porta `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Confira caractere por caractere antes de aceitar. Se for diferente, não se conecte nem envie a chave de API. Escreva para security@dosya.dev com a impressão digital que você viu, o horário e a rede que estava usando.

Se o cliente informar **REMOTE HOST IDENTIFICATION HAS CHANGED!**, pare. Compare a nova impressão digital com o valor publicado antes de alterar `known_hosts`. Avisamos com antecedência qualquer mudança de chave na central de ajuda e no whitepaper de segurança. Substituir a chave de API não corrige divergência da chave do host. Desativar essa verificação remove a proteção do aviso.

## Corrija erros de autenticação

Confira e-mail exato, chave completa, protocolo SFTP, espaço de trabalho fixado e validade. Cinco falhas de senha de um endereço de origem na janela de monitoramento podem bani-lo por 15 minutos. Pare de adivinhar, corrija a credencial e aguarde o fim do banimento antes de tentar uma vez.

Por padrão, o servidor encerra uma conexão sem autenticação após 30 segundos. Erro transitório de verificação da API não conta como senha incorreta. Registre o horário do cliente e tente uma vez, sem renovar imediatamente uma chave sabidamente válida.

Caches SFTP de login bem-sucedido e permissão de função duram até 60 segundos cada. A autorização da API tem caches separados. Esse intervalo não garante revogação completa. Após revogar chave ou mudar função, comprove a recusa com nova conexão e operação inofensiva quando a invalidação se propagar. Um canal já aberto não comprova que outra operação ainda possa ser concluída.

## Interprete mensagens de caminho e permissão

- **Sua função não permite usar SFTP** indica que a função ativa no espaço de trabalho não tem `access_sftp`. Peça ao proprietário/administrador para alterar a função.
- **access to that workspace is not permitted for this credential** (status 3) indica que participação, espaço fixado ou acesso da função não cobre o caminho.
- **no such file or directory** (status 2) pode indicar nome digitado errado ou recurso oculto da credencial. Volte a `/` e use nome ou slug de espaço de trabalho retornado ali.
- **the parent directory does not exist or is not writable by this credential** exige destino existente e permissão de criar/enviar.
- **this server supports open for reading or writing, not append or read-write** indica modo de acrescentar/retomar incompatível escolhido pelo cliente.

A raiz lista os espaços de trabalho permitidos, sem a coleção WebDAV **All**. Não se pode criar espaços de trabalho por SFTP. Requisições `chmod` e `chown` são aceitas sem mudar permissões do dosya. Links simbólicos não são aceitos.

## Identifique erros na conclusão do envio

O teto implantado atual é **352 MiB (369.098.752 bytes)** por envio SFTP. A implantação pode informar um valor ativo menor. Política de arquivo do espaço de trabalho, armazenamento disponível, limites da chave e da função podem recusar arquivos menores.

| Resultado da transferência | O que fazer |
| --- | --- |
| **write past the 352 MB per-file limit** (ou outro valor mostrado) | Use um método de envio do dosya adequado ao arquivo inteiro. Gravar em outra posição não contorna o teto. |
| **close failed: API 403 …** | Leia o motivo de permissão/política. WRITE funcionar não confirma gravação na nuvem. |
| **close failed: API 429 (rate limited - back off and retry) …** | Pare transferências paralelas, aguarde e repita o arquivo inteiro após liberar a cota ou vaga aplicável. |
| **access to this workspace was revoked while the upload was in flight** | Restabeleça participação/função autorizada ou escolha destino permitido. Não retome o identificador parcial. |
| `SSH_FX_FAILURE` genérico | Registre operação e mensagem limitada do servidor. API 403 vira permissão negada; 404, arquivo ausente; demais falhas, status 4. |

Envios ficam em memória na sessão SFTP e são confirmados ao fechar. Um envio vazio não cria arquivo atualmente. Gravações interrompidas não têm retomada durável no servidor. Evite **Resume**, **Append**, `reput` ou `put -a`. Recomece da posição zero, de preferência com novo nome de teste. Reabrir o arquivo não carrega o prefixo anterior.

Substituir um caminho existente pode criar versão de arquivo no dosya e mudar seus bytes atuais. `rm` e exclusão de pasta movem conteúdo elegível à lixeira e revogam links de compartilhamento relacionados. A retenção é de sete dias para proprietários no plano gratuito e 30 dias nos demais planos. A remoção permanente é irreversível.

## Resultado esperado

1. Conecte e execute `pwd` e `ls` em `/`.
2. Acesse o espaço de trabalho pelo nome retornado e liste uma pasta existente.
3. Baixe um arquivo conhecido inofensivo e compare seus bytes localmente.
4. Se permitido, envie uma amostra não vazia com nome único e aguarde o resultado final do fechamento.
5. Atualize **Arquivos** no dosya, compare o nome e o tamanho e baixe a cópia da nuvem para verificar SHA-256.

Mudanças no diretório feitas por outro protocolo podem demorar a aparecer até o cache configurado expirar. O padrão é 10 segundos. Aguarde o intervalo aplicável e liste de novo antes de relatar uma visualização desatualizada.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrições de chave de API do dosya: conferir permissão do protocolo SFTP, espaço de trabalho fixado, escopo, validade e restrições incompatíveis de pasta ou IP." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Confira a chave exata usada como senha SFTP. Um segredo válido ainda pode ser recusado pelas restrições de escopo ou alcance. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Ao pedir suporte, informe cliente/versão, host/porta, operação, espaço de trabalho/caminho sem nomes privados, status/mensagem, tamanho, horário e fuso, e se falhou no login, WRITE ou CLOSE. Nunca anexe chave de API, conteúdo do campo de senha ou bytes privados do arquivo.

## Guias relacionados

- [Conecte o SFTP](/integrations/sftp-connect)
- [Revogue uma chave](/developers/revoke-api-key)
