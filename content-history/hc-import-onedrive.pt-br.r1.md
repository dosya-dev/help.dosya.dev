---
{
  "articleId": "hc-import-onedrive",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar arquivos e pastas do OneDrive",
  "summary": "Conecte uma conta Microsoft, escolha arquivos ou pastas do OneDrive e confira as cópias importadas no espaço de trabalho do dosya selecionado.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em produção em 2026-10-11 com uma conta Microsoft pessoal já conectada: navegação na raiz, uso bem-sucedido de Retry após erro temporário de listagem, tratamento do Personal Vault incompatível, envio de um arquivo, transferência de um PPTX de 29 KB para a raiz do espaço de trabalho selecionado e linha concluída em Files com origem Import. Código revisado quanto a consentimento da conexão, cancelamento e desconexão. A tela de autorização OAuth do provedor e uma conta corporativa/escolar não foram repetidas. As capturas de tela de produção substituem identificadores de conta e nomes de origem por privacidade. Visual e textos repetidos revisados conforme as instruções existentes deste guia e o assunto da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou recurso de imagem foi alterado.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "OneDrive",
    "Microsoft",
    "importação",
    "migração",
    "Office",
    "OneNote",
    "conta pessoal",
    "conta corporativa",
    "conta escolar",
    "espaço de trabalho"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Abra **Integrações → OneDrive** no app web, selecione **Conectar OneDrive** e use **Importar do OneDrive** para escolher arquivos ou pastas. As importações dessa página vão para o nível principal do espaço de trabalho selecionado. Confira as cópias concluídas em **Arquivos** antes de considerar a migração concluída.

## Antes de começar

- Entre no [app dosya](https://app.dosya.dev) e selecione o espaço de trabalho que deve receber a importação.
- Tenha acesso à conta Microsoft com os itens do OneDrive. A conexão foi projetada para contas pessoais, corporativas e escolares. As políticas de login ou apps de uma organização ainda podem afetar a conclusão.
- Sua função no espaço de trabalho precisa de permissão para enviar arquivos. O armazenamento disponível e as políticas de tipos e tamanhos de arquivo do espaço também se aplicam às importações.
- Comece com uma pasta pequena ou alguns arquivos descartáveis com nomes que ainda não existam no destino.
- Esse fluxo de trabalho cria arquivos comuns no espaço. Ele não importa para o Vault nem exige uma chave de API do dosya.

## Etapas: conectar o OneDrive

1. **Abra a página de configuração.** Selecione **Integrações** na barra lateral e **OneDrive**, ou abra a [configuração do OneDrive](https://app.dosya.dev/integrations/onedrive).
2. **Confira o espaço de trabalho.** Confirme o espaço selecionado antes de importar. A página não tem seletor de pasta de destino.
3. **Selecione Conectar OneDrive.** Avance pelas telas de entrada e conexão da Microsoft com a conta pessoal, corporativa ou escolar desejada. Revise o pedido do provedor e conclua a conexão se corresponder à sua intenção.
4. **Confira Contas conectadas ao voltar.** A página deve exibir o e-mail da conta e a indicação de quando ela foi conectada. Uma conexão bem-sucedida traz você de volta à página, mas não inicia uma importação.
5. **Conecte outra conta, se precisar.** Repita **Conectar OneDrive**. Cada conta Microsoft conectada aparece separadamente.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="Página do OneDrive no app web dosya com os controles Connect OneDrive, Connected accounts e Import from OneDrive." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use <strong>Connect OneDrive</strong> para conectar uma conta Microsoft e <strong>Import from OneDrive</strong> para escolher o que copiar. Esta captura de tela mostra a página de configuração do dosya. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: selecionar e importar

1. **Abra o seletor.** Selecione **Importar do OneDrive**, ou **Importar** ao lado de uma conta conectada para começar com ela selecionada.
2. **Escolha a conta de origem, quando houver essa opção.** Se houver mais de uma conta Microsoft conectada, o seletor mostra seus e-mails. Trocar de conta limpa a seleção atual.
3. **Navegue a partir de Início.** Selecione o nome de uma pasta para abri-la. Use os botões do caminho de navegação para voltar a uma pasta superior e **Carregar mais** quando houver outra página de itens.
4. **Marque as caixas dos arquivos ou pastas.** Marcar uma pasta seleciona toda a subárvore, inclusive a própria pasta. As seleções são mantidas ao navegar por outras pastas. Itens com **Não é possível importar** têm caixas desativadas.
5. **Revise o rodapé com o destino.** Ele mostra a quantidade selecionada e **importing into workspace root**. Isso indica a raiz do espaço de trabalho selecionado, não a última pasta do dosya que você abriu.
6. **Selecione Importar.** O seletor fecha após a tarefa iniciar, e **Importação iniciada** identifica a conta de origem. Usar **Cancelar** antes de iniciar descarta a seleção sem criar uma tarefa.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="Seletor de importação do OneDrive com um arquivo PowerPoint selecionado e o destino na raiz do espaço de trabalho." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecione os itens para copiar, confira o destino na raiz do espaço de trabalho e selecione <strong>Import</strong>. A linha desativada demonstra um item incompatível do OneDrive. Os nomes de origem foram substituídos nesta captura de tela de produção. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: confirmar o resultado

1. **Confira o progresso.** A página de configuração mostra as importações ativas do OneDrive. **Arquivos** mostra as importações da nuvem ativas de todos os provedores. As contagens da preparação podem aumentar enquanto a árvore de pastas é preparada. O progresso da transferência pode mostrar quantidade de arquivos, bytes e, após amostras suficientes, velocidade e tempo restante estimado.
2. **Volte quando precisar.** Uma importação iniciada roda em segundo plano e pode continuar após fechar a aba. Reabra a página do OneDrive ou **Arquivos** para conferir o estado atual.
3. **Confira a mensagem de conclusão.** **Importação concluída** pode incluir contagens de falhas ou itens ignorados. Revise-as antes de presumir o sucesso de todos os itens selecionados.
4. **Abra Arquivos no espaço de trabalho de destino.** Confira o nível principal, as pastas selecionadas e sua estrutura interna. Abra algumas cópias importadas para conferir o resultado, incluindo um arquivo do Office, caso tenha selecionado um.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="Página Files do dosya com importação de teste de PowerPoint do OneDrive concluída, tamanho e origem Import." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>A cópia de teste concluída do PowerPoint aparece em <strong>Files</strong> com seu tamanho e origem <strong>Import</strong>. O nome de origem foi substituído nesta captura de tela de produção. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Os arquivos selecionados aparecem no nível principal do espaço de trabalho. As pastas selecionadas aparecem ali com sua estrutura interna. Os originais ficam no OneDrive. As cópias importadas não acompanham automaticamente as alterações futuras no OneDrive.

Arquivos comuns do Word, Excel e PowerPoint mantêm seus formatos. A importação não recria as configurações de compartilhamento da Microsoft, o histórico de versões ou o fluxo de trabalho de colaboração da Microsoft em torno dos arquivos. Guarde os originais até conferir o resultado.

## Limitações

O seletor atual navega no OneDrive da própria conta conectada. Não oferece seletor de site do SharePoint, biblioteca do Teams ou unidade compartilhada. Não presuma que todo item exibido em outras partes do Microsoft 365 aparecerá aqui.

Blocos de notas do OneNote e outros itens em formato de pacote não são compatíveis. Itens sem um tipo reconhecido de arquivo baixável ou pasta também recebem **Não é possível importar**. Um item incompatível dentro de uma pasta selecionada pode ser ignorado mesmo que a própria pasta pudesse ser selecionada. Para conteúdo que o seletor não importa, exporte ou baixe um arquivo adequado pela Microsoft, quando disponível, e depois [envie esse arquivo ao dosya](/uploading/files-and-folders).

Na importação de pastas, uma pasta de destino existente, fora da Lixeira e com o mesmo nome, é reutilizada. Assim, duas pastas de origem com o mesmo nome e destino podem se juntar nessa única pasta. Um arquivo com nome já existente no destino pode falhar. O importador não oferece a opção de substituir ou renomear automaticamente. Confira as cópias existentes antes de reenviar a mesma seleção.

Você pode selecionar até **500 arquivos ou pastas** por envio. Uma pasta pode conter mais itens. O limite conta os itens iniciais selecionados, não cada arquivo interno. Armazenamento, políticas de arquivos do espaço de trabalho, restrições da Microsoft e limitação temporária de requisições ainda podem impedir transferências individuais.

## Cancelar, tentar de novo ou desconectar

Use **Cancelar** no cartão de progresso de uma importação ativa para interromper a tarefa. Os arquivos concluídos e as pastas criadas ficam no dosya. Cancelar não desfaz essas cópias.

A limitação temporária de requisições gera espera e novas tentativas automáticas. O seletor mostra um aviso de nova tentativa quando a listagem é limitada e **Repetir** no erro comum de listagem. As transferências repetem falhas temporárias comuns automaticamente, até três tentativas. Tarefas com falha ou canceladas não têm botão manual **Resume** ou **Retry** nesta interface. Corrija a causa, confira os arquivos concluídos e inicie uma nova seleção com os itens que faltam.

Use **Desconectar** ao lado da conta nesta página ou em **Perfil → Integrações** para remover a conexão salva. Cancele antes uma importação ativa. Desconectar remove a conexão e o histórico de importações, mas mantém os arquivos concluídos. As permissões do app na Microsoft são gerenciadas separadamente. Não trate esse botão como confirmação de que a autorização da Microsoft foi revogada.

## Solução de problemas

**O seletor informa Nenhuma conta conectada ainda.** Selecione **Conectar uma conta**, conclua a conexão Microsoft e confira **Contas conectadas** antes de tentar de novo.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Janela Import from OneDrive com No account connected yet e o botão Connect an account." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>No account connected yet</strong> indica que o seletor precisa de uma conexão com o OneDrive para oferecer itens. Use <strong>Connect an account</strong>. Esta captura de tela não mostra a tela de entrada da Microsoft nem uma transferência concluída. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

**A entrada ou conexão Microsoft é recusada.** Confira se selecionou a conta desejada. Uma organização corporativa/escolar pode ter sua própria política de apps. Pergunte ao administrador sobre o erro exibido pela Microsoft. Se a tentativa de entrada expirou, use **Conectar OneDrive** de novo. Envie erros persistentes de configuração ao [suporte privado](https://app.dosya.dev/support), com o horário e a mensagem exibida.

**A conta precisa ser reconectada.** Use **Reconectar** quando o seletor oferecer essa opção. Uma tarefa que já falhou por conexão expirada não é retomada automaticamente após reconectar. Confira os arquivos concluídos antes de iniciar outra seleção.

**A importação está indisponível ou não inicia.** Selecione ao menos um item compatível e um espaço de trabalho. Confira a permissão de envio e se a conta ainda está conectada. Se o início falhar, o seletor fica aberto e exibe um erro, preservando a seleção atual.

**Um bloco de notas do OneNote ou uma biblioteca compartilhada está ausente.** Confira os limites acima. Selecionar repetidamente a pasta superior não torna um item incompatível importável. Para um arquivo comum ausente, confirme a conta, a pasta de origem e as restrições de download da Microsoft.

**O resultado está incompleto.** Confira as contagens de falhas e itens ignorados, o armazenamento e as políticas do espaço de trabalho. Nomes já existentes e itens indisponíveis na origem podem impedir uma transferência. Confira os arquivos já presentes antes de iniciar outra tarefa.

## Perguntas frequentes

### Posso usar uma conta Microsoft pessoal?

A conexão foi projetada para contas pessoais, corporativas e escolares. Conclua a conexão com a conta que contém os arquivos do OneDrive e confira seu e-mail em **Contas conectadas**.

### Arquivos do Office precisam de conversão?

Arquivos comuns do Word, Excel e PowerPoint são importados nos formatos existentes. Blocos de notas do OneNote são itens em formato de pacote de um tipo separado e incompatível.

### Posso fechar a aba ou retomar uma tarefa cancelada?

Uma importação iniciada pode continuar após fechar a aba. Cancelar interrompe essa tarefa, e não há controle **Resume**. Confira as cópias concluídas e, quando adequado, inicie uma nova seleção com os itens que faltam.

### Posso escolher uma pasta de destino ou preservar o compartilhamento Microsoft?

Esta página importa para a raiz do espaço de trabalho selecionado e não oferece seletor de pasta de destino. Ela cria cópias dos arquivos sem recriar as configurações de compartilhamento da Microsoft. Organize ou compartilhe as cópias concluídas no dosya separadamente.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders), para arquivos baixados ou exportados separadamente.
- [Gerenciar chaves de API](/developers/api-key), para integrações separadas com protocolos ou ferramentas. O importador integrado do OneDrive não exige uma chave.
