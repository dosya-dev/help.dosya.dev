---
{
  "articleId": "hc-s3-permissions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restrinja credenciais S3 e verifique o acesso",
  "summary": "Limite uma credencial S3 por permissão, protocolo, espaço de trabalho, pasta, endereço, horário e uso. Comprove operações de objeto permitidas e recusadas.",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Conferidos controles de chave de API, criação de credenciais S3, permissões de função, pastas de acesso restrito, erros de escopo, endpoint e limites de requisições em apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/delete-object.ts e apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.ts. Só evidência do repositório local, sem requisição em produção. Correção pontual conferida em 2026-10-22 com apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts e apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts: distinguir recusas XML de uso dos limites separados de requisições em JSON, corrigir a ordem das verificações do gateway e condicionar novas tentativas ao motivo da recusa. A data da revisão do artigo inteiro e as capturas mantêm o escopo original. Nenhuma requisição remota foi executada.",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "permissões S3",
    "erro AccessDenied do S3",
    "chave S3 restrita a pasta",
    "chave S3 só de leitura",
    "credenciais S3 com acesso mínimo necessário"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
Uma requisição S3 precisa passar por todos os limites da credencial e do espaço de trabalho. A permissão da chave de API limita a operação. **Protocolos** precisa permitir o gateway S3. Configurações de espaço de trabalho e pasta restringem o local. A função atual do solicitante nesse espaço pode restringir mais o acesso. Criar a credencial com sucesso não prevalece sobre mudanças posteriores de função ou participação.

## Etapas

O dosya oferece três permissões de chave de API para S3:

| Permissão | Uso previsto no S3 | Operações recusadas de propósito |
| --- | --- | --- |
| **Read only** | Listar buckets e objetos, conferir metadados e baixar objetos. | Envios retornam `API key scope 'read' cannot upload files`. Excluir e copiar também exigem Acesso total. |
| **Somente envio** | Adicionar novos objetos sem expor conteúdo armazenado. | Listar retorna `API key scope 'upload' cannot list files`. Ler retorna `API key scope 'upload' cannot download files`. |
| **Acesso total** | Ler, enviar, copiar, mover por operações compatíveis do cliente e excluir se a função também permitir. | Permissões da função, bloqueios, pastas de acesso restrito, limites de uso e política do espaço de trabalho continuam valendo. |

Excluir um objeto S3 move o arquivo do dosya para a lixeira e retorna 204, sem liberar armazenamento de imediato. A chave precisa de **Acesso total**, e a função, de `delete_own_files` ou `delete_any_file` para o objeto. Trate `aws s3 rm` como ação destrutiva, mesmo que ainda seja possível recuperar pela lixeira.

## Crie uma chave com acesso restrito

1. Entre em [Perfil → Chaves de API](https://app.dosya.dev/profile/api) e selecione **Criar chave de API**.
2. Em **Para que serve?**, dê um nome específico para o cliente. Em **O que ela pode fazer?**, escolha **Read only**, **Somente envio** ou **Acesso total**.
3. Expanda **Restrições e validade** e abra **Até onde ela alcança?**.
4. Em **Protocolos**, escolha **Somente os que eu escolher** e marque **Gateway S3**. Deixar S3 desmarcado faz a ativação da credencial mostrar **Não permitido** e o gateway retornar `This API key is not permitted to use the S3 gateway`.
5. Selecione o **Espaço de trabalho** exato. Escolha **Pasta** se o cliente só deve ver essa pasta e suas descendentes. Em uma chave restrita a uma pasta, a escolhida vira a raiz S3.
6. Adicione **Faixas de IP permitidas**, **Somente em um período semanal** ou limites em **Quanto ela pode usar?** se o cliente tiver requisitos estáveis. Campos de uso vazios não impõem limite explícito à chave, mas os limites do plano e da função ainda podem valer.
7. Escolha a validade, confira a frase que descreve a chave e selecione **Gerar chave**. Guarde o valor `dos_` mostrado uma única vez.
8. Expanda a chave nova. Ao lado de **Credenciais S3**, selecione **Ativar** e guarde `access_key_id` e `secret_access_key` revelados. Não será possível recuperar o segredo depois.

Credenciais S3 herdam escopo, alcance, condições de origem, validade e limites de uso da chave. Se já existirem credenciais, a ativação retorna `S3 credentials already exist for this API key. Delete and recreate to regenerate.` Chaves de API não podem ser editadas após a criação. Use **Duplicar configurações**, crie a substituta corrigida, teste-a e revogue a antiga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="Fluxo S3 com acesso mínimo necessário: permissão e alcance de pasta da chave de API, teste permitido de objeto e teste recusado fora do limite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprove uma operação S3 necessária e uma requisição inofensiva fora do limite declarado da chave antes de mover dados de produção. <a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrições de New API key no dosya, com Protocols, Workspace, alcance de pasta e validade." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Selecione o gateway S3 explicitamente e restrinja a credencial ao menor espaço de trabalho ou pasta necessário ao cliente. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Configure o cliente

Use o endpoint `https://api.dosya.dev/s3`, a região `us-east-1` e o ID do espaço de trabalho como nome do bucket. O nome de exibição não identifica o bucket.

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

Em uma chave restrita a uma pasta, os caminhos começam na pasta escolhida. Não inclua antes dela o caminho do app web. Isso buscaria uma pasta filha com o mesmo nome dentro da pasta de acesso restrito.

## Teste os dois lados do limite

Use um arquivo sem dados confidenciais e comandos adequados ao escopo escolhido:

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

Depois, faça uma requisição inofensiva que deva falhar: listar com chave só de envio, enviar com chave só de leitura, usar outro ID de espaço de trabalho numa chave vinculada ou pedir um caminho irmão fora da pasta de acesso restrito. Espere um erro XML do S3 com HTTP 403 e `AccessDenied`. Tentar outro espaço de trabalho retorna `This API key is pinned to a different workspace`.

A função no espaço de trabalho precisa incluir **Usar o gateway S3**. Listar objetos também exige acesso à página de arquivos. Baixar exige `download_files`. Enviar exige `upload_files`. Criar automaticamente pastas ausentes no caminho exige `create_folders`. Recusas relevantes incluem `This role is not permitted to use the S3 gateway`, `This role cannot list files`, `Download not allowed`, `Upload not allowed` e `Creating folders is not allowed`.

Limites separados de requisições permitem 600 por minuto por usuário e 1.200 por minuto por IP. Antes deles, o gateway confere limites explícitos de uso de requisições da chave e da função. Uma recusa por uso da chave ou da função retorna HTTP `429`, XML `SlowDown` e `Retry-After`. Os limites separados retornam HTTP `429`, JSON `{"ok":false,"error":"Too many requests"}` e `Retry-After`. Leia o motivo da resposta e respeite `Retry-After`. Reduza a simultaneidade se esse for o motivo da recusa. Aguardar ou substituir uma credencial válida não repõe uma cota de bytes esgotada.

## Validade, restrições a uma pasta e revogação

Uma chave de API expirada não autentica nem emite credenciais S3. Se a pasta de acesso restrito escolhida for movida para a lixeira ou removida, as requisições falham com `This API key's anchor folder is no longer available`. Um membro depois restrito a outra pasta não pode usar uma credencial vinculada fora da subárvore permitida.

Revogar a chave de API impede a autenticação de seu token Bearer e da chave de acesso S3 vinculada. A revogação não pode ser desfeita. Atualize o cliente S3 com uma credencial substituta testada antes de remover uma credencial usada por backup ou automação. Arquivos já enviados continuam no dosya. Revogar não os exclui nem os recupera.

## Resultado esperado

A operação necessária funciona dentro do bucket e da pasta escolhidos. A requisição planejada fora do limite ou com escopo errado retorna `AccessDenied`. A linha da chave identifica permissão, protocolo S3, alcance, validade e último uso, permitindo auditar e revogar a credencial de forma independente.

## Guias relacionados

- [Conecte um cliente compatível com S3](/integrations/s3-connect)
- [Escolha permissão de leitura, envio ou acesso total](/developers/api-key-scopes)
- [Restrinja uma chave a uma pasta](/developers/api-key-folder-access)
