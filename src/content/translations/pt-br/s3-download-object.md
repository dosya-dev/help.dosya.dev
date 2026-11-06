---
{
  "articleId": "hc-s3-download-object",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um objeto com um cliente S3",
  "summary": "Baixe um objeto do dosya pelo gateway S3 com a AWS CLI, usando endpoint, região, bucket do espaço de trabalho e permissões de leitura documentados.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código-fonte em 2026-10-14 conforme apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts e testes de caminhos e pastas de acesso restrito S3. Nenhum objeto de produção foi baixado. Correção pontual da origem conferida em 2026-10-22 conforme a referência configure da AWS CLI (https://docs.aws.amazon.com/cli/latest/reference/configure/), a referência de configuração S3 da AWS (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) e o guia de perfil dedicado em apps/help/src/content/articles/s3-aws-cli-connect.md: argumentos de segredo em comandos e gravações no perfil padrão foram trocados por configuração interativa de perfil nomeado, endereçamento por caminho local ao perfil e seleção explícita do perfil em cada comando remoto. A data de revisão integral e as capturas existentes mantêm o escopo original. Nenhuma credencial foi informada nem requisição remota executada.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 baixar objeto",
    "AWS CLI download de armazenamento na nuvem",
    "endpoint S3 dosya",
    "credenciais S3 somente leitura"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
O dosya expõe cada espaço de trabalho por um bucket compatível com S3. O endpoint é `https://api.dosya.dev/s3`, a região de assinatura é `us-east-1` e o nome do bucket é o ID do espaço mostrado em **Integrações → S3**.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="Fluxo de download de objeto na AWS CLI com endpoint S3 do dosya, região us-east-1, bucket com ID do espaço de trabalho, chave de objeto e caminho local de saída." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifique o bucket do espaço de trabalho e a chave de objeto relativa, confira o tamanho e copie os bytes para um caminho local escolhido de propósito. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Preparar credenciais e permissões

Sua função no espaço de trabalho deve permitir **Gateway S3**, acesso a arquivos e downloads. Se o próprio S3 for negado, a página informa **Sua função não permite usar o gateway S3**. Um proprietário ou administrador deve mudar a função.

Em **Perfil → Chaves de API**, crie uma chave **Somente leitura** e restrinja os protocolos a **Gateway S3** se ela for só para downloads. Associe credenciais S3 à chave de API. O dosya mostra a chave de acesso secreta uma vez. Copie-a para um local seguro de credenciais durante a criação.

Vincular a credencial a um espaço de trabalho pode limitar a credencial ao bucket esperado. A restrição a uma pasta também funciona: ela vira `/` na visualização S3. As chaves de objeto são relativas à pasta, e caminhos acima ou ao lado dela ficam inacessíveis.

Escolha um perfil AWS CLI novo e dedicado para este download. Confira `aws configure list-profiles` primeiro. Se `dosya-download-test` já existir, use outro nome livre de forma consistente em todos os comandos abaixo.

Informe o ID de acesso S3 e o segredo exibidos de forma interativa:

```sh
aws configure --profile dosya-download-test
```

Quando solicitado, informe o ID de acesso S3, seu segredo, `us-east-1` e `json`. Não ponha o segredo num argumento nem use uma sessão de terminal gravada. A entrada interativa evita que o segredo fique no histórico de comandos, mas não garante que as credenciais digitadas fiquem ocultas. A AWS CLI salva credenciais em `~/.aws/credentials` e configurações em `~/.aws/config` por padrão. São arquivos locais, não um cofre criptografado de senhas. Mantenha-os privados, fora de transcrições compartilhadas e repositórios.

Defina o endereçamento por caminho só para este perfil:

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Mantenha `--profile dosya-download-test` em cada comando remoto para que este guia não use nem altere o perfil padrão.

## Etapas

1. Copie o ID do espaço de trabalho em **Integrações → S3** e identifique a chave de objeto exata listando um prefixo restrito:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. Confira `ContentLength` do objeto S3 sem baixar o conteúdo:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Escolha outro nome local ou faça backup do caminho atual. `aws s3 cp` pode substituir o destino local indicado no comando.
4. Baixe o objeto:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Compare a contagem local de bytes com `ContentLength` de `head-object`. Se a origem tiver uma soma de verificação confiável obtida à parte, calcule-a localmente com o mesmo algoritmo e compare. Não presuma que todo ETag S3 seja um hash de conteúdo portável.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Página de integração S3 do dosya com criação de credenciais, endpoint do gateway, região us-east-1 e ID do bucket do espaço de trabalho ativo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A integração S3 fornece as três constantes de conexão exigidas pela AWS CLI: endpoint, região de assinatura e bucket com ID do espaço de trabalho. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resolver problemas

- `AccessDenied: API key scope 'upload' cannot download files` indica chave só de envio. Crie outra somente de leitura ou de acesso total.
- `AccessDenied: Access denied` indica que a função não tem acesso geral a arquivos. `AccessDenied: Download not allowed` identifica a permissão separada de download.
- `NoSuchBucket` costuma indicar ID de espaço de trabalho incorreto, chave vinculada a outro espaço ou usuário que já não é membro dele.
- `NoSuchKey` indica que o caminho relativo não aponta para um arquivo visível fora da lixeira. Conteúdo oculto também aparece como ausente. Uma chave restrita a uma pasta deve omitir todos os segmentos acima dessa pasta.
- `AccessDenied: Object is locked` indica bloqueio completo no arquivo ou num ancestral. O desbloqueio pessoal no app web não transforma uma requisição S3 num download permitido.
- `SignatureDoesNotMatch` exige conferir o par de chaves de acesso, endpoint e região de assinatura `us-east-1`. Não é possível regenerar só o segredo, exibido uma vez. Associe outro par de credenciais S3 se o perder.
- Um intervalo de bytes impossível de atender retorna HTTP `416` com `Content-Range: bytes */SIZE`. Confira o tamanho atual do objeto e tente de novo sem o intervalo desatualizado.

O download só lê no dosya, sem remover, mover ou alterar o objeto na nuvem. Substituir um caminho local de saída existente é um efeito local que não pode ser desfeito pelo dosya, a menos que exista outra cópia local.

## Resultado esperado

A AWS CLI termina com sucesso, o tamanho do arquivo local é igual ao `ContentLength` S3 e a soma de verificação conhecida à parte coincide, quando disponível. O objeto de origem fica no mesmo caminho do espaço de trabalho do dosya, sem alteração na nuvem.

## Guias relacionados

- [Conectar um cliente S3](/integrations/s3-connect)
- [Restringir permissões S3](/developers/s3-permissions)
