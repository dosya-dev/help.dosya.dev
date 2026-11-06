---
{
  "articleId": "hc-s3-fix-signature-time-error",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrigir um erro de horário na assinatura S3",
  "summary": "Distinga divergência de assinatura S3 de URL pré-assinada com validade vencida. Confira o relógio de quem assina e tente outra requisição só de leitura ao dosya, recém-assinada.",
  "category": "integrations",
  "articleSlug": "s3-fix-signature-time-error",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-14 conforme a implementação e os testes do repositório local. Evidências locais: apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/auth.presign-expiry.unit.test.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/xml.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts. A revisão do código confirma que não há código RequestTimeTooSkewed nem tolerância a diferença entre relógios para cabeçalhos comuns ou pré-assinaturas futuras. Referências oficiais: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://support.apple.com/guide/mac-help/set-the-date-and-time-mchlp2996/mac; https://learn.microsoft.com/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings; https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html. Os comandos externos vêm do código-fonte e foram conferidos em dados temporários de teste locais quando indicado. Não foram usadas credenciais de produção nem gravações remotas. As capturas existentes mantêm o escopo original de verificação. Fontes oficiais complementares conferidas: https://github.com/systemd/systemd/blob/main/man/timedatectl.xml; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Correção da revisão: a ilustração anterior foi substituída por um diagrama de processo baseado no código-fonte e no guia atual. Ambos os temas de 1200x675 foram inspecionados, sem corte de texto, incluindo página estreita e tamanho original. Os diagramas mostram etapas de comandos, não uma interface inventada do app. Correção pontual da origem conferida em 2026-10-22 conforme apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts e apps/help/src/content/articles/revoke-api-key.md: distinguir segredo perdido de possível exposição, priorizar revogação se houver exposição e manter a ressalva de propagação no cache. A data de revisão integral e as capturas existentes mantêm o escopo original. Nenhuma credencial foi alterada nem requisição remota executada.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "corrigir erro S3 RequestTimeTooSkewed",
    "SignatureDoesNotMatch",
    "URL pré-assinada expirada",
    "S3 relógio assinatura"
  ],
  "sourceRevision": 6,
  "sourceHash": "b79a5f8a8d71fac20fa3c7435580aecf2ef753a4f4595b94def06bfca46f575a"
}
---
Leia **Code** e **Message** exatos da resposta S3 antes de mudar o relógio ou as credenciais. `RequestTimeTooSkewed`, `SignatureDoesNotMatch` e URL pré-assinada expirada são falhas diferentes. O gateway atual do dosya emite os dois últimos casos descritos abaixo. Ele **não** implementa resposta `RequestTimeTooSkewed` nem tolerância documentada a diferença entre relógios para requisições comuns.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" alt="Diagrama: distinga divergência de assinatura de validade vencida de URL pré-assinada, confira o sistema que de fato assina, crie uma nova requisição e teste uma listagem de bucket só de leitura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagrama: distinga divergência de assinatura de validade vencida de URL pré-assinada, confira o sistema que de fato assina, crie uma nova requisição e teste uma listagem de bucket só de leitura. <a class="process-diagram-full" href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-fix-signature-time-error-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar: identificar o erro real

Salve o status e os campos Code/Message do XML de uma operação com falha, ocultando dados sensíveis. Anote a versão do cliente e o host e o caminho reais do endpoint. O XML de autenticação do dosya inclui **RequestId**, hoje `0`, não campos garantidos de hora do servidor ou diferença máxima entre relógios para diagnóstico. Remova Authorization, segredos S3 e todos os parâmetros de consulta da URL pré-assinada de qualquer material compartilhado.

| Resposta | Significado na implementação atual do dosya |
| --- | --- |
| 403 `SignatureDoesNotMatch` / `The request signature does not match` | A assinatura SigV4 recalculada difere. Confira se o segredo corresponde ao ID e se os dados assinados mudaram. Só essa mensagem não prova erro no relógio. |
| 403 `AccessDenied` / `Request has expired` | A requisição pré-assinada passou da data e hora assinadas mais o prazo de validade declarado. |
| 400 `InvalidRequest` / `X-Amz-Expires is required for presigned requests` | A requisição autenticada por parâmetros de consulta omitiu a duração obrigatória da validade. |
| 400 `InvalidRequest` / `X-Amz-Expires must be an integer between 1 and 604800 seconds` | A duração declarada é inválida. Gere de novo, em vez de editar. |
| 400 `InvalidRequest` / `Invalid X-Amz-Date` | A data pré-assinada não está no formato `YYYYMMDDTHHMMSSZ` do analisador. |
| 403 `AccessDenied` / `Missing X-Amz-Date` | A requisição assinada por cabeçalho não tem data e hora. |
| 403 `InvalidAccessKeyId` | O ID de acesso é inválido, revogado, expirado ou indisponível por outro motivo. Sincronizar a hora não restaura a chave. |

O prazo de pré-assinatura verificado é de **1 a 604.800 segundos (sete dias)**. O servidor aceita o instante exato do fim da validade e recusa qualquer instante posterior. O código atual de autenticação por cabeçalho não tem verificação geral de “±5/15 minutos”, nem a pré-assinatura tem janela de tolerância para data futura. Não conte com uma assinatura antiga de cabeçalho ainda funcionar nem presuma tolerância da AWS aqui. Gere outra requisição a cada tentativa.

Se o cliente informar **RequestTimeTooSkewed**, confira se a requisição foi mesmo para `api.dosya.dev/s3`, não para a AWS, outro serviço ou um proxy. A explicação exibida pelo cliente pode resumir outra resposta real. O [guia de solução de problemas](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html) da AWS explica falhas de assinatura AWS ligadas ao relógio. Ele não define a política de horário do dosya.

## Etapas: conferir o relógio de quem assina

1. Pause a tarefa automática com falha para parar de reenviar os mesmos dados assinados. Veja se a assinatura ocorre no computador, num contêiner, num executor de compilação ou servidor de aplicação. Corrigir o relógio do navegador não corrige uma assinatura criada em outro lugar.
2. Confira a hora UTC desse sistema. Os comandos abaixo só mostram hora e status. Não alteram a máquina:

```sh
# macOS or Linux
 date -u '+%Y-%m-%dT%H:%M:%SZ'
# Linux systems that use systemd (not every container has it)
 timedatectl status
```

```powershell
# Windows PowerShell
(Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
w32tm /query /status
```

3. Compare com uma referência de horário confiável da organização. UTC representa o mesmo instante em todos os fusos. Mudar só o fuso exibido não sincroniza o relógio. O cabeçalho HTTP Date do servidor ajuda a notar diferenças grandes, mas não é um serviço oficial de sincronização. Proxies e caches podem torná-lo enganoso.
4. Se a hora estiver errada, use o ajuste automático aceito pelo sistema operacional ou o serviço de horário do administrador. No macOS, as configurações Date & Time permitem data e hora automáticas. No Windows, Date & time tem controles de sincronização. No Linux com systemd, confira o estado NTP informado. Dispositivos gerenciados, máquinas virtuais e contêineres podem precisar que o administrador do host repare a sincronização. Confira a saída UTC de novo após mudar.

Esses comandos podem exigir um serviço ou permissão na sua plataforma. Uma falha de `timedatectl` ou `w32tm` não prova credenciais inválidas do dosya. Mantenha o sistema que assina sincronizado sem desativar a verificação HTTPS nem ampliar permissões da chave.

## Etapas: emitir outro teste assinado, só de leitura

Use um perfil da AWS CLI v2 configurado corretamente, aqui `dosya-help-check`. Ele deve conter o par de ID de acesso e segredo **S3**, com `us-east-1` e `s3.addressing_style` definido como `path`. Obtenha o par em **Perfil → Chaves de API**, expanda uma chave com S3 ativado e selecione **Credenciais S3 → Ativar**. O segredo só fica disponível nesse diálogo de geração. Use uma chave **Somente leitura** para diagnóstico, vinculada ao seu espaço de trabalho e com **Gateway S3** permitido. Sua função no espaço também deve permitir S3 e listagem.

Configure o perfil de forma interativa com `aws configure --profile dosya-help-check`, não passando o segredo como argumento do shell. Nunca substitua um perfil existente sem relação com este teste. Defina o endereçamento por caminho com `aws configure set s3.addressing_style path --profile dosya-help-check`. Troque `ws_example` abaixo por **Bucket** de **Integrações → S3**:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 1 --no-paginate
```

Executar este comando assina outra requisição. Repetir uma URL pré-assinada salva não faz isso. Espere uma página de listagem, talvez sem Contents num local vazio, e código de saída zero na CLI. A listagem só de leitura não substitui nem exclui arquivos. Se o resultado mudar para recusa de protocolo, função, IP, horários ativos ou uso, o sintoma de horário ou assinatura foi resolvido, mas o acesso ainda exige correção própria. A chave não concede permissões além da sua função. Não é preciso ampliar o plano só para corrigir a assinatura, embora limites de chaves e regras normais de cota continuem valendo.

## Links pré-assinados, proxies e assinatura divergente

**URL expirada.** Peça ao app confiável que gerou a URL para criar outra após o sistema que assina estar com a hora certa. Não estenda `X-Amz-Expires`, reescreva `X-Amz-Date` nem remova parâmetros à mão. Eles participam da assinatura. Uma URL pré-assinada contém credenciais. Compartilhe só com o destinatário pretendido e nunca em diagnósticos públicos. Gerar outra fornece uma nova URL, não um compartilhamento público permanente do dosya. Revogar a credencial de origem também remove o acesso.

**Relógio certo, mas SignatureDoesNotMatch persiste.** Confira se o ID `DOSYA…` corresponde ao segredo gerado para essa chave exata. Confirme `/s3` no endpoint e o endereçamento por caminho ativo. Confira se o método assinado, o caminho do objeto, os parâmetros codificados, o cabeçalho Host e o cabeçalho de hash do corpo chegam sem mudanças. Um proxy que reescreva qualquer componente assinado pode invalidar a assinatura. Confira o perfil selecionado pela tarefa que falha. Sem `--profile` explícito, os comandos podem usar credenciais do ambiente. Confira as origens pretendidas com `aws configure list --profile dosya-help-check` em privado.

**Requisição em cache ou repetida.** Desative a reutilização de cabeçalhos Authorization ou URLs pré-assinadas salvos na tarefa. Deixe o SDK assinar cada requisição ao enviar. Reenviar bytes idênticos mantém a validade antiga. Se o teste direto evitar um proxy, compare o comportamento com uma assinatura nova em cada rota, sem levar uma assinatura entre hosts diferentes.

**Segredo perdido ou exposto.** S3 **Ativa · mostrar** não recupera o segredo. Se perdeu o segredo sem suspeita de exposição, crie credenciais substitutas, atualize o sistema afetado que assina, valide a substituição e depois revogue a chave antiga. Se suspeitar de exposição, revogue primeiro a chave de API exposta e aceite a indisponibilidade temporária do cliente. Não a mantenha ativa enquanto testa a substituta. A revogação é irreversível e afeta todos os clientes que usam a chave e o par, mantendo arquivos na nuvem intactos. A invalidação do cache começa na revogação, mas outras instâncias isoladas ou caches de borda podem manter a autorização por um tempo. Confirme a recusa da credencial antiga com uma requisição inofensiva só de leitura. Não substitua chaves de outros clientes só por uma requisição malformada.

## Resultado esperado

Uma requisição só de leitura recém-gerada funciona no bucket pretendido do dosya ou retorna uma recusa de acesso exata para diagnóstico separado. Não foi preciso alterar dados para comprovar a assinatura. Após a correção, anote em privado o sistema que assina, o endpoint e a data e hora para a tarefa agendada usar a mesma configuração na próxima vez.

## Guias relacionados

- [Perfil AWS CLI e teste de transferência](/integrations/s3-aws-cli-connect)
- [Campos de conexão S3 e limites de permissão](/integrations/s3-connect)
- [Resolver outras falhas de acesso S3](/troubleshooting/s3)
