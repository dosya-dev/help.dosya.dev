---
{
  "articleId": "hc-api-key",
  "locale": "pt-br",
  "revision": 2,
  "title": "Crie e gerencie uma chave de API",
  "summary": "Gere uma chave no Perfil, escolha permissões e restrições, guarde-a enquanto estiver visível e depois substitua ou revogue.",
  "category": "developers",
  "articleSlug": "api-key",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código-fonte revisado em 2026-10-14. Evidências: apps/web/src/pages/profile/api.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/web/src/lib/api-keys.test.ts, apps/web/src/lib/usage-units.ts, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-limits.unit.test.ts, apps/api/src/lib/access/write-validation.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/conditions.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/middleware.ts, apps/api/src/lib/auth-guards.ts, apps/api/src/pages/api/workspaces/index.ts, apps/api/src/lib/files/download-grant-core.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/usage/durable-object.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/lib/access/write-validation.unit.test.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/lib/usage/durable-object.daily.unit.test.ts. Contratos e testes do repositório verificados localmente. Nenhuma requisição ou credencial de produção foi usada.",
  "related": [
    "hc-sessions"
  ],
  "keywords": [
    "chave de API",
    "token de API",
    "desenvolvedor",
    "escopo",
    "WebDAV",
    "S3",
    "revogar",
    "integração"
  ],
  "sourceRevision": 3,
  "sourceHash": "c6cc58dd2651c04a13d5e529fa81cfddaec1be507e455e5737e233c1aebf29e0"
}
---
Abra **Perfil → Chaves de API**, selecione **Criar chave de API**, dê um nome e escolha o que ela pode fazer. Confira **Restrições e validade** antes de selecionar **Gerar chave** e copie a chave com o diálogo de resultado aberto. A chave completa só aparece uma vez.

## Antes de começar

- Entre na conta que a integração deve usar. As chaves de API são gerenciadas no perfil da conta e podem ser restritas a um espaço de trabalho.
- Confira o protocolo e as permissões necessários à ferramenta. Crie uma chave separada por ferramenta para identificar e revogar cada uma.
- Prepare armazenamento privado para a credencial. Não coloque a chave em repositório público, captura de tela compartilhada ou mensagem de suporte.
- Se quiser restringir a um espaço de trabalho ou a uma pasta, confirme que participa desse espaço e saiba qual pasta a integração deve alcançar.

## Etapas: gere e salve uma chave

1. **Encontre as chaves de API.** Abra **Menu da conta** na foto de perfil, selecione **Perfil** e depois **Chaves API** na navegação do perfil. Também pode abrir [Chaves de API](https://app.dosya.dev/profile/api) diretamente.
2. **Abra o formulário.** Selecione **Criar chave de API** acima da lista de chaves.
3. **Nomeie a finalidade.** Em **Para que serve?**, informe um nome reconhecível, como ferramenta e finalidade. O nome identifica a chave, mas não é a credencial. O limite é **64 caracteres**.
4. **Escolha a permissão.** Em **O que ela pode fazer?**, selecione **Somente leitura**, **Somente envio**, **Backup** ou **Acesso total**. **Somente leitura** permite listar e baixar. **Somente envio** permite transações de envio e criação de pastas. Não lista, baixa nem exclui arquivos existentes e recusa um envio que substituiria um arquivo ativo. **Backup** lê, envia e adiciona novas versões de arquivos existentes, mas não exclui, renomeia, move nem compartilha. **Acesso total** é a opção mais permissiva. O formulário começa com **Acesso total**, então escolha explicitamente.
5. **Confira as restrições.** Abra **Restrições e validade**. Use as opções abaixo para limitar protocolos, espaço de trabalho, endereços, horários e uso. Um formulário novo sem restrições também começa com **Conta inteira**, **Todos os protocolos** e **Nunca expira**.
6. **Leia o resumo.** Compare a descrição ao fim do formulário com a finalidade da ferramenta. Confirme o alcance, a permissão e a validade.
7. **Gere a credencial.** Selecione **Gerar chave**. Se funcionar, um diálogo com o nome da chave e **is ready** mostra a chave completa.
8. **Salve antes de fechar.** Use **Copiar** ao lado da chave, guarde a chave de forma privada e informe-a nas configurações de credenciais da ferramenta. Só selecione **Fechar** após salvar. Fechar o diálogo encerra a oportunidade de ver a chave completa.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-permission-2026-12-11.webp">
    <img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Formulário Criar chave de API com nome de exemplo. O destaque 1 identifica a permissão Somente leitura selecionada." width="580" height="737" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Escolha Somente leitura se a ferramenta só precisar listar e baixar arquivos. Confira o resumo antes de adicionar restrições. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Escolha restrições adequadas à ferramenta

O formulário expandido agrupa opções por pergunta:

- **Até onde ela alcança?** Em **Protocolos**, escolha **Todos os protocolos** ou **Somente os que eu escolher**. Na segunda opção, marque pelo menos um: **API REST**, **WebDAV**, **SFTP** ou **Gateway S3**. Se não marcar nenhum protocolo, o formulário omite a restrição e a chave continua permitida em todos. Selecione o protocolo realmente necessário antes de gerar. Escolha um **Espaço de trabalho** para trocar **Conta inteira** por um espaço específico. Após selecionar, **Escolher pasta…** pode restringir o alcance a uma pasta e seus descendentes. O seletor confirma com **Selecionar pasta**.
- **De onde ela pode ser usada?** Adicione endereços ou faixas CIDR separados por vírgulas em **Faixas de IP permitidas**, ou ative **Somente em um período semanal** e escolha o fuso horário, os dias e os horários **De** e **Até**.
- **Quanto ela pode usar?** Se quiser, informe **Requisições por minuto**, **Download por dia (GB)**, **Tamanho máximo de arquivo (MB)** ou **Transferências simultâneas**. Campos vazios não adicionam limite de uso específico da chave, mas não ignoram seu plano nem outros limites do serviço.
- **Quando ela deve parar de funcionar?** Escolha **Nunca expira**, **Expira em 30 dias** ou **Expira em 90 dias**.

Duas restrições de protocolo importam antes de salvar: chaves restritas a uma pasta só funcionam por WebDAV ou gateway S3, e adicionar uma lista de IPs permitidos impede SFTP nessa chave. Leia as explicações do formulário ao combinar opções.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restrições com Somente os que eu escolher selecionado. O destaque 1 indica API REST marcado e o 2 indica Expira em 30 dias." width="582" height="867" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Este exemplo permite só API REST. <strong>2.</strong> A validade é de 30 dias. Confira antes de selecionar Gerar chave. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A chave nova aparece na lista **Chaves API**. A linha mostra **Permissão**, **Protocolos**, **Alcance** e **Último uso**, com validade quando aplicável. A lista mostra um identificador parcial, não a credencial completa.

Configure a ferramenta para usar o protocolo escolhido e teste a operação desejada. Uma chave com permissão, alcance ou condições de acesso incorretos pode ser criada com sucesso e ainda ser recusada nessa operação.

<figure class="help-screenshot">
  <a href="/screenshots/api-key-listed-2026-10-10.webp">
    <img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista após gerar a chave. O destaque 1 identifica a linha de exemplo com identificador parcial, permissão Somente leitura, protocolo API REST e validade." width="1160" height="750" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> A chave salva aparece com permissão, protocolo e validade. O segredo completo não aparece aqui. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Confira, substitua ou revogue uma chave

Use **Buscar nome ou prefixo** e o filtro de permissão para encontrar a chave. Expanda a linha pelo controle no fim da linha para ver **Configuração**, **Proteções** e **Ações**.

Não é possível editar chaves após criá-las. **Duplicar configurações** abre um formulário de chave nova com várias configurações preenchidas. Confira com cuidado: a validade vem definida como **Nunca expira** e os limites de uso ficam vazios. Defina a validade e os limites de novo antes de gerar. Gere e salve a substituta, atualize a ferramenta e revogue a antiga quando apropriado.

Para revogar, expanda a linha, selecione **Revogar**, confira a confirmação e selecione **Revogar** de novo. É irreversível. Ferramentas que ainda usam a chave serão recusadas. Marcar as caixas de várias linhas também disponibiliza **Revogar** para as chaves selecionadas.

## Credenciais S3

Um token de API e um par de credenciais S3 são configurações diferentes. Se a chave permitir **Gateway S3**, expanda a linha e selecione **Ativar** ao lado de **Credenciais S3**. O diálogo fornece **ID da chave de acesso**, **Chave de acesso secreta**, **Endpoint** e **Região** para um cliente compatível com S3.

Salve o segredo antes de selecionar **Fechar**. **Ativa · mostrar** reabre os outros dados S3 depois, mas não recupera o segredo. Uma chave vencida não pode ativar acesso S3, e uma chave que exclui S3 mostra **Não permitido**.


## Limites da conta e mensagens exatas de falha

O plano gratuito permite **3 chaves de API por usuário** em toda a conta. Outros planos têm limite de **20 no total**. Chaves vencidas contam até serem revogadas. Restringir a um espaço muda o alcance, não a contagem. É possível gerar chaves no plano gratuito, e indicar um espaço de trabalho exige ser membro dele.

| Resposta de criação | Recuperação |
| --- | --- |
| `Name is required` | Preencha **Para que serve?** com um nome não vazio. |
| `Name must be 64 characters or less` | Encurte o nome. Mudar o nome não altera a segurança do token. |
| `Maximum of 20 API keys reached` | Revogue uma credencial sem uso antes de gerar outra. |
| `The free plan allows 3 API keys. Delete one or upgrade for more.` | Confira a lista inteira, incluindo chaves vencidas. |
| `Not a member of that workspace` | Escolha um espaço de trabalho de que participa. Criar uma chave não adiciona participação. |
| `Folder not found in that workspace` | Reabra o seletor no espaço escolhido e selecione uma pasta ativa. |
| `Invalid IP/CIDR entry: "…"` | Corrija o endereço ou a sub-rede indicados, sem excluir a restrição de acesso pretendida. |

O limite de 20 chaves é verificado antes do limite gratuito. Uma chave criada pode ser recusada no uso: protocolo, endereço/horário, pasta de acesso restrito, escopo de operações e espaço de trabalho fixado são verificados antes de contabilizar requisições. A função continua sendo um limite adicional, mesmo com **Acesso total**.

## Unidades e validade que afetam a integração

**Download por dia (GB)** e **Tamanho máximo de arquivo (MB)** usam unidades de base 1024: 1 GB equivale a **1.073.741.824 bytes** e 1 MB a **1.048.576 bytes**. Requisições e transferências simultâneas são contagens. Os limites de uso salvos exigem inteiros positivos. Zero não solicita uso ilimitado. Deixe o campo opcional vazio para não aplicar limite específico da chave. Restrições de plano e espaço de trabalho continuam valendo.

**Expira em 30 dias** e **Expira em 90 dias** contam da criação, não do primeiro uso. **Nunca expira** não agenda vencimento. A credencial funciona assim que é criada, então salve e configure antes de ativar uma tarefa. Trate a validade exibida como o fim do acesso. Não dependa de cache de autenticação ativo para prolongá-lo.

Em REST, vale o menor valor entre os limites explícitos da chave e os limites aplicáveis do plano para requisições, transferências simultâneas e bytes de download. WebDAV, S3 e SFTP não aplicam limites do plano a requisições ou transferências simultâneas, mas limites explícitos da credencial continuam valendo, e limites de bytes baixados importam em todo protocolo. Pedir uma URL assinada de download contabiliza o tamanho do arquivo ao autorizar a URL, mesmo sem baixar o arquivo. Contadores diários de download reiniciam à **meia-noite UTC**. O período semanal de atividade usa o fuso escolhido.

## Use e verifique o token

Para REST, envie `Authorization: Bearer` seguido do token `dos_` completo. Uma credencial **Somente leitura** pode fazer esta requisição inofensiva. Uma **Somente envio** não pode listar espaços de trabalho:

```bash
# DOSYA_API_KEY must already be supplied privately by your secret store.
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

Confira HTTP 200 e se o array `workspaces` corresponde à conta desejada. Fixar um espaço de trabalho limita o array a ele. Para uma credencial de envio, verifique com um envio pequeno e o ID retornado. Consultar o status da sessão é permitido, mas listar arquivos comuns não.

**401** com `Invalid or expired API key` significa token inválido, vencido ou revogado. **403** citando `api surface` significa API REST excluída. Uma mensagem com escopo, método de requisição e caminho indica que a operação precisa de outra permissão. Ampliar o acesso a espaços de trabalho não resolve. **429** fornece `Retry-After` em segundos. Um **503** temporário na autenticação pede nova tentativa após cinco segundos e não significa chave perdida.

Administrar chaves de API exige a sessão autenticada da conta: um token Bearer não pode criar, listar nem revogar outras chaves pelos endpoints do perfil. Isso protege as demais credenciais mesmo com **Acesso total**.

## Limitações e solução de problemas

A chave de API completa e o segredo S3 não podem ser recuperados depois. Se perder um deles, crie credenciais substitutas e revogue a chave antiga conforme necessário. Copiar o identificador parcial da lista não autentica a ferramenta.

Se **Gerar chave** falhar, confira o nome e a mensagem de erro. Se atingiu o limite de chaves, remova uma sem uso ou confira o plano antes de criar outra. Chaves vencidas ainda aparecem na lista. Confira ao verificar o total.

Se a ferramenta for recusada, confira **Permissão**, **Protocolos**, **Alcance**, validade, lista de IPs permitidos e horários ativos. Uma chave restrita a uma pasta não funciona por API REST nem SFTP. Um cliente SFTP não funciona com chave restrita por IP. Não conceda acesso mais amplo antes de conferir o requisito real.

Use o [suporte privado](https://app.dosya.dev/support) se o problema persistir. Informe o nome da chave, o protocolo e o erro. Omita a chave completa, os cabeçalhos de autorização, o segredo S3 e comandos gerados a partir de credenciais.

## Perguntas frequentes

### Posso ver a chave completa depois de selecionar Fechar?

Não. O token completo só aparece na criação. Se não salvou, crie uma substituta, atualize a integração e revogue a antiga sem uso.

### Duplicar configurações mantém todas as restrições?

Não. Confira o formulário da substituta: os limites de uso começam vazios e a validade vem definida como **Nunca expira**. Defina essas opções antes de gerar.

### Revogar sessões também revoga chaves de API?

As chaves de API são gerenciadas separadamente. Revogue a chave nesta página quando a integração deve parar de autenticar. Use **Perfil → Sessões** para conferir navegadores e apps conectados.

## Guias relacionados

- [Confira sessões ativas](/account/sessions)
- [Assista ao tutorial existente de chaves de API](https://dosya.dev/tutorials/create-an-api-key/)
- [Assista ao tutorial existente de WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/)
