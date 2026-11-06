---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conectar a AWS CLI ao S3 do dosya",
  "summary": "Configure um perfil isolado da AWS CLI para o endpoint S3 do dosya com endereçamento por caminho. Depois liste, envie, baixe, compare e remova uma amostra com segurança.",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 conforme a implementação e os testes do repositório local. Evidências locais: apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/head-object.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/lib/usage/plan-limits.ts, src/pages/developer/s3.astro. Referências oficiais: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. Os comandos externos vêm do código-fonte e foram conferidos em dados temporários de teste locais quando indicado. Não foram usadas credenciais de produção nem gravações remotas. As capturas existentes mantêm o escopo original de verificação. Fonte oficial complementar conferida: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Correção da revisão: a ilustração anterior foi substituída por um diagrama de processo baseado no código-fonte e no guia atual. Ambos os temas de 1200x675 foram inspecionados, sem corte de texto, incluindo página estreita e tamanho original. Os diagramas mostram etapas de comandos, não uma interface inventada do app. Evidências das respostas de limitação de requisições: apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "AWS CLI endpoint compatível com S3",
    "perfil AWS",
    "endereçamento por caminho",
    "envio S3 dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
Use um perfil nomeado e dedicado da AWS CLI para testar o S3 do dosya sem mudar suas credenciais AWS normais. O guia lista um espaço de trabalho, envia um arquivo de texto com nome exclusivo, baixa e confere seus bytes. Usa chamadas diretas `s3api` para facilitar a inspeção do teste com arquivo pequeno.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="Diagrama: configure um perfil AWS dedicado, liste o bucket do espaço de trabalho, envie e confira uma nova amostra, depois baixe e compare seus bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagrama: configure um perfil AWS dedicado, liste o bucket do espaço de trabalho, envie e confira uma nova amostra, depois baixe e compare seus bytes. <a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Instale a AWS CLI v2 com as [instruções da AWS para sua plataforma](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) e execute `aws --version`. Os exemplos de shell abaixo usam sintaxe POSIX do macOS/Linux. Os comandos `aws` também rodam no PowerShell, mas substitua as verificações locais com `printf`, `cmp` e `$?` pelos equivalentes dele.

No espaço de trabalho pretendido do dosya, abra **Integrações → S3** e copie o ID de **Bucket**. O endpoint é `https://api.dosya.dev/s3`, região `us-east-1`, com endereçamento **path**. Não há prefixo `All/` do WebDAV. Numa chave restrita a uma pasta, as chaves começam abaixo dessa pasta: use `aws-check.txt` para gravar nela, não `AnchorName/aws-check.txt`.

Prepare as credenciais em **Perfil → Chaves de API → Criar chave de API**: escolha **Acesso total** para os três testes, o **Espaço de trabalho** pretendido e **Gateway S3** em **Restrições e validade → Protocolos → Somente os que eu escolher**. Gere a chave, expanda sua linha e selecione **Credenciais S3 → Ativar**. Copie **ID da chave de acesso** e **Chave de acesso secreta** do diálogo. O token `dos_…` não é o segredo da AWS CLI. O segredo S3 só aparece ao ser gerado. **Ativa · mostrar** não o recupera depois. Se perdê-lo, substitua a chave e o par, migre os clientes e só então revogue a chave antiga.

Sua função deve permitir S3 e listagem, envio e download de arquivos. Um novo prefixo aninhado também exige permissão para criar pastas. O uso no plano gratuito é permitido dentro das cotas. Uma conta gratuita pode ter três chaves de API, com máximo global de 20. Restrições explícitas de acesso e uso continuam valendo em cada comando.

## Etapas: configurar um perfil privado

1. **Escolha um perfil que ainda não exista.** Este guia usa `dosya-help-check`. Confira `aws configure list-profiles` primeiro. Se esse perfil for de uma conexão existente, use outro nome de forma consistente.
2. **Informe o par de forma interativa.** Execute:

```sh
aws configure --profile dosya-help-check
```

Quando solicitado, informe o ID de acesso S3 gerado, seu segredo S3, `us-east-1` e `json`. Não cole credenciais como argumentos nem inclua os arquivos gerados em commits. A entrada interativa evita gravar o segredo no histórico de comandos, mas não a use numa sessão de terminal gravada. A configuração da AWS CLI não garante que a entrada fique oculta.

A AWS CLI salva o par em `~/.aws/credentials` e as configurações em `~/.aws/config` por padrão, também na pasta do usuário no Windows. São arquivos locais, não um cofre criptografado de senhas. Numa conta Unix privada, restrinja esses arquivos após configurar:

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **Defina o endereçamento S3 por caminho neste perfil.** Isso só muda a configuração dele:

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

Os valores esperados são `us-east-1` e `path`. Cada comando remoto abaixo informa `--endpoint-url` explicitamente. Omiti-lo pode enviar a requisição à AWS em vez do dosya. Não use um comando de identidade STS para validar essas credenciais: o dosya fornece um gateway S3, não o AWS STS.

4. **Confira as origens selecionadas em privado.** Execute `aws configure list --profile dosya-help-check`. Neste guia com perfil nomeado explícito, as credenciais devem vir do arquivo compartilhado de credenciais e a região, da configuração dele. Comandos sem `--profile` usam outra ordem de resolução e podem selecionar credenciais do ambiente. Mantenha a opção de perfil em cada teste. A listagem oculta a maioria dos caracteres das credenciais, mas sua saída ainda deve ficar em diagnósticos privados. Veja a [precedência de credenciais AWS](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html).

## Etapas: listar, enviar e baixar uma amostra

Troque `ws_example` em todo lugar pelo ID copiado do espaço de trabalho e `aws-check-20261014-unique.txt` por um novo nome que você confirmou estar livre. Execute numa pasta local de trabalho descartável. Não escolha uma chave existente importante: PUT pode substituir seu conteúdo atual por uma nova versão do dosya.

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

`--max-keys 10 --no-paginate` pede uma página pequena de listagem. Uma raiz autorizada vazia pode legitimamente não ter Contents. Isso não prova que não existam outras páginas. Percursos maiores devem seguir a paginação. O gateway limita cada página a 1.000 entradas.

PUT normalmente gera JSON com **ETag**. HEAD inclui **ContentLength**. GET grava o arquivo de destino e exibe os metadados da resposta. A linha de amostra acima tem 31 bytes, incluindo a quebra de linha. Escolha também outro nome de download, pois um arquivo local de saída existente pode ser substituído. `cmp` não exibe nada e termina com código zero para arquivos idênticos. No PowerShell, compare `(Get-FileHash ./source.txt).Hash` com `(Get-FileHash ./download.txt).Hash` e confira `$LASTEXITCODE` logo após cada comando AWS nativo. Em shells POSIX, use `echo $?` imediatamente. Um comando posterior substitui esse status.

Em **Arquivos** do dosya, confirme o mesmo nome e tamanho no espaço de trabalho escolhido ou na pasta de acesso restrito da chave. Código de saída zero na CLI e bytes baixados iguais são o teste da conexão. ETags de arquivos em várias partes não são hashes MD5 comuns. Esse procedimento não dá link público a nenhum destinatário.

## Resultado esperado e remoção planejada

Você tem um perfil dedicado cuja listagem direta do bucket funciona e cuja amostra passa pela comparação byte a byte após o download. Mantenha o perfil só se for usá-lo, com os arquivos de credenciais privados.

Para remover **só esta amostra conhecida**, confira bucket e chave de novo e execute:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObject retorna 204 mesmo para uma chave ausente. Uma resposta sem mensagens não prova que o objeto existia. Uma exclusão real envia o arquivo à lixeira do dosya e revoga seus compartilhamentos, sem liberar armazenamento imediatamente. A remoção definitiva segue a retenção efetiva do proprietário: sete dias no gratuito ou 30 no pago. Ela destrói os bytes recuperáveis.

Para encerrar a conexão, use **Revogar** na chave de API dedicada. É irreversível e também desativa seu par S3, sem remover seus dados na nuvem. Após conferir que está editando o perfil certo, remova só o bloco `[dosya-help-check]` do arquivo local de credenciais e `[profile dosya-help-check]` da configuração. Não exclua os arquivos compartilhados de configuração AWS. Apague amostras locais só após qualquer inspeção ainda necessária.

## Resolver problemas

**AccessDenied ao listar ou baixar.** **Somente envio** não basta. Confira escopo da chave, protocolo S3, espaço de trabalho vinculado, função do membro, endereço e restrições de horários ativos. A listagem da raiz S3 usa caminhos comuns de arquivos, não nomes de coleções WebDAV.

**SignatureDoesNotMatch.** Confira se o ID de acesso e o segredo vieram do mesmo diálogo S3 e se o cliente assina o endpoint, a região e o caminho exatos enviados. Uma reescrita no proxy ou outro perfil escolhido por um programa intermediário pode causar falha mesmo num perfil salvo corretamente.

**Limite de uso ou de requisições na entrada.** Um 429 XML **SlowDown** vem do controle de uso da chave ou função. Leia o campo Message e respeite Retry-After se fornecido. Reduza transferências paralelas se a recusa for de simultaneidade. Tentar de novo não repõe a cota de bytes. O limite separado na entrada retorna 429 JSON **{"ok":false,"error":"Too many requests"}**, com Retry-After, após esgotar 600 requisições por minuto por usuário ou 1.200 por minuto por IP. Aguarde esse intervalo e escalone tarefas com muitas requisições. Políticas de armazenamento e arquivos do espaço de trabalho e saída diária de dados continuam sendo limites separados.

**Um cliente de backup exige versionamento de bucket ou Object Lock.** Esses recursos de configuração AWS não têm suporte aqui. Configurar endereçamento por caminho não os fornece. Envios com o mesmo nome usam o histórico do dosya: padrão de 10 versões, remoção do excesso e retenção de sete dias para versões antigas de proprietários no gratuito. Não são IDs de versão AWS S3. Mantenha originais independentes.

Nunca publique credenciais completas, URLs de requisições assinadas nem saída de `--debug` sem ocultar dados sensíveis. Para recusas relacionadas ao relógio e à pré-assinatura, veja o guia específico de assinatura e horário.

## Guias relacionados

- [Configurações S3, operações compatíveis e erros de permissão](/integrations/s3-connect)
- [Resolver assinatura e validade de requisições S3](/integrations/s3-fix-signature-time-error)
- [Referência de configuração da AWS CLI](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)
