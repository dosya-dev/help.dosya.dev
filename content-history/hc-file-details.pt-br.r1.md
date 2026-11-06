---
{
  "articleId": "hc-file-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ver detalhes do arquivo",
  "summary": "Abra os detalhes de um arquivo no dosya para conferir tamanho, tipo MIME, região, quem enviou, datas e horas, origem, compartilhamento, versões e ações permitidas.",
  "category": "files",
  "articleSlug": "file-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/file-detail-panel.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions/restore.ts, apps/api/src/pages/api/files/[id]/download.ts e apps/api/src/pages/api/files/[id]/editor-config.ts. O comportamento em produção não foi testado novamente. Verificação pontual do código em 2026-10-23: conferido que a restauração é efetivada antes da resposta em apps/api/src/pages/api/files/[id]/versions/restore.ts e verificado o tratamento de falhas no cliente em apps/web/src/components/file-detail-panel.tsx. Diferenciada a recusa de uma resposta incerta. Confirmada a limpeza automática da lixeira em apps/api/src/pages/api/internal/files/purge-trash.ts. Mantida a data original de revisão do artigo completo. Nenhuma ação em produção.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "detalhes do arquivo",
    "detalhes e cópia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "bbe4c7471b1df8a592b08170f33a13a89bb8b541c6d8ff476a112a04cab85f75"
}
---
Os detalhes do arquivo identificam o objeto selecionado na nuvem e reúnem ações principais, controles de versão e acesso ao editor específico do formato em um painel. Confira os campos de identificação antes de baixar, compartilhar, copiar, restaurar, editar ou excluir algo. O servidor verifica o acesso novamente após você selecionar um controle visível.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-details-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho dos detalhes do arquivo com identificação, compartilhamento, histórico de versões, quatro ações principais filtradas por função e controles de versão validados pelo servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira vários campos de identificação antes de usar uma ação principal, um controle de versão anterior ou o acesso ao editor do Office. <a class="workflow-map-full" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Onde os detalhes aparecem

Na lista de arquivos do navegador, selecionar um arquivo abre o painel **Detalhes** na lateral em telas maiores e na parte inferior em telas menores. O visualizador oferece outro painel de detalhes: selecione **Mostrar ou ocultar detalhes** ou pressione o atalho `i`. Escolha **Detalhes**, **Versões** ou **Comentários**. Esse painel começa aberto em telas largas e fechado em telas pequenas, a menos que uma aba vinculada exija sua abertura.

O painel da lista e o de detalhes do visualizador têm informações em comum, mas não são idênticos. O painel da lista também oferece botões de ação e cartões de links de compartilhamento ativos. O do visualizador acrescenta **Alterado em**, contagens de compartilhamentos ativos e comentários, informações do par de Live Photo, se houver, e um indicador de **Origem**.

## Etapas

1. Abra **Arquivos** no espaço de trabalho desejado e selecione um arquivo. Confira o nome completo no topo de **Detalhes**.
2. Compare a linha de resumo: tamanho do arquivo, tipo MIME e tempo relativo desde a criação. Um indicador mostra `vN` quando a versão atual é maior que um.
3. Confira **Propriedades**: **Enviado por**, **Região** de armazenamento, **Criado em** e **Extensão**. Arquivos sincronizados acrescentam **Sincronizado — Sim**. Conteúdo importado pode acrescentar **Origem** e **Conta**.
4. Se houver várias versões, confira **Versões**. Cada linha mostra número da versão, tamanho, quem enviou, tempo relativo e um link para baixar. Toda linha que não é a atual exibe **Restaurar**. Selecioná-la ainda exige `upload_files` na API.
5. Em **Links de compartilhamento**, confira cada URL ativa, contagem de visualizações, rótulo de validade e indicador **Senha**. Use **Copiar** só se quiser distribuir aquele link exato.
6. Confira as ações principais disponíveis. A página Arquivos só fornece as funções de **Baixar**, **Copiar arquivo**, **Compartilhar** e **Excluir arquivo** se a função do membro tiver a capacidade correspondente. **Ver arquivo** sempre aparece. Os links para baixar versões anteriores, **Restaurar** em versões não atuais e **Abrir no editor** para nomes de arquivo do Office aparecem independentemente dessas quatro funções de ação. O servidor ainda pode recusar a requisição ou limitar a gravação no editor.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Imagem de campanha aberta com o painel de detalhes do navegador, mostrando tamanho, tipo, região, quem enviou e horários de um arquivo selecionado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A aba **Details** do visualizador reúne a prévia selecionada e seus metadados para ajudar a confirmar que as informações são do mesmo arquivo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Bloqueios, compartilhamentos e versões

Um bloqueio completo substitui o conteúdo do painel por **Este arquivo está bloqueado**, o campo **Digite a senha** e **Destravar**. Uma senha recusada exibe a mensagem do servidor ou **Senha incorreta.** e limpa o campo. Após desbloquear com sucesso, o painel pode carregar versões para aquela sessão. Um arquivo no modo só visualização continua visível e ganha o indicador **Só leitura**. As quatro funções de ação principais ainda dependem da página Arquivos que contém o painel. Os controles de versão e do Office continuam visíveis e dependem dos respectivos endpoints para a decisão final.

**Revogar link** invalida aquela URL de compartilhamento. Após o sucesso, ela some da lista ativa, e os destinatários não podem mais usá-la. Uma falha mostra **Erro ao revogar. — Não foi possível revogar o link.** Copiar a URL muda apenas sua área de transferência.

Restaurar uma versão não atual envia uma requisição separada que exige `upload_files` e informa **Restaurado para a versão N.** quando aceita. Isso muda qual conteúdo é o atual. Confira a prévia da versão desejada antes de selecionar **Restaurar**. Uma recusa informa **Erro ao restaurar.** sem mudar a versão atual por aquela requisição. Se a resposta se perder ou for incerta, a restauração pode já ter dado certo. Atualize Versões e confira o conteúdo atual antes de tentar novamente. Os links para baixar versões pedem a versão anterior selecionada sem restaurá-la. Sua presença não garante que o endpoint de download libere os bytes.

Excluir pelo painel de detalhes segue o fluxo normal de confirmação e primeiro move o arquivo para a lixeira, onde continua ocupando armazenamento. A exclusão permanente pode ocorrer depois por remoção explícita ou limpeza automática da lixeira conforme o plano. Ela não pode ser desfeita. Ver metadados, fechar o painel ou trocar de aba dos detalhes não muda dados do arquivo.

## Se faltarem informações

O valor **Desconhecido** para quem enviou indica que esse nome não está identificado na linha. Isso não prova que o arquivo não tem criador. Cartões de compartilhamento e linhas de versão carregam separadamente. Uma falha temporária na requisição pode deixar essas seções ausentes enquanto as propriedades básicas continuam visíveis. Atualize a página Arquivos antes de concluir que não há histórico ou link ativo. Se faltar uma das quatro ações principais, em geral a página Arquivos que contém o painel não forneceu a função de ação para a função atual do membro. Os controles visíveis de versão e editor ainda precisam passar pelas verificações do servidor.

## Resultado esperado

O nome exibido e pelo menos dois campos independentes, como tamanho, tipo MIME, quem enviou, região ou data e hora, correspondem ao arquivo desejado. Só conferir esses campos não cria versão, link de compartilhamento ou cópia, nem inicia download ou exclusão.

## Guias relacionados

- [Ver a prévia de arquivos](/files/preview-files)
- [Organizar arquivos](/files/organize-files)
