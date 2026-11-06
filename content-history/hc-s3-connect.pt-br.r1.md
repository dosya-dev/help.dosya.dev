---
{
  "articleId": "hc-s3-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conectar um cliente compatível com S3",
  "summary": "Configure o acesso S3 com endereçamento por caminho, um bucket do espaço de trabalho e credenciais S3 geradas. Verifique transferências e entenda operações compatíveis e limites.",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 conforme a implementação e os testes do repositório local. Evidências locais: apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/router.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/operations/list-buckets.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/delete-objects.ts, apps/api/src/lib/s3/operations/upload-part.ts, apps/api/src/lib/s3/operations/create-multipart.ts, apps/api/src/lib/s3/operations/complete-multipart.ts, apps/api/src/lib/s3/operations/subresources.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, src/pages/developer/s3.astro. Os comandos externos vêm do código-fonte e foram conferidos em dados temporários de teste locais quando indicado. Não foram usadas credenciais de produção nem gravações remotas. As capturas existentes mantêm o escopo original de verificação. Evidências de visibilidade: apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/visibility.ts. Evidências das respostas de limitação de requisições: apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "conectar cliente S3 a armazenamento compatível",
    "endpoint S3",
    "endereçamento por caminho",
    "bucket do espaço de trabalho",
    "credenciais S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
Conecte o cliente S3 a `https://api.dosya.dev/s3` com **endereçamento por caminho**, região `us-east-1` e o par de credenciais S3 de uma chave de API do dosya. O bucket é o ID do espaço de trabalho, não o nome exibido. O gateway expõe arquivos comuns do espaço. Administração de buckets AWS e recursos de imutabilidade ficam fora do suporte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="Fluxo para conectar um cliente compatível com S3: crie uma chave restrita com S3 ativado. Baixe e compare a amostra, depois revogue a chave de teste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo para conectar um cliente compatível com S3: crie uma chave restrita com S3 ativado. Baixe e compare a amostra, depois revogue a chave de teste. <a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Selecione o espaço de trabalho pretendido e abra **Integrações → S3**. As **Configurações de conexão** mostram Endpoint, Region e Bucket do espaço atual. Se a página disser **Sua função não permite usar o gateway S3**, peça acesso S3 ao proprietário ou administrador antes de configurar o cliente. As permissões da função para listar, enviar, baixar e excluir continuam valendo separadamente.

Você pode usar S3 no plano gratuito, dentro das cotas de armazenamento e download. A criação de chaves de API tem limite de três para usuários efetivamente no plano gratuito e 20 no total. Limites explícitos da chave ou função podem restringir tamanho de arquivo, bytes baixados por dia, requisições por minuto ou transferências ativas. O protocolo é isento dos limites do plano para número de requisições e simultaneidade. Isso não remove restrições explícitas nem limites de saída de dados.

## Etapas: gerar o par de credenciais correto

1. Abra **Perfil → Chaves de API → Criar chave de API**. Informe um nome em **Para que serve?**. Para este teste de listagem, envio e download, escolha **Acesso total**. **Somente leitura** permite navegar e baixar, mas recusa envios. **Somente envio** não permite listar nem baixar objetos.
2. Em **Restrições e validade**, escolha **Somente os que eu escolher** para **Protocolos**, selecione **Gateway S3** e vincule a chave ao **Espaço de trabalho** pretendido. Escolha uma validade curta e confira os controles de endereço, horários ativos e uso adequados ao cliente. **Escolher pasta…** pode tornar uma pasta selecionada a raiz do cliente.
3. Selecione **Gerar chave**. Salve a chave de API `dos_…` completa se também precisar dela. Ela só aparece na criação. O cliente S3 precisa de um par separado, não desse valor.
4. Expanda a linha da chave salva. Em **Credenciais S3**, selecione **Ativar**. No diálogo **Credenciais S3**, copie **ID da chave de acesso**, **Chave de acesso secreta**, **Endpoint** e **Região** antes de **Fechar**. O ID começa com `DOSYA`. O segredo gerado tem 40 caracteres. Guarde-o no recurso protegido de credenciais do cliente.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Referência para conectar um cliente compatível com S3: diálogo New API key com Protocols, Workspace e controles de validade." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Referência para conectar um cliente compatível com S3: diálogo New API key com Protocols, Workspace e controles de validade. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A captura de tela mostra o formulário de restrições da chave de API, não o diálogo posterior do segredo S3. A opção S3 **Ativa · mostrar** pode exibir o ID de acesso de novo, mas mostra, no lugar do segredo, a mensagem **Não é possível recuperar a chave secreta. Para substituí-la, revogue e recrie a chave.** Ativar a mesma chave duas vezes é recusado com **S3 credentials already exist for this API key. Delete and recreate to regenerate.** Perder o segredo exige outra chave e outro par. Atualize os clientes dependentes e depois revogue a chave antiga. A revogação é irreversível e recusa tanto a chave quanto seu par S3. Ela não exclui arquivos salvos.

## Etapas: informar as configurações de conexão

| Campo do cliente | Valor no dosya |
| --- | --- |
| Endpoint compatível com S3 / URL do serviço | `https://api.dosya.dev/s3` |
| Região | `us-east-1` |
| Assinatura / autenticação | AWS Signature Version 4 |
| Chave de acesso | O ID de acesso `DOSYA…` gerado |
| Chave secreta | O segredo S3 correspondente, nunca a chave de API `dos_…` |
| Endereçamento | Por caminho (`forcePathStyle: true` no AWS SDK for JavaScript) |
| Bucket | O ID exato do espaço de trabalho copiado de **Integrações → S3**, como `ws_example` |

Não ponha o bucket no nome do host. O objeto com chave `checks/sample.txt` fica em `/s3/ws_example/checks/sample.txt` e aparece como `sample.txt` dentro de `checks` em **Arquivos**. S3 não adiciona a coleção `All` do WebDAV. `All/sample.txt` nomearia uma pasta comum. Copie os IDs exatos mesmo que o espaço de trabalho tenha mudado de nome.

Uma chave restrita a uma pasta mantém o ID do bucket do espaço de trabalho, mas resolve cada chave de objeto **em relação à sua pasta de acesso restrito**. Se essa pasta for `Projects`, `checks/sample.txt` chega a `Projects/checks/sample.txt`. Não acrescente `Projects` de novo no início. As restrições da participação no espaço e as da chave se aplicam em conjunto. Ela não alcança uma subárvore maior que a do membro, outro espaço vinculado nem uma pasta de acesso restrito na lixeira. Itens ocultos para o proprietário da chave ou sua função são excluídos, salvo se a função tiver **hide_files**, que permite vê-los. A chave não ignora essas regras de visibilidade por conta própria.

## Etapas: comprovar uma transferência de amostra

1. Liste o bucket escolhido, de preferência pelo ID direto. A descoberta de buckets pode ser filtrada aos espaços de trabalho permitidos. Só conseguir descobri-los não comprova permissão de envio.
2. Escolha outro nome de amostra num prefixo autorizado e descartável, como `checks/s3-first-sample.txt`. Envie bytes inofensivos e aguarde o resultado da operação no cliente. Um novo caminho aninhado pode criar pastas ausentes se sua função permitir criá-las.
3. Atualize **Arquivos** no dosya e confira o caminho real do espaço de trabalho e da pasta de acesso restrito, o nome e o tamanho em bytes. Baixe essa chave exata para outro arquivo local e compare o conteúdo ou um SHA-256 calculado localmente.
4. Decida o destino de `checks/s3-first-sample.txt`: mantenha para inspeção ou exclua esse objeto exato pelo cliente. Para encerrar a conexão de teste, selecione **Revogar** na linha dedicada em **Perfil → Chaves de API**. Excluir só o perfil local mantém a amostra na nuvem e a chave intactas.

PutObject retorna HTTP 200 com ETag após confirmar a gravação. GET retorna os bytes do objeto ou uma resposta por intervalo. A listagem é XML, com até 1.000 entradas por página. Clientes devem seguir os tokens de continuação. ETag sozinho não é um hash universal de arquivo: objetos em várias partes usam ETags de várias partes. Essas operações não criam URL pública de compartilhamento. Use o compartilhamento do dosya se o destinatário precisar de acesso sem suas credenciais.

## Operações compatíveis e consequências

O roteador implementa listagem de buckets e objetos, HEAD, envio, download, cópia, exclusão, exclusão em lote, marcadores de diretório e início, envio de parte, cópia de parte, listagem, conclusão e aborto de envios em várias partes. A exclusão em lote aceita até 1.000 chaves e informa erros por chave. As partes vão de 1 a 10.000, com máximo de 5 GiB cada. Seus limites reais de objeto e armazenamento podem ser bem menores. Uma transferência com falha pode deixar um envio em várias partes incompleto. Use a ação de abortar do cliente, em vez de presumir que cancelar localmente removeu as partes.

Buckets correspondem a espaços de trabalho existentes. Uma requisição CreateBucket para um espaço existente e acessível pode retornar 200 como teste de compatibilidade, mas não cria espaços. Exclusão de buckets, IAM e ACLs da AWS, regras de ciclo de vida, CORS configurável, replicação, versionamento AWS S3 e Object Lock, retenção e retenção por ordem legal não estão disponíveis neste gateway. Gravações de configuração retornam 501 **NotImplemented**. Algumas leituras retornam configuração vazia ou um erro de ausência específico. Não escolha este endpoint para software que exija imutabilidade S3 ou garantias de retenção por ordem legal.

Enviar para um caminho já ocupado cria outra **versão de arquivo do dosya**, não um ID de versão AWS. O histórico do espaço de trabalho tem limite padrão de 10 versões. Um limite positivo configurado remove o excesso, e uma rotina de retenção de sete dias remove versões antigas de proprietários no plano gratuito. Mantenha os originais para recuperação. Excluir um objeto elegível retorna 204 mesmo se já estiver ausente. O arquivo existente vai para a lixeira e seus links de compartilhamento são revogados. A lixeira ocupa armazenamento até a remoção definitiva e segue a retenção efetiva do proprietário: sete dias no gratuito, 30 nos demais. Reconectar o cliente não recupera bytes removidos definitivamente nem credenciais revogadas.

## Resolver problemas

| Resultado | Conferência ou correção |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | Confirme o ID de acesso S3. Chaves expiradas, revogadas e inválidas são recusadas. |
| `SignatureDoesNotMatch` / `The request signature does not match` | Confira o segredo do par e o endpoint e o caminho exatos usados na assinatura. Descarte a requisição antiga e deixe o cliente assinar de novo. |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | Crie uma chave com S3 nos protocolos selecionados. |
| `This API key is pinned to a different workspace` | Use o ID de bucket copiado que corresponda ao espaço vinculado à chave. |
| `This role is not permitted to use the S3 gateway` | O proprietário ou administrador do espaço de trabalho deve conferir o acesso S3 da função. |
| `Upload not allowed`, `Creating folders is not allowed` ou `Object is locked` | Confira se a operação pedida corresponde às permissões da função e ao estado do destino. |
| `EntityTooLarge` ou `QuotaExceeded` | Confira limites de tamanho de arquivo, armazenamento do espaço de trabalho e limites explícitos da chave ou função antes de tentar de novo. |
| 429 XML `SlowDown` | O controle de uso da chave ou função recusou a requisição ou transferência. Leia o campo Message específico, respeite Retry-After se fornecido e reduza o paralelismo se a recusa for de simultaneidade. Uma cota de bytes exige sua renovação ou uma mudança autorizada do limite. |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | O limite independente na entrada foi atingido: 600 requisições por minuto por usuário ou 1.200 por minuto por IP. Respeite Retry-After, reduza a frequência e escalone as tarefas que usam esse usuário ou IP. |

A autenticação vem antes das verificações de protocolo, condições da chave, uso, espaço de trabalho vinculado, membro e pasta de acesso restrito e função. Corrigir uma recusa pode revelar outra. Não amplie uma chave restrita só para ocultar outra falha de operação.

## Resultado esperado

O cliente usa o ID copiado do espaço de trabalho para acessar o bucket com requisições SigV4 com endereçamento por caminho. O destino da amostra aparece em **Arquivos**, e os bytes baixados à parte correspondem ao original. Salvar o nome da conexão ou entrar sem essa conferência deixa a configuração incompleta.

## Guias relacionados

- [Executar a amostra da AWS CLI com perfil isolado](/integrations/s3-aws-cli-connect)
- [Resolver erros de assinatura e horário da requisição](/integrations/s3-fix-signature-time-error)
- [Definir as restrições de protocolo de uma chave](/developers/api-key-protocols)
