---
{
  "articleId": "hc-desktop-file-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra detalhes de arquivos no app para computador",
  "summary": "Consulte metadados de arquivos no computador, diferencie o diálogo compacto do painel de ações e entenda bloqueios, versões, compartilhamentos e identificadores.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Rótulos e ações com restrições conferidos em `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` e `main/menu-template.ts` em 2026-10-14. Produção não foi aberta.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "detalhes de arquivos no computador",
    "visualizador de arquivos no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
O dosya tem duas formas de consultar informações. **Ver → Ver detalhes do arquivo** abre **Detalhes** à direita para exatamente um arquivo selecionado, sem aceitar pastas. **Informações** no menu de contexto de um arquivo ou de uma pasta abre o diálogo compacto de metadados, somente leitura.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de detalhes no computador com seleção de um arquivo, revisão dos metadados e diferença entre ver detalhes e alterar o arquivo." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Selecione exatamente um arquivo, abra suas informações e confira nome e ID antes de usar qualquer ação. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Abra **Arquivos** no espaço de trabalho correto e localize o arquivo.
- Selecione exatamente um arquivo antes de usar o menu do app. **Ver detalhes do arquivo** fica ativo na rota Arquivos quando a soma de arquivos e pastas selecionados é um. Mas o painel só abre se for um arquivo sem pasta selecionada.
- Abrir **Informações** não altera, baixa nem exclui o item. As ações do painel lateral podem alterar a nuvem. Confira o nome primeiro.
- Membros precisam de acesso à lista de arquivos. Excluir, compartilhar, restaurar e comentar continuam sujeitos à função, à propriedade, ao escopo de pasta e às regras de bloqueio.

## Etapas

1. Selecione exatamente um arquivo em **Arquivos** e escolha **Ver → Ver detalhes do arquivo** ou pressione **Command-I** no macOS / **Ctrl-I** no Windows ou Linux. Isso abre **Detalhes** à direita. Selecionar uma pasta não abre o painel.
2. Na aba **Detalhes**, confira a pré-visualização, o histórico de versões, **Propriedades**, **Links de compartilhamento** ativos e as ações disponíveis **Ver arquivo**, **Baixar**, **Compartilhar**, **Copiar arquivo** e **Excluir arquivo**. A aba **Comentários** mostra a discussão do arquivo.
3. Para metadados compactos, clique com o botão direito num arquivo ou pasta e escolha **Informações**. Confira o nome e o tipo no cabeçalho antes de ler as linhas.
4. O diálogo de arquivo pode mostrar **Tipo**, **Tamanho**, **Local** quando informado, **Criado em**, **Alterado em**, **Versões**, **Enviado por**, **Região**, **Compartilhamento**, **Status** e **ID**. O diálogo de pasta mostra a quantidade de itens, o tamanho total e os metadados da pasta. O tamanho inclui um valor legível e a quantidade exata de bytes.
5. Leia **Status** com atenção. Um item visível sem restrições mostra **Normal**. Outros indicadores podem mostrar **Bloqueado**, **Bloqueio** ou **Oculto**. Selecione a linha do ID, com dica de ferramenta **Copiar ID**, se o suporte ou um fluxo de trabalho da API precisar do identificador estável. Escolha **Fechar** ao terminar. **Informações** não tem operação de salvar.
6. Para um arquivo `full_lock`, informe a senha em **Digite a senha** e selecione **Destravar**. Até o servidor retornar um token de desbloqueio, o painel oculta versões e links de compartilhamento e mostra **Este arquivo está bloqueado**. Uma tentativa inválida pode mostrar o erro do servidor ou **Senha incorreta.** Uma falha de conexão diz **Não foi possível acessar o servidor. Confira sua conexão e tente novamente.**

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface do dosya no computador para acessar Files e abrir metadados de um único item selecionado." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Use o espaço de trabalho ativo na interface do computador. Confira um arquivo por vez para que diálogo e painel lateral se refiram ao objeto pretendido. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Nome e identificador selecionados coincidem na linha de Arquivos e na tela aberta. **Informações** mostra metadados armazenados de arquivo ou pasta sem alterá-los. **Ver detalhes do arquivo** só expõe informações e operações disponíveis para o único arquivo selecionado. Um arquivo com bloqueio completo continua restrito até que a senha correta seja aceita.

Restaurar uma versão, revogar um compartilhamento e excluir são alterações separadas. Uma restauração bem-sucedida mostra **Restaurado** e **Restaurado para a versão vN.** Revogar pode falhar com **Erro ao revogar.** / **Não foi possível revogar o link.** Excluir segue o fluxo de trabalho normal da lixeira. Não ocorre só porque o painel foi aberto.

## Solução de problemas

**Ver detalhes do arquivo está desativado.** Volte para Arquivos e selecione exatamente um item. O comando fica desativado em outras telas ou sem seleção ou com vários itens selecionados.

**Uma pasta está selecionada, mas o painel não abre.** A contagem do menu inclui pastas, mas a ação recusa toda seleção de pasta. Clique nela com o botão direito e escolha **Informações** para o diálogo compacto de metadados.

**Local não aparece.** A linha é condicional. Use o caminho de navegação em Arquivos ou o caminho da pasta para determinar a localização. Sua ausência não significa que o arquivo está na raiz do espaço de trabalho.

**Não aparecem versões ou links.** Um arquivo com só uma versão não mostra histórico. Links revogados são filtrados. Um arquivo com bloqueio completo não carrega nenhuma das listas até ser desbloqueado.

**Metadados parecem desatualizados.** Feche o painel ou o diálogo, atualize a lista de arquivos e reabra o item com o mesmo ID. Use o ID, não um nome repetido, para distinguir cópias com o mesmo nome.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Pré-visualize arquivos](/files/preview-files)
