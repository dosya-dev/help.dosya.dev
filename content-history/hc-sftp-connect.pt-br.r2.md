---
{
  "articleId": "hc-sftp-connect",
  "locale": "pt-br",
  "revision": 2,
  "title": "Conectar um cliente SFTP",
  "summary": "Configure host, porta e autenticação por senha do SFTP, verifique a chave do host SSH e teste transferências no espaço de trabalho dentro dos limites do gateway.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado em 2026-10-14 contra apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, src/pages/developer/sftp.astro, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/dosya-sftp.service, apps/api/src/middleware.ts, apps/api/src/middleware.sftp-metering.unit.test.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts. Conexão e mapa de processo derivados do código, sem certificação de cliente em uso. A impressão digital da chave do host de produção (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) foi conferida em 2026-12-11 com o ssh-keyscan do gateway de produção e corresponde ao arquivo de chave no gateway. OPEN/CLOSE inspecionados: identificadores de gravação começam vazios, CLOSE com zero bytes pula o envio e o gateway atual não permite retomada durável de envio. Referência oficial: https://man.openbsd.org/sftp.1 e https://man.openbsd.org/ssh_config.5. Correção específica do código conferida em 2026-10-23 contra apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Distingue TTLs do cache SFTP da propagação separada do cache de autorização da API. Qualifica a latência configurável de listagem e a substituição de versões quando aplicável. A data de revisão do artigo completo e as capturas de tela mantêm seu escopo original. Nenhuma ação de produção foi executada.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "conexão SFTP",
    "host SFTP",
    "credencial SFTP",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
Conecte-se a **sftp.dosya.dev**, porta **2222**, com **SFTP over SSH**. O usuário é o email da sua conta no dosya, e a senha é uma chave de API completa. O serviço só oferece operações de arquivo: não é FTP, FTPS nem um shell SSH interativo.

## Criar credenciais que este cliente possa usar

No app web, selecione o espaço de trabalho e abra **Integrações → SFTP**. Se aparecer **Sua função não permite usar SFTP**, peça acesso ao proprietário ou administrador do espaço antes de criar um perfil no cliente. Acesso SFTP e permissões de envio, download e exclusão são decisões separadas da função.

Abra **Perfil → Chaves de API → Criar chave de API**. Em **Para que serve?**, dê à chave um nome para este computador. Escolha **Somente leitura** para listar e baixar ou **Acesso total** para enviar e gerenciar. Selecione **Restrições e validade → Até onde ela alcança? → Protocolos → Somente os que eu escolher**, marque **SFTP** e escolha o vínculo adequado em **Espaço de trabalho**. Gere a chave e guarde em privado o segredo exibido só uma vez.

Não selecione **Escolher pasta…** para uma credencial SFTP: este protocolo recusa chaves restritas a uma pasta. Chaves vinculadas a um espaço de trabalho são aceitas. Uma chave com **Somente envio** não faz as requisições de listagem necessárias a este guia de conexão. Evite também restrições de IP permitido: o gateway acessa a API por você, então ela não pode verificar seu endereço original e recusa uma chave restrita por IP. Validade, horários ativos e restrições de uso aplicáveis continuam valendo.

## Configurar a conexão

| Configuração do cliente | Valor do dosya |
| --- | --- |
| Protocolo | SFTP / SSH File Transfer Protocol |
| Host | `sftp.dosya.dev` |
| Porta | `2222` |
| Usuário | Email da conta proprietária da chave, com as mesmas maiúsculas e minúsculas |
| Autenticação | Senha |
| Senha | Chave de API `dos_…` completa |
| Diretório inicial | `/` para listar espaços de trabalho |

O servidor aceita autenticação por senha, não login com chave pública SSH. Seu email não é o nome de um espaço de trabalho, e aqui não há login com a senha da conta. Salve a chave só no armazenamento privado de credenciais do cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="Processo de conexão SFTP com host sftp.dosya.dev, porta 2222, verificação da chave do host, seleção do espaço de trabalho e comparação dos bytes da amostra." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use autenticação por senha para a chave de API. Escolha então o espaço de trabalho antes da transferência de uma amostra. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

No OpenSSH, separe o email do hostname com a opção de usuário SSH:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Troque o email de exemplo pelo seu. Digite a chave de API só no pedido de senha. Comandos do terminal, scripts salvos e histórico do shell não devem conter segredos. `-P` seleciona a porta SFTP. `-p` minúsculo tem outro significado. O cliente deve estar instalado no seu computador.

## Conferir o host antes de autenticar

A primeira conexão mostra a impressão digital da chave do host SSH do servidor e pergunta se você confia nela. A chave do host identifica o servidor. A chave de API identifica sua conta. Publicamos a chave de produção aqui na central de ajuda, servida via HTTPS, e no nosso whitepaper de segurança. Esses dois canais são independentes da conexão SSH.

| Host e porta | Tipo de chave | Impressão digital |
| --- | --- | --- |
| `sftp.dosya.dev`, porta `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Antes de aceitar, compare a impressão digital mostrada pelo cliente com este valor, caractere por caractere. O OpenSSH a exibe exatamente neste formato, com `SHA256:`. Para vê-la antes de se conectar, execute `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. A varredura só mostra a chave que chega até você pela sua rede. O que comprova a identidade é a comparação com o valor publicado.

Se a impressão digital for diferente, não se conecte e não envie sua chave de API. Escreva para security@dosya.dev com a impressão digital que você viu, o horário e a rede que estava usando. Se algum dia mudarmos esta chave, avisaremos com antecedência na central de ajuda e no whitepaper.

Se aparecer **REMOTE HOST IDENTIFICATION HAS CHANGED!**, pare e compare a nova impressão digital com o valor publicado antes de alterar registros de hosts conhecidos. Não defina `StrictHostKeyChecking=no` como correção de rotina. O registro de confiança salvo independe da senha do cliente. Trocar a chave de API não resolve uma divergência de chave do host.

## Etapas: navegar e verificar uma transferência

1. Conecte e use `pwd` e `ls`. Em `/`, o SFTP lista os espaços de trabalho disponíveis para esta chave e função. Não expõe as coleções All ou visualizações inteligentes do WebDAV.
2. Use `cd "My Workspace"`, trocando o exemplo por um nome listado. O slug do espaço de trabalho também é aceito. Use `ls` de novo para ver as pastas e arquivos reais desse espaço.
3. Entre numa pasta de destino existente ou crie uma descartável com `mkdir "sftp-check"`, se permitido. Não é possível criar espaços de trabalho na raiz SFTP.
4. Envie uma amostra local não vazia, com nome único, usando `put sample.txt sftp-check-20261014.txt`. Espere a conclusão e qualquer resposta final de fechamento. O gateway confirma o envio ao fechar o arquivo, então 100% na barra pode vir antes da conclusão na nuvem.
5. Confirme o nome e o tamanho em **Arquivos** do dosya, no mesmo espaço de trabalho e na mesma pasta. Baixe com `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` e compare os bytes ou SHA-256 com o original.
6. Reconecte e liste de novo para confirmar o local salvo. Mudanças de outro cliente podem demorar um pouco para aparecer. O cache de diretório dura 10 segundos por padrão, mas itens não encontrados são verificados de novo sem cache.

Quem tem só leitura pode validar uma amostra remota conhecida com `get`. Downloads comuns podem ler por deslocamento. Leituras de 64 MiB ou mais buscam intervalos limitados, então o tempo até o primeiro byte e a taxa de transferência podem variar. Não há comando de hash no servidor nem sessão de shell para comparar. Calcule os hashes na origem local e na cópia baixada.

## Resultado esperado

O caminho do espaço de trabalho lista os arquivos pretendidos, e a amostra baixada por completo corresponde ao original. Uma amostra enviada só vira arquivo comum em Arquivos do dosya após confirmação de sucesso na nuvem. Não é um link de compartilhamento público.

## Operações aceitas e limites

O gateway faz listagem/stat, `get`, `put`, `mkdir`, renomeação, movimentação, `rm` e `rmdir`. Requisições de atributo `chmod`/`chown` são aceitas sem mudar permissões do espaço de trabalho do dosya. Links simbólicos e shell/exec SSH não são aceitos. Um cliente que tente detectar um shell deve seguir no modo só SFTP.

A configuração distribuída do servidor fixa o teto de envio em **352 MiB (369.098.752 bytes)**. Uma implantação pode definir teto menor. O erro informa o valor ativo em MB. Esse teto independe do armazenamento total do plano na nuvem. Política de tamanho e extensão do espaço de trabalho, armazenamento restante e limites explícitos de uso da credencial ou função podem recusar um arquivo menor. Contas grátis e pagas podem usar SFTP. Tetos de requisições e simultaneidade do plano não se aplicam ao protocolo, mas saída diária de dados e limites explícitos continuam valendo. Comece com uma transferência e reduza a simultaneidade do cliente se o serviço indicar limitação.

Envios ficam temporariamente em memória na sessão SFTP até CLOSE. Envios vazios hoje não criam arquivo. Um envio interrompido não tem retomada durável. **Não use Resume, Append, `reput` ou `put -a` no envio**: ao abrir uma gravação, o servidor atual não recarrega o prefixo antigo. Reinicie o envio completo a partir do deslocamento zero, de preferência com outro nome de arquivo.

Enviar um arquivo completo para um nome existente passa o ID desse arquivo à rota de envio com versões do dosya. Isso pode substituir os bytes atuais e adicionar uma versão. O histórico tem 10 versões por padrão, salvo outra configuração, e está sujeito a retenção e limpeza. Preserve originais independentes antes de substituir. `rm` e a exclusão de pastas afetam o conteúdo na nuvem, movem itens elegíveis à lixeira e revogam links de compartilhamento. A retenção na lixeira é de sete dias para proprietários no plano grátis e 30 nos demais planos. A exclusão permanente é irreversível. Restaurar conteúdo não reativa uma URL de compartilhamento antiga revogada.

## Diagnosticar recusas

| Mensagem ou status | Ação |
| --- | --- |
| Autenticação por senha falha | Confira email com maiúsculas e minúsculas exatas, chave de API completa, protocolo SFTP selecionado, vínculo ao espaço de trabalho, validade e restrições de pasta e IP. Tentativas repetidas de adivinhar credenciais podem banir o IP temporariamente. |
| **Sua função não permite usar SFTP** | Peça acesso ao espaço de trabalho. Trocar de cliente não contorna a restrição da função. |
| **access to that workspace is not permitted for this credential** (status SFTP 3) | Confira a participação e a permissão SFTP da função. |
| **no such file or directory** (status 2) | Confira o nome do espaço de trabalho listado e o caminho. Recursos que você não pode ver podem parecer ausentes. |
| **the parent directory does not exist or is not writable by this credential** | Entre num espaço de trabalho ou pasta existente e confirme permissões de criar e enviar. |
| **write past the 352 MB per-file limit** (ou outro valor ativo) | Acima do teto do gateway, use o envio web ou outro protocolo adequado. Não divida deslocamentos para contornar o limite. |
| **close failed: API 403 …** ou **close failed: API 429 (rate limited - back off and retry) …** | Inspecione o detalhe da permissão ou política, ou espere antes de repetir. Sucesso em WRITE não prova que CLOSE pôde confirmar. |
| **access to this workspace was revoked while the upload was in flight** | A confirmação final foi recusada. Fale com o proprietário, em vez de retomar a gravação parcial. |

O SFTP converte respostas 403 da API em permissão negada, 404 em arquivo inexistente e demais falhas em status 4. O cliente pode mostrar só esses nomes genéricos. Os detalhes do servidor têm no máximo 180 caracteres e ocultam segredos com formato de chave. Registre operação, erro e horário exibidos sem expor credenciais.

## Desconectar e revogar

Use `bye` ou desconecte o cliente. Remova credenciais salvas separadamente e revogue a chave dedicada em **Perfil → Chaves de API** quando esse acesso precisar terminar. Os caches SFTP de login bem-sucedido e permissão da função duram até 60 segundos cada. A autorização da API tem caches separados, então 60 segundos não garantem revogação total. Após a invalidação se propagar, reconecte e verifique se a ação necessária é recusada. Uma conexão já aberta não prova que uma chave revogada ainda pode confirmar operações. Revogar credenciais não exclui arquivos existentes do espaço de trabalho.

## Guias relacionados

- [Recuperar uma transferência SFTP interrompida](/integrations/sftp-resume-transfer)
- [Configuração e restrições de chave de API](/developers/api-key)
