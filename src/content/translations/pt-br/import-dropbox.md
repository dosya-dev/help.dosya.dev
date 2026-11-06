---
{
  "articleId": "hc-import-dropbox",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar arquivos e pastas do Dropbox",
  "summary": "Conecte uma conta Dropbox, escolha arquivos ou pastas e confira as cópias importadas no espaço de trabalho do dosya selecionado.",
  "category": "integrations",
  "articleSlug": "dropbox",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em produção em 2026-10-11 com uma conta Dropbox já conectada: navegação na raiz, envio de um arquivo, transferência de um SVG de 9 KB para a raiz do espaço de trabalho selecionado e linha concluída em Files com origem Import. Código revisado quanto a consentimento da conexão, tipos incompatíveis, datas da origem, cancelamento e desconexão. A tela de autorização OAuth do provedor e o comportamento dos espaços da equipe não foram repetidos. As capturas de tela de produção substituem identificadores de conta e nomes de origem por privacidade. Visual e textos repetidos revisados conforme as instruções existentes deste guia e o assunto da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou recurso de imagem foi alterado.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Dropbox",
    "importação",
    "migração",
    "Paper",
    "estrutura de pastas",
    "conta conectada",
    "espaço de trabalho",
    "desconectar"
  ],
  "sourceRevision": 2,
  "sourceHash": "5e902fe581aa1bdd3b4bfa48beb55a6da9fdea288ba551d917aa1aed8fdb5d76"
}
---
Abra **Integrações → Dropbox** no app web, selecione **Conectar Dropbox** e use **Importar do Dropbox** para escolher arquivos ou pastas. As importações dessa página vão para o nível principal do espaço de trabalho selecionado. Confira as cópias concluídas em **Arquivos** antes de considerar a migração concluída.

## Antes de começar

- Entre no [app dosya](https://app.dosya.dev) e selecione o espaço de trabalho que deve receber a importação.
- Tenha acesso à conta Dropbox com os arquivos que pretende copiar.
- Sua função no espaço de trabalho precisa de permissão para enviar arquivos. O armazenamento disponível e as políticas de tipos e tamanhos de arquivo do espaço também se aplicam às importações.
- Comece com uma pasta pequena ou alguns arquivos descartáveis com nomes que ainda não existam no destino.
- Esse fluxo de trabalho cria arquivos comuns no espaço. Ele não importa para o Vault nem exige uma chave de API do dosya.

## Etapas: conectar o Dropbox

1. **Abra a página de configuração.** Selecione **Integrações** na barra lateral e **Dropbox**, ou abra a [configuração do Dropbox](https://app.dosya.dev/integrations/dropbox).
2. **Confira o espaço de trabalho.** Confirme o espaço selecionado antes de importar. A página não tem seletor de pasta de destino.
3. **Selecione Conectar Dropbox.** Avance pelas telas de entrada e conexão do Dropbox com a conta desejada. Revise o pedido do provedor e conclua a conexão se corresponder à sua intenção.
4. **Confira Contas conectadas ao voltar.** A página deve exibir o e-mail da conta e a indicação de quando ela foi conectada. Uma conexão bem-sucedida traz você de volta à página, mas não inicia uma importação.
5. **Conecte outra conta, se precisar.** Repita **Conectar Dropbox**. Cada conta conectada aparece separadamente.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-setup-2026-10-11.webp" alt="Página do Dropbox no app web dosya com os controles Connect Dropbox, Connected accounts e Import from Dropbox." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use <strong>Connect Dropbox</strong> para conectar uma conta e <strong>Import from Dropbox</strong> para escolher o que copiar. Esta captura de tela mostra a página de configuração do dosya. <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: selecionar e importar

1. **Abra o seletor.** Selecione **Importar do Dropbox**, ou **Importar** ao lado de uma conta conectada para começar com ela selecionada.
2. **Escolha a conta de origem, quando houver essa opção.** Se houver mais de uma conta Dropbox conectada, o seletor mostra seus e-mails. Trocar de conta limpa a seleção atual.
3. **Navegue a partir de Início.** Selecione o nome de uma pasta para abri-la. Use os botões do caminho de navegação para voltar a uma pasta superior e **Carregar mais** quando houver outra página de itens.
4. **Marque as caixas dos arquivos ou pastas.** Marcar uma pasta seleciona toda a subárvore, inclusive a própria pasta. As seleções são mantidas ao navegar por outras pastas. Itens com **Não é possível importar** têm caixas desativadas.
5. **Confira o rodapé com o destino.** Ele mostra a quantidade selecionada e **importing into workspace root**. Isso indica a raiz do espaço de trabalho selecionado, não a última pasta do dosya que você abriu.
6. **Selecione Importar.** O seletor fecha após a tarefa iniciar, e **Importação iniciada** identifica a conta de origem. Usar **Cancelar** antes dessa etapa descarta a seleção sem criar uma tarefa.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-picker-selected-2026-10-11.webp" alt="Seletor de importação do Dropbox com um arquivo SVG selecionado e o destino na raiz do espaço de trabalho." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecione arquivos ou pastas, confirme o destino na raiz do espaço de trabalho e selecione <strong>Import</strong>. Os nomes de origem foram substituídos nesta captura de tela de produção. <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: confirmar o resultado

1. **Confira o progresso.** A página de configuração mostra as importações ativas do Dropbox. **Arquivos** mostra as importações da nuvem ativas de todos os provedores. As contagens da preparação podem aumentar enquanto a árvore de pastas é preparada. O progresso da transferência pode mostrar quantidade de arquivos, bytes e, após amostras suficientes, velocidade e tempo restante estimado.
2. **Volte quando precisar.** Uma importação iniciada roda em segundo plano e pode continuar após fechar a aba. Reabra a página do Dropbox ou **Arquivos** para conferir o estado atual.
3. **Confira a mensagem de conclusão.** **Importação concluída** pode incluir contagens de falhas ou itens ignorados. Revise-as antes de presumir o sucesso de todos os itens selecionados.
4. **Abra Arquivos no espaço de trabalho de destino.** Confira o nível principal, as pastas selecionadas, a estrutura interna e os nomes dos arquivos. Abra algumas cópias importadas para conferir o resultado antes de continuar com uma migração maior.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-import-result-2026-10-11.webp" alt="Página Files do dosya com importação de teste de SVG do Dropbox concluída, tamanho e origem Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>A cópia de teste concluída do SVG aparece em <strong>Files</strong> com seu tamanho e origem <strong>Import</strong>. O nome de origem foi substituído nesta captura de tela de produção. <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Os arquivos selecionados aparecem no nível principal do espaço de trabalho. As pastas selecionadas aparecem ali com sua estrutura interna. Os originais ficam no Dropbox. As cópias importadas não acompanham automaticamente as alterações futuras no Dropbox.

A importação cria arquivos novos. Ela não recria as configurações de compartilhamento do Dropbox, o histórico de versões ou o fluxo de trabalho de colaboração do Dropbox em torno dos arquivos. Guarde os originais até conferir o resultado.

## Limitações

Só arquivos baixáveis e pastas do Dropbox são compatíveis. Paper e outros itens nativos da nuvem informados como não baixáveis recebem **Não é possível importar**. Esses itens dentro de uma pasta selecionada podem ser ignorados mesmo que a pasta superior pudesse ser selecionada. Exporte ou baixe um arquivo adequado pelo Dropbox, quando disponível, e depois [envie-o ao dosya](/uploading/files-and-folders).

O seletor navega na raiz e nas pastas da conta conectada. Não oferece seletor separado de espaço da equipe ou espaço de nomes. Confirme que cada pasta de equipe necessária aparece e pode ser selecionada. Não presuma que conectar uma conta de equipe incluirá todas as áreas visíveis no Dropbox.

Na importação de pastas, uma pasta de destino existente, fora da Lixeira e com o mesmo nome, é reutilizada. Assim, duas pastas de origem com o mesmo nome e destino podem se juntar nessa única pasta. Um arquivo com nome já existente no destino pode falhar. O importador não oferece a opção de substituir ou renomear automaticamente. Confira as cópias existentes antes de reenviar a mesma seleção.

Arquivos encontrados dentro de pastas selecionadas recebem a data de modificação original informada pelo Dropbox, quando disponível. Caso contrário, recebem a data de modificação no servidor. Arquivos selecionados diretamente não recebem essas datas da origem pelo seletor. O Dropbox não fornece data de criação original nesse fluxo de trabalho nem datas para pastas. Essas datas podem mostrar o horário da importação. Não use a coincidência de datas como única forma de conferir o sucesso de uma migração.

Você pode selecionar até **500 arquivos ou pastas** por envio. Uma pasta pode conter mais itens. O limite conta os itens iniciais selecionados, não cada arquivo interno. Armazenamento, políticas de arquivos do espaço de trabalho, restrições do Dropbox e limitação temporária de requisições ainda podem impedir transferências individuais.

## Cancelar, tentar de novo ou desconectar

Use **Cancelar** no cartão de progresso de uma importação ativa para interromper a tarefa. Os arquivos concluídos e as pastas criadas ficam no dosya. Cancelar não desfaz essas cópias.

A limitação temporária de requisições gera espera e novas tentativas automáticas. O seletor mostra um aviso de nova tentativa quando a listagem é limitada e **Repetir** no erro comum de listagem. As transferências repetem falhas temporárias comuns automaticamente, até três tentativas. Tarefas com falha ou canceladas não têm botão manual **Resume** ou **Retry** nesta interface. Corrija a causa, confira os arquivos concluídos e inicie uma nova seleção com os itens que faltam.

Use **Desconectar** ao lado da conta nesta página ou em **Perfil → Integrações** para remover a conexão salva. Cancele antes uma importação ativa. Desconectar remove a conexão e o histórico de importações, mas mantém os arquivos concluídos. As permissões do app no Dropbox são gerenciadas separadamente. Não trate esse botão como confirmação de que a autorização do Dropbox foi revogada.

## Solução de problemas

**O seletor informa Nenhuma conta conectada ainda.** Selecione **Conectar uma conta**, conclua a conexão Dropbox e confira **Contas conectadas** antes de tentar de novo.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-connect-2026-10-11.webp" alt="Janela Import from Dropbox com No account connected yet e o botão Connect an account." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>No account connected yet</strong> indica que o seletor precisa de uma conexão com o Dropbox para oferecer itens. Use <strong>Connect an account</strong>. Esta captura de tela não mostra a tela de entrada do Dropbox nem uma transferência concluída. <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

**A conexão retorna um erro.** Confira se usou a conta Dropbox desejada. Se a tentativa de entrada expirou, use **Conectar Dropbox** de novo. Se você recusou a conexão, tente novamente só quando quiser concluí-la. Se um erro do provedor ou de salvamento se repetir, envie a mensagem exibida e o horário ao [suporte privado](https://app.dosya.dev/support).

**A conta precisa ser reconectada.** Use **Reconectar** quando o seletor oferecer essa opção. Uma tarefa que já falhou por conexão expirada não é retomada automaticamente após reconectar. Confira os arquivos concluídos antes de iniciar outra seleção.

**A importação está indisponível ou não inicia.** Selecione ao menos um item compatível e um espaço de trabalho. Confira a permissão de envio e se a conta ainda está conectada. Se o início falhar, o seletor fica aberto e exibe um erro, preservando a seleção atual.

**Um item do Paper ou uma pasta de equipe está ausente.** Confira os limites acima. Selecionar repetidamente a pasta superior não torna importável um item que não pode ser baixado. Confirme a conta Dropbox de origem e as pastas realmente exibidas pelo seletor.

**O resultado está incompleto.** Confira as contagens de falhas e itens ignorados, o armazenamento e as políticas do espaço de trabalho. Um item pode falhar na importação se for movido ou removido da origem durante a tarefa ou se seu nome de arquivo já existir no destino. Confira os arquivos já importados antes de iniciar outra tarefa.

## Perguntas frequentes

### Isso faz uma sincronização contínua com o Dropbox?

Não. A importação cria cópias dos itens selecionados. Alterações futuras no Dropbox não atualizam automaticamente essas cópias importadas.

### Posso importar o Dropbox Paper?

Paper e outros itens que o Dropbox informa como não baixáveis não são compatíveis. Se o Dropbox oferecer exportação para o item, exporte um arquivo adequado e envie-o separadamente.

### Posso escolher uma pasta de destino ou fechar a aba?

Esta página importa para a raiz do espaço de trabalho selecionado e não tem seletor de pasta de destino. Após **Importação iniciada**, a tarefa pode continuar com a aba fechada. Volte à página de configuração ou a **Arquivos** para conferir o resultado.

### Desconectar exclui minhas cópias?

Não. As cópias concluídas ficam no dosya. Cancele antes uma importação ativa e use **Desconectar** para remover a conexão salva da conta e o histórico de importações.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders), para arquivos baixados ou exportados separadamente.
- [Gerenciar chaves de API](/developers/api-key), para integrações separadas com protocolos ou ferramentas. O importador integrado do Dropbox não exige uma chave.
