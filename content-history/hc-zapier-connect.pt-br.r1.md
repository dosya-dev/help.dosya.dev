---
{
  "articleId": "hc-zapier-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte o Zapier e crie sua primeira automação de arquivos",
  "summary": "Crie uma chave de API compatível, adicione o dosya ao Zapier e crie uma automação New File que gera um link de compartilhamento para o arquivo de amostra enviado.",
  "category": "integrations",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Página atual de configuração do dosya no Zapier, requisitos de autenticação, gatilho New File e código-fonte de Create Share Link revisados em 2026-10-10. Capturas reais da configuração local e do formulário de chave usam conta descartável. Conexão real do SDK, busca de amostra New File e Create Share Link verificados com API local isolada. Eventos de novas versões foram excluídos. Instruções do editor conferidas na ajuda oficial atual. Editor real do Zapier, entrega de retorno do provedor e execução de Zap publicado não foram verificados. Este guia de configuração exige conferências explícitas pelo usuário. Visual e texto repetido revisados com as instruções existentes do guia e o tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Comportamento do produto e imagens não foram alterados.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-create-link",
    "hc-revoke-link"
  ],
  "keywords": [
    "integração com o Zapier",
    "automação Zap",
    "automação",
    "chave de API",
    "Acesso total",
    "gatilho New File",
    "ação Create Share Link",
    "gatilho",
    "espaço de trabalho",
    "convite"
  ],
  "sourceRevision": 2,
  "sourceHash": "a44222f24ceb4310283d9d58bf7fe4cb13f377aa0f7c5b1950a92d80369803df"
}
---
Crie uma chave de API **Acesso total** que permita **API REST**. Adicione o dosya pelo convite em **Integrações → Zapier** e conecte a chave no Zapier. Na primeira automação, use **New File** como gatilho e **Create Share Link** como ação. Teste com um arquivo descartável antes de publicar o Zap.

## Antes de começar

- Tenha contas do dosya e do Zapier e um espaço de trabalho comum que possa automatizar.
- Escolha um arquivo descartável com um novo nome. O exemplo cria um link público para ele. Use conteúdo que queira compartilhar e confira a validade.
- Confira o plano e as políticas da conta do Zapier para o fluxo escolhido. Outras etapas, apps e controles da organização podem ter requisitos próprios.
- Prepare armazenamento privado para uma chave de API dedicada ao Zapier. Não mostre o valor completo em capturas ou mensagens ao suporte.

## Etapas: crie uma chave de API compatível

1. **Abra Perfil → Chaves de API.** Selecione **Criar chave de API** e dê um nome que indique o uso, como automação de arquivos Zapier.
2. **Escolha Acesso total.** A integração precisa dessa permissão para criar a inscrição em eventos do gatilho. Chaves de somente leitura ou somente envio são recusadas para essa conexão.
3. **Confira Restrições e validade.** Em Protocolos, permita **API REST**. Você pode escolher **Somente os que eu escolher** e selecionar API REST para uma chave dedicada à integração.
4. **Limite o espaço de trabalho se adequado.** Escolha o espaço de trabalho da automação. Deixe a restrição a pasta desativada. Chaves restritas a pasta funcionam com WebDAV ou S3, sem acesso à API REST usada aqui.
5. **Defina validade e condições de acesso de propósito.** Uma chave vencida ou restrita a endereços ou horários errados interrompe a automação. Planeje substituí-la antes do vencimento.
6. **Gere e guarde a chave.** Confira o resumo, selecione **Gerar chave**, copie a chave completa uma vez e guarde-a em privado antes de fechar. O identificador parcial da lista não autentica o Zapier.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-permission-2026-10-10.webp">
    <img src="/screenshots/zapier-key-permission-2026-10-10.webp" alt="Formulário New API key para automação Zapier de amostra, com Full access selecionado em What can it do." width="512" height="626" loading="lazy" decoding="async" />
  </a>
  <figcaption>Escolha <strong>Acesso total</strong> para a inscrição em eventos do Zapier. A captura mostra o formulário antes de gerar a chave e não contém segredo de API. <a href="/screenshots/zapier-key-permission-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">
    <img src="/screenshots/zapier-key-restrictions-2026-10-10.webp" alt="Restrições da chave de API Zapier com REST API selecionada e espaço de trabalho Help guide samples como alcance da chave." width="512" height="678" loading="lazy" decoding="async" />
  </a>
  <figcaption>Permita <strong>API REST</strong> e escolha o <strong>espaço de trabalho</strong> desejado. Deixe a restrição a pasta desativada nesta integração. <a href="/screenshots/zapier-key-restrictions-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: adicione o dosya e conecte o Zapier

1. **Abra a página de configuração do dosya.** No app web, selecione **Integrações → Zapier** ou abra [configuração do Zapier](https://app.dosya.dev/integrations/zapier) após entrar.
2. **Use Abrir o convite do Zapier.** Siga o convite para adicionar a integração à sua conta do Zapier. Use o link dessa página em vez de um convite antigo copiado. A configuração atual usa convite. Sua organização pode exigir aprovação de apps privados por um administrador.
3. **Crie um Zap.** No Zapier, use a ação de criar fluxo de trabalho e escolha o dosya como app do gatilho. Se não aparecer, confirme que aceitou o convite com a mesma conta do Zapier.
4. **Escolha New File.** O gatilho observa arquivos recém-adicionados a um espaço de trabalho.
5. **Conecte a conta dosya.** Quando for solicitado **dosya API key**, cole a chave completa em privado. Confirme o sucesso da conexão antes de configurar o gatilho.

<figure class="help-screenshot">
  <a href="/screenshots/zapier-setup-2026-10-10.webp">
    <img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de configuração Zapier em Integrations do dosya, com aviso de chave de API e botão Open the Zapier invite." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>O <strong>aviso da chave de API</strong> leva ao Perfil. Use o botão laranja <strong>Abrir o convite do Zapier</strong> para adicionar a integração e conecte a chave no Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: teste New File e crie um link

1. **Selecione Workspace no gatilho.** Escolha o espaço de trabalho que receberá o arquivo. Uma chave restrita a um espaço deve usar esse mesmo espaço.
2. **Envie uma amostra.** No dosya, envie o arquivo descartável para esse espaço. Use um nome novo, como zapier-first-test.txt, em vez de substituir um arquivo existente.
3. **Teste o gatilho.** Na aba **Test** do Zapier, selecione **Test trigger**, confira um registro retornado e continue com ele. Confira o nome, o File ID e a pasta. Para controles atuais, veja as [instruções de configuração do gatilho](https://help.zapier.com/hc/en-us/articles/8496288188429-Set-up-your-Zap-trigger).
4. **Adicione a ação.** Escolha o dosya e **Create Share Link**. Conecte a mesma conta e chave desejadas e selecione o mesmo espaço de trabalho.
5. **Mapeie o arquivo enviado.** Defina **Share a** como **File**. Em **File**, use **File ID** do gatilho, sem digitar um nome nem escolher uma amostra fixa. O mapeamento dinâmico faz as próximas execuções usarem cada novo arquivo.
6. **Defina os controles do link.** Preencha **Expires in days** com um prazo adequado, como 7 neste teste. **Access code** é proteção opcional do destinatário, sem ser sua senha do dosya. Confira as implicações antes de testar.
7. **Teste a ação.** O teste cria um link de compartilhamento real. Confira **Share URL**, abra como destinatário e confirme a amostra desejada. Remova links de teste não desejados na área Compartilhado do dosya.
8. **Publique quando os testes corresponderem ao esperado.** Confira o espaço de trabalho, o File ID mapeado e a validade. Após publicar, envie um segundo arquivo com um novo nome e confira a execução no histórico, inclusive a saída da ação.

Testar um gatilho fornece amostras. Testar uma ação pode criar o resultado real. O Zapier explica em [Teste etapas do Zap](https://help.zapier.com/hc/en-us/articles/18811411817741-Test-Zap-steps). Um teste no editor bem-sucedido é separado da conferência de uma execução após publicar.

## Resultado esperado

O teste da conexão aceita a chave dedicada. O teste do gatilho retorna metadados do arquivo desejado. O teste da ação retorna um link desse arquivo. Um novo envio após publicar gera uma execução bem-sucedida com o arquivo mapeado e a Share URL corretos.

Se adicionar outro app depois, mapeie os campos da etapa anterior correta. Por exemplo, uma etapa que precisa de uma URL de compartilhamento deve usar a saída de Create Share Link em vez de um nome de arquivo. Teste destinos externos com seus próprios dados de amostra e destinatários.

## Limitações

New File exclui envios que substituem um arquivo existente por uma nova versão. Publicar o Zap não transforma arquivos antigos em eventos novos. Envie um novo arquivo descartável para conferir uma execução real.

O gatilho é restrito a um espaço de trabalho, sem campo de pasta. Se precisar de uma pasta só, adicione uma condição por **Folder ID** onde seu fluxo do Zapier permitir. Confira os requisitos do plano para etapas extras.

Acesso total é exigido para inscrições em eventos. Limite o alcance com um espaço de trabalho dedicado e uma chave só REST, se viável. O Vault tem um fluxo separado. Este exemplo usa arquivos comuns e compartilhamento. As imagens mostram controles de configuração do dosya, sem capturar o editor real do Zapier. Nenhuma execução publicada no provedor foi testada neste guia.

## Resolva problemas

**Não encontro dosya no Zapier.** Reabra o convite atual em Integrações → Zapier, aceite com a conta desejada e confira a política de aprovação de apps da organização.

**A chave é recusada.** Confira o valor completo copiado, permissão Acesso total, protocolo API REST, validade e alcance ao espaço de trabalho. Não use uma chave restrita a pasta nem o identificador parcial da lista.

**O teste do gatilho não retorna amostra útil.** Envie um novo arquivo ao espaço de trabalho escolhido, aguarde a conclusão e teste de novo. Confira as permissões e escolha o registro correspondente à sua amostra.

**Reenviar não acionou o Zap.** New File exclui novas versões de um arquivo existente. Use um nome diferente para criar um novo arquivo de teste.

**Toda execução compartilha a mesma amostra.** Troque o valor fixo de File pelo File ID do gatilho. Confira a entrada da ação no histórico e teste com outro arquivo novo.

**O teste da ação funcionou, mas publicar não.** Confira se o Zap está ativo, a chave funciona e um arquivo realmente novo foi enviado após publicar. No histórico, diferencie um gatilho ausente de uma ação com falha. Envie o erro relevante ao [suporte](https://dosya.dev/contact/), sem chaves nem links privados.

## Perguntas frequentes

### Posso usar uma chave só de leitura com New File?

Não. A conexão exige Acesso total para criar a inscrição em eventos.

### Publicar processa tudo o que já está no espaço de trabalho?

Não. Testes do gatilho podem retornar amostras de arquivos existentes, mas o gatilho New File ativo começa com arquivos recém-adicionados.

### Como paro a automação?

Desative o Zap. Revogue sua chave de API dedicada quando quiser remover a credencial da integração. Revogue também links que não devam mais funcionar.

## Guias relacionados

- [Gerencie chaves de API](/developers/api-key)
- [Envie arquivos e pastas](/uploading/files-and-folders)
- [Crie um link de compartilhamento](/sharing/create-link)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
