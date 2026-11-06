---
{
  "articleId": "hc-s3-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de autenticação e acesso no S3 do dosya",
  "summary": "Use o código de erro S3 para corrigir credenciais, configurações SigV4, restrição ao espaço de trabalho, permissões, limites de arquivo, cota ou limite de requisições.",
  "category": "troubleshooting",
  "articleSlug": "s3",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/integrations/s3.tsx; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/usage/enforce.ts. Nenhuma requisição S3 foi feita em produção.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "erro SignatureDoesNotMatch no S3 do dosya",
    "erro InvalidAccessKeyId no S3",
    "erro AccessDenied no S3",
    "erro SlowDown no S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "0396cd322a6ffa030de43a2d47cf0c2d9fbef02d3799d853001d16fb515119b4"
}
---
Guarde o código e a mensagem S3 completos, o status HTTP e o horário da requisição antes de mudar o perfil do cliente. A autenticação é avaliada antes de permissão de protocolo, espaço de trabalho fixado, participação, pasta de acesso restrito, função e política de envio. Corrigir uma etapa pode revelar a recusa seguinte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-workflow-map-2026-10-14.webp" alt="Diagnóstico S3: validar o par de acesso DOSYA e SigV4 por caminho, listar o espaço de trabalho fixado e testar uma operação de objeto permitida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece listando um bucket ou prefixo, só para leitura. Tente enviar ou excluir só após conferir identidade, espaço de trabalho e visibilidade. <a class="workflow-map-full" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Copie os valores atuais de **Integrations → S3** e da linha da chave de API correspondente:

| Campo do cliente | Valor necessário |
| --- | --- |
| Endpoint | `https://api.dosya.dev/s3` |
| Região | `us-east-1` |
| Assinatura | AWS Signature Version 4 |
| Endereçamento | Por caminho; `forcePathStyle: true` no AWS SDK para JavaScript |
| Chave de acesso | ID gerado que começa com `DOSYA`, não a chave de API `dos_…` |
| Chave secreta | Segredo S3 de 40 caracteres pareado com esse ID de acesso |
| Bucket | ID exato do espaço de trabalho, como `ws_example`, não seu nome |

Não inclua o bucket no nome do host. Uma chave restrita a uma pasta mantém o ID do espaço de trabalho como bucket e usa chaves de objeto relativas à pasta de acesso restrito. Se ela for `Projects`, a chave de objeto `checks/a.txt` acessa `Projects/checks/a.txt`. Repetir `Projects/` procura no caminho aninhado errado.

O segredo S3 não pode ser recuperado depois. Se a linha mostrar **Não é possível recuperar a chave secreta. Para substituí-la, revogue e recrie a chave.** e você perder o segredo salvo no cliente, crie uma nova chave e um novo par de credenciais. Atualize os clientes dependentes, confirme o novo par e revogue a chave antiga. A revogação é permanente, mas não exclui arquivos.

## Confira a resposta exata

| Resultado S3 | Causa a conferir | Como resolver |
| --- | --- | --- |
| `InvalidAccessKeyId` / **The access key ID does not exist** | ID de acesso errado, chave revogada/vencida ou chave `dos_…` colada | Copie o ID de acesso `DOSYA…` da linha correta. Crie outro par se a linha não estiver mais ativa. |
| `SignatureDoesNotMatch` / **The request signature does not match** | Segredo não corresponde ao ID de acesso ou cliente assinou outro endpoint/caminho/consulta | Informe o segredo pareado, endpoint, região e opção de caminho. Descarte a requisição que falhou e deixe o SDK assinar outra. |
| `AccessDenied` / **This API key is not permitted to use the S3 gateway** | Restrição de protocolo da chave exclui S3 | Crie ou substitua a chave com **Gateway S3** selecionado em Protocolos. |
| **This API key is pinned to a different workspace** | Bucket diverge do espaço de trabalho fixado na chave | Use o ID do bucket do espaço fixado ou emita outra chave restrita ao espaço necessário. |
| **This role is not permitted to use the S3 gateway** | Função do membro não permite acesso S3 | Peça ao proprietário ou administrador do espaço de trabalho para conceder permissão S3 à função. Ampliar a chave não contorna a função. |
| `NoSuchBucket`, objeto ausente ou listagem vazia inesperada | ID do espaço errado, caminho relativo à pasta, acesso restrito do membro, estado oculto/bloqueado ou lixeira | Liste o bucket/raiz permitido e monte o caminho pelos nomes retornados. Compare com os arquivos do dosya na conta do proprietário da chave. |
| **Upload not allowed**, **Creating folders is not allowed** ou **Object is locked** | Escopo/função nega a operação ou destino bloqueado | Escolha operação/destino permitido. Confira a função do usuário antes de ampliar a chave. |
| `EntityTooLarge` | Objeto excede política de tamanho ou limite ativo da chave/função | Leia a mensagem, use arquivo aceito ou peça a um administrador autorizado para alterar o limite real. |
| `QuotaExceeded` | Falta armazenamento disponível no espaço de trabalho | Libere espaço ou amplie a capacidade antes de iniciar outro envio em várias partes. |
| 429 XML `SlowDown` | Regra explícita de requisição/transferência/bytes recusou a operação | Respeite `Retry-After` quando houver. Reduza as transferências paralelas para respeitar os limites de simultaneidade. Cotas de bytes exigem renovação da cota ou mudança autorizada do limite. |
| 429 JSON **Too many requests** | Limite de entrada de 600 requisições/minuto por usuário ou 1.200/minuto por IP | Aguarde `Retry-After`, reduza consultas/listagens e distribua no tempo os clientes que usam a mesma identidade ou endereço. |

Em uma requisição pré-assinada, `X-Amz-Expires` deve ser um inteiro de 1 a 604.800 segundos. **Request has expired** indica fim da validade assinada. Gere outra URL, sem editar a consulta: alterar um parâmetro assinado invalida a assinatura.

## Resultado esperado

1. Liste o bucket exato do espaço de trabalho ou o prefixo permitido. Descobrir o bucket comprova visibilidade, não permissão de envio ou exclusão.
2. Baixe um objeto conhecido e inofensivo para um novo caminho local. Compare o tamanho ou o SHA-256 com a origem.
3. Se a chave e a função permitirem envio, envie bytes de teste com nome único para um prefixo autorizado e descartável. Aguarde HTTP 200, atualize **Arquivos** e baixe o objeto para comparar.
4. Aborte pelo cliente envios em várias partes que falharem. Cancelar localmente pode deixar partes incompletas.

A listagem retorna até 1.000 entradas por página. O cliente precisa seguir tokens de continuação. Números de parte vão de 1 a 10.000 e cada parte do protocolo pode ter até 5 GiB. Limites efetivos de objeto, armazenamento, credencial e função podem ser bem menores.

## Entenda mudanças bem-sucedidas, mas inesperadas

Enviar para um caminho existente no dosya cria outra versão do arquivo. Não é um ID de versão AWS. Regras de histórico/retenção continuam valendo. Excluir um objeto elegível o move à lixeira, revoga links de compartilhamento e pode retornar 204 mesmo se já ausente. A lixeira ocupa armazenamento até a remoção permanente, que não pode ser desfeita.

O gateway não oferece administração AWS IAM/ACL, regras de ciclo de vida, replicação, versionamento S3 ou Object Lock/retenção por ordem legal. Tentativas de gravar configurações de recursos incompatíveis retornam `NotImplemented`. Se uma ferramenta exigir essas garantias, mudar credenciais não torna a operação compatível.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Formulário de restrições de nova chave de API do dosya: protocolo S3, espaço de trabalho fixado, alcance de pasta, validade e condições de uso." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Confira restrições de protocolo e espaço de trabalho na chave dona do par S3. Cada restrição continua valendo após conferir a assinatura. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Peça ajuda sem expor credenciais

Se uma listagem mínima falhar, informe cliente/versão, endpoint, região, endereçamento, ID do bucket, método, prefixo do objeto, status HTTP, código/mensagem S3, horário aproximado e fuso e se a chave é restrita a espaço de trabalho/pasta. Oculte o ID de acesso se sua política exigir. Nunca envie chave secreta, cabeçalho `Authorization`, parâmetros de consulta de uma URL pré-assinada ou caminho completo de objeto privado.

## Guias relacionados

- [Conecte o S3](/integrations/s3-connect)
- [Restrinja permissões S3](/developers/s3-permissions)
