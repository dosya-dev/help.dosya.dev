---
{
  "articleId": "hc-import-google-drive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar arquivos e pastas do Google Drive",
  "summary": "Importe cópias do Google Drive para o espaço de trabalho selecionado, entenda as conversões e os limites exatos de transferência e recupere tarefas incompletas sem reenviar arquivos já importados.",
  "category": "integrations",
  "articleSlug": "google-drive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em produção em 2026-10-11 com uma conta Google já conectada: seleção de conta, navegação na raiz, rótulos de itens incompatíveis, envio de um arquivo, transferência de um ODT de 1,3 MB para a raiz do espaço de trabalho selecionado e linha concluída em Arquivos com origem Import. Código revisado quanto a consentimento da conexão, conversões de documentos nativos do Google, cancelamento, desconexão, atalhos e limites. A tela de autorização OAuth do provedor e a exportação de documentos nativos do Google não foram repetidas. As capturas de produção substituem identificadores de conta e nomes de origem por privacidade. Visual e textos repetidos revisados conforme as instruções existentes deste guia e o assunto da captura. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou recurso de imagem foi alterado. Revisão complementar do código em 2026-10-14: src/pages/integration/google-drive.astro, apps/web/src/pages/integrations/google.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/api/src/lib/cloud-import/adapters/google.ts, apps/api/src/lib/cloud-import/adapters/google.unit.test.ts, apps/api/src/lib/cloud-import/constants.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/durable-object.ts, apps/api/src/lib/cloud-import/tick.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/oauth-state.ts. Preservadas as quatro capturas de produção e o escopo restrito da verificação original. Novos detalhes revisados no código, sem nova alteração em produção. Referências oficiais: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export, https://support.google.com/drive/answer/9700156?hl=en, https://developers.google.com/identity/protocols/oauth2/scopes#drive. Conferência restrita do código em 2026-10-23: apps/api/src/lib/cloud-import/transfer.ts verifica o nome final do arquivo na política de extensões, tamanhos declarados/pelo provedor nos limites por arquivo, bytes efetivos recebidos por fluxo na nova verificação de tamanho do fluxo e bytes medidos na cota de armazenamento. Corrigida apenas essa distinção. Nenhuma requisição em produção foi feita.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Google Drive",
    "importação",
    "migração",
    "Google Docs",
    "Google Sheets",
    "PDF",
    "XLSX",
    "drive compartilhado",
    "atalho",
    "espaço de trabalho"
  ],
  "sourceRevision": 4,
  "sourceHash": "281f492df1fe9834bf138027ca8f40382bffaf6dabd64176a3f41c7368392f8b"
}
---
No app web, abra **Integrações → Google Drive**, selecione **Conectar Google Drive** e use **Importar do Google Drive** para escolher arquivos ou pastas. As importações dessa página vão para o nível principal do espaço de trabalho selecionado. Confira as cópias concluídas em **Arquivos** antes de considerar a migração concluída.

## Antes de começar

- Entre no [app dosya](https://app.dosya.dev) e selecione o espaço de trabalho que deve receber a importação.
- Tenha acesso à conta Google com os itens que quer copiar. Conectar o Drive é uma etapa separada de entrar no dosya com o Google.
- Sua função no espaço de trabalho precisa de permissão para enviar arquivos. O armazenamento disponível e as políticas de tipos e tamanhos de arquivo do espaço também se aplicam às importações.
- Comece com uma pasta pequena ou alguns arquivos descartáveis com nomes que ainda não existam no destino.
- Esse fluxo cria arquivos comuns no espaço de trabalho. Ele não importa para o Vault nem exige criar uma chave de API do dosya.

## Etapas: conectar o Google Drive

1. **Abra a página de configuração.** Selecione **Integrações** na barra lateral e **Google Drive**, ou abra a [configuração do Google Drive](https://app.dosya.dev/integrations/google).
2. **Confira o espaço de trabalho.** Confirme o espaço selecionado antes de importar. A página não tem seletor de pasta de destino.
3. **Selecione Conectar Google Drive.** A permissão solicitada para o Drive é somente de leitura, com identidade de e-mail/perfil e acesso off-line para renovar o token nas importações em segundo plano. Avance pelas telas de entrada e conexão do Google com a conta desejada. Revise o pedido do provedor e conclua a conexão se corresponder à sua intenção.
4. **Confira Contas conectadas ao voltar.** A página deve exibir o e-mail da conta e a indicação de quando ela foi conectada. Uma conexão bem-sucedida traz você de volta à página, mas não inicia uma importação.
5. **Conecte outra conta, se precisar.** Repita **Conectar Google Drive** com outra conta. Cada uma aparece separadamente. As conexões pertencem à sua conta no dosya. Trocar de espaço não cria outra conexão Google. Escolha o espaço de destino separadamente a cada importação.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-setup-2026-10-11.webp">
    <img src="/screenshots/import-google-setup-2026-10-11.webp" alt="Página do Google Drive no app web dosya com os controles Connect Google Drive, Connected accounts e Import from Google Drive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use <strong>Connect Google Drive</strong> para conectar uma conta e <strong>Import from Google Drive</strong> para escolher o que copiar. Esta captura de tela mostra a página de configuração do dosya. <a href="/screenshots/import-google-setup-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: selecionar e importar

1. **Abra o seletor.** Selecione **Importar do Google Drive**, ou **Importar** ao lado de uma conta conectada para começar com ela selecionada.
2. **Escolha a conta de origem, quando houver essa opção.** Se houver mais de uma conta Google conectada, o seletor mostra seus e-mails. Trocar de conta limpa a seleção atual.
3. **Navegue a partir de Início.** Selecione o nome de uma pasta para abri-la. Use os botões do caminho para voltar a uma pasta superior e **Carregar mais** quando houver outra página de itens. Cada requisição lista até 100 itens. Uma página vazia ou curta não encerra o diretório se ainda houver outra página.
4. **Marque as caixas para selecionar itens.** Marcar uma pasta seleciona toda a subárvore, inclusive a própria pasta. As seleções são mantidas ao navegar por outras pastas. Itens com **Não é possível importar** têm caixas desativadas.
5. **Revise as conversões de documentos Google.** Os documentos compatíveis mostram a extensão após **will import as**. Confira a tabela de formatos abaixo antes de selecioná-los.
6. **Confira o rodapé.** Ele mostra a quantidade selecionada e **importing into workspace root**. Isso indica a raiz do espaço de trabalho selecionado, não a última pasta do dosya que você abriu.
7. **Selecione Importar.** O seletor fecha após a tarefa iniciar, e **Importação iniciada** identifica a conta de origem. Fechá-lo com **Cancelar** antes dessa etapa descarta a seleção sem iniciar uma tarefa.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Seletor de importação do Google Drive com um item selecionado e o destino na raiz do espaço de trabalho indicado no rodapé." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Marque as caixas dos arquivos ou pastas e confirme o destino no rodapé antes de selecionar <strong>Import</strong>. Esta captura de tela de produção substitui o identificador da conta e os nomes de origem por privacidade. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: confirmar o resultado

1. **Confira o progresso.** A página de configuração mostra as importações ativas desse provedor. **Arquivos** mostra as importações da nuvem ativas de todos os provedores. As contagens da preparação podem aumentar enquanto a árvore de pastas é preparada. O progresso da transferência pode mostrar quantidade de arquivos, bytes e, após amostras suficientes, velocidade e tempo restante estimado.
2. **Volte quando precisar.** Uma importação iniciada roda em segundo plano e pode continuar após fechar a aba. Reabra a página do provedor ou **Arquivos** para conferir o estado atual.
3. **Confira a mensagem de conclusão.** **Importação concluída** pode incluir contagens de falhas ou itens ignorados. Quando essas contagens aparecem, a mensagem não comprova o sucesso de todos os itens selecionados.
4. **Abra Arquivos no espaço de trabalho de destino.** Confira o nível principal, a estrutura de pastas, os nomes e os formatos dos documentos convertidos. Abra algumas cópias importadas e confira se correspondem ao resultado desejado.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-import-result-2026-10-11.webp">
    <img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Página Files do dosya com importação de teste concluída do Google Drive, tamanho e origem Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>A cópia de teste concluída aparece em <strong>Files</strong>, na raiz do espaço de trabalho. O nome de origem foi substituído nesta captura de tela de produção. O tamanho e a origem <strong>Import</strong> foram mantidos. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Os arquivos selecionados aparecem no nível principal do espaço de trabalho. As pastas selecionadas aparecem ali com sua estrutura interna. Os originais ficam no Google Drive. As cópias importadas não acompanham automaticamente as alterações futuras no Drive.

A importação cria arquivos novos. Ela não recria as configurações de compartilhamento do Google, o histórico de revisões ou o fluxo de trabalho de colaboração do Google em torno dos documentos. Guarde os originais até conferir o resultado.

## Documentos Google, atalhos e limites

O importador atual escolhe estes formatos de exportação automaticamente:

<div class="help-table" role="region" aria-label="Formatos de importação de documentos Google. Role na horizontal em telas estreitas." tabindex="0">
<table>
<thead><tr><th scope="col">Item do Google</th><th scope="col">Formato importado</th></tr></thead>
<tbody>
<tr><th scope="row">Google Docs</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Sheets</th><td>Pasta de trabalho do Excel (.xlsx)</td></tr>
<tr><th scope="row">Google Slides</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Drawings</th><td>PDF (.pdf)</td></tr>
</tbody>
</table>
</div>

A janela de importação não tem seletor de formato de exportação. Outros tipos nativos do Google, como Google Forms, não são compatíveis. Arquivos comuns enviados ao Drive mantêm seu formato.

A conexão do Drive solicita acesso somente de leitura. A importação não pode excluir nem editar seus originais no Google. O Google limita o resultado do endpoint de exportação de documentos a **10 MB**. Esse limite vale para exportar documentos, não para todos os arquivos comuns do Drive. Se a exportação falhar, tente baixar um formato adequado pelo Google e depois [enviá-lo ao dosya](/uploading/files-and-folders). Consulte a [documentação do endpoint de exportação do Google](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export).

O seletor começa na raiz do seu Drive. Não há seletor separado de **Shared with me** ou **Shared drives**. O importador aceita o destino de um atalho acessível, inclusive uma pasta, mas o destino original precisa continuar disponível para a conta Google conectada. Um atalho em **My Drive** pode tornar um item compartilhado acessível, sem alterar as permissões do original no Google. Siga as [orientações do Google sobre atalhos](https://support.google.com/drive/answer/9700156?hl=en) e confirme que o item aparece no seletor antes de contar com ele. Um atalho quebrado pode ficar indisponível ou falhar na importação.

Na importação de pastas, uma pasta de destino existente, fora da Lixeira e com o mesmo nome, é reutilizada. Assim, duas pastas de origem com o mesmo nome e destino podem se juntar nessa única pasta. Um arquivo com nome já existente no destino pode falhar. O importador não oferece a opção de substituir ou renomear automaticamente. Use um destino sem conflitos e confira o resultado antes de reenviar a mesma seleção.

Você pode selecionar até **500 arquivos ou pastas** por envio. Uma pasta pode conter mais itens. O limite conta os itens iniciais selecionados, não cada arquivo interno. Armazenamento, políticas de arquivos, restrições do Google e limitação temporária do serviço ainda podem impedir transferências individuais. O importador confere o nome final exportado na política de extensões do espaço de trabalho. Confere os limites por arquivo usando os tamanhos declarados ou informados pelo provedor e verifica novamente os bytes reais do conteúdo recebido por fluxo. Os bytes transferidos são comparados com o armazenamento disponível. Arquivos comuns com tamanho conhecido usam transferência por intervalos a partir de 10 MiB. Exportações por fluxo ou conteúdo sem tamanho informado têm limite de segurança de 32 MiB no importador, além do limite de exportação do Google. São limites do modo de transferência, não um teto de 32 MiB para todo arquivo do Drive.

## Cancelar, tentar de novo ou desconectar

Use **Cancelar** no cartão de progresso de uma importação ativa para parar a tarefa. Os arquivos concluídos e as pastas criadas ficam no dosya. Cancelar não desfaz as cópias importadas. Confira **Arquivos** antes de iniciar outra tarefa.

A limitação temporária de requisições gera espera e novas tentativas automáticas. Uma resposta 429 do Google respeita o intervalo indicado em Retry-After ou 30 segundos, se ausente. Respostas 403 reconhecidas como cota do Google também aguardam 30 segundos. Essas esperas não consomem as três tentativas comuns em caso de falha de um item. O seletor mostra um aviso de nova tentativa quando a listagem é limitada e **Repetir** no erro comum de listagem. As transferências repetem falhas temporárias comuns automaticamente, até três tentativas. Recusas de tipo/tamanho e erros de bloqueio de backup fazem o item falhar imediatamente. A perda de participação no espaço de trabalho interrompe a tarefa. Não há prazo garantido para progresso ou conclusão. Descoberta de pastas, esperas do provedor, bytes e verificações no destino determinam a duração. Tarefas com falha ou canceladas não têm botão manual **Resume** ou **Retry** nesta interface. Corrija a causa, confira os arquivos concluídos e inicie uma nova seleção com os itens que faltam.

Para remover a conexão, use **Desconectar** ao lado da conta nesta página ou em **Perfil → Integrações**. Cancele antes uma importação ativa. Desconectar remove a conexão salva e o histórico de importações, mas mantém os arquivos concluídos. Para excluir as cópias depois, use os controles comuns de arquivos/Lixeira do dosya. Isso não remove os originais do Drive. A exclusão definitiva de uma cópia do dosya é irreversível. As permissões do app no Google são gerenciadas separadamente. Não trate esse botão como confirmação de que a autorização do Google foi revogada.

## Solução de problemas

**O seletor informa Nenhuma conta conectada ainda.** Selecione **Conectar uma conta**, conclua a conexão Google e confira **Contas conectadas** antes de tentar de novo. Apenas entrar no dosya com o Google não conclui essa conexão.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-connect-2026-10-11.webp">
    <img src="/screenshots/import-google-connect-2026-10-11.webp" alt="Janela Import from Google Drive com No account connected yet e o botão Connect an account." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>No account connected yet</strong> indica que o seletor precisa de uma conexão com o Drive para oferecer itens. Use <strong>Connect an account</strong>. Esta captura de tela não mostra a tela de entrada do Google nem uma transferência concluída. <a href="/screenshots/import-google-connect-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

**A conexão retorna um erro.** Se a tentativa de entrada expirou, use **Conectar Google Drive** de novo. Se você recusou a conexão, tente novamente só quando quiser concluí-la. Se um erro do provedor ou de salvamento se repetir, anote a mensagem exibida e o horário para o [suporte privado](https://app.dosya.dev/support).

**A conta precisa ser reconectada.** Uma mensagem como **Google Drive access was revoked or is insufficient for download. Please reconnect.** indica um problema na autenticação do provedor. Use **Reconectar** quando o seletor oferecer essa opção. Uma importação que já falhou por conexão expirada não é retomada automaticamente após reconectar. Confira os arquivos concluídos antes de iniciar outra seleção.

**A importação está indisponível ou não inicia.** **Select at least one file or folder**, **Select at most 500 items at once**, **No upload permission** e **Not a member of this workspace** indicam recusas por seleção ou acesso. Selecione ao menos um item compatível e um espaço de trabalho. Confira a permissão de envio, se a conta ainda está conectada e as mensagens de erro. Se o início falhar, o seletor fica aberto para você corrigir o problema sem perder a seleção atual.

**Um item está ausente ou foi ignorado.** Confirme a conta e a pasta de origem e o destino de qualquer atalho Google. Confira a tabela de tipos compatíveis e as restrições de download/exportação do Google. Itens dentro de uma pasta selecionada podem ser ignorados mesmo que a pasta superior pudesse ser selecionada.

**O resultado está incompleto.** Confira as contagens de falhas e itens ignorados, o armazenamento e as políticas do espaço de trabalho. Nomes já existentes e falhas ao exportar do Google são possíveis causas. Não reenvie uma pasta grande inteira sem conferir as cópias que já estão no destino.

## Perguntas frequentes

### Posso importar direto para uma pasta escolhida no dosya?

A página atual de configuração do Google importa para a raiz do espaço de trabalho selecionado. Ela não tem seletor de pasta de destino. Organize as cópias concluídas em **Arquivos** depois, conforme as permissões da sua função.

### Posso fechar a aba durante uma importação?

Sim, após **Importação iniciada**. A tarefa continua em segundo plano, independentemente da aba. Volte à página de configuração ou a **Arquivos** para conferir a conclusão e eventuais falhas.

### Os documentos Google Docs continuam editáveis como Google Docs?

O importador atual cria PDFs para Docs, Slides e Drawings e pastas de trabalho XLSX para Sheets. Ele não cria uma sessão de edição nativa do Google no dosya nem oferece outros formatos de exportação nesse seletor.

### Cancelar ou desconectar remove as cópias concluídas?

Não. Os arquivos concluídos ficam no destino. **Cancelar** interrompe uma tarefa ativa. **Desconectar** remove a conexão salva da conta e o histórico de importações. Confira o destino separadamente para organizar ou remover as cópias.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders), para arquivos baixados ou exportados separadamente.
- [Gerenciar chaves de API](/developers/api-key), para integrações separadas com protocolos ou ferramentas. O importador integrado do Drive não exige uma chave.
