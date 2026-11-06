---
{
  "articleId": "hc-remote-download",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um arquivo por URL direta para seu espaço de trabalho",
  "summary": "Informe ao dosya uma URL HTTPS direta de arquivo, escolha a pasta de destino, acompanhe a transferência no servidor e resolva falhas comuns da origem ou de cota.",
  "category": "integrations",
  "articleSlug": "remote-download",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Formulário atual de Download remoto, seletor de destino, estados da transferência, progresso, cancelamento e rótulos de erro da origem revisados no app web local e na API atuais em 2026-10-12. A captura de tela usa URLs fictícias isoladas.",
  "related": [
    "hc-upload-files",
    "hc-download-files",
    "hc-storage-usage",
    "hc-import-google-drive"
  ],
  "keywords": [
    "download por URL",
    "URL direta",
    "baixar arquivo",
    "download no servidor",
    "download para espaço de trabalho",
    "link HTTPS de arquivo"
  ],
  "sourceRevision": 1,
  "sourceHash": "231d085c446dbf49eb053fb54c8e6323e4898da80bf4b1a6d3af136144d67491"
}
---
O download por URL permite que o dosya baixe um arquivo de uma URL HTTPS direta para uma pasta comum do espaço de trabalho. A transferência da origem roda nos servidores do dosya. O arquivo não passa pela sua conexão local.

## Antes de começar

- Use um link HTTPS direto que retorne o próprio arquivo. Uma página de compartilhamento do Google Drive, Dropbox ou outro serviço não é um link direto de arquivo.
- Selecione o espaço de trabalho de destino e confirme que tem acesso para enviar arquivos ali.
- Confira o armazenamento disponível e as políticas de tamanho ou tipo de arquivo do espaço.
- Use apenas uma origem que você tenha autorização para copiar.
- Estas etapas criam um arquivo comum no espaço de trabalho, sem colocá-lo no Vault.

## Etapas: iniciar e acompanhar um download por URL

1. Abra **Integrações → Download remoto**.
2. Confirme o espaço de trabalho ativo acima da barra lateral.
3. Cole a URL HTTPS direta e completa do arquivo.
4. Selecione o botão de pasta, escolha o destino e confira seu nome. **Início** é a raiz do espaço de trabalho.
5. Selecione **Baixar arquivo**.
6. Acompanhe a passagem da tarefa por **Queued**, **Downloading** e **Finalizing** até exibir **Concluído**. Você pode fechar a página após a tarefa iniciar e voltar para conferi-la.
7. Abra **Arquivos**, vá ao destino e confirme o nome e o tamanho do arquivo baixado.

<figure class="help-screenshot"><a href="/screenshots/remote-download-jobs-2026-10-12.webp"><img src="/screenshots/remote-download-jobs-2026-10-12.webp" alt="Página Remote download do dosya com campo de link direto, pasta de destino, ação Fetch file e exemplos de tarefas em download, concluídas e com falha." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Remote download mostra o progresso e um estado final. As URLs e os arquivos exibidos são exemplos fictícios isolados. Uma página de compartilhamento falha porque não é um link direto de arquivo. <a href="/screenshots/remote-download-jobs-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A tarefa chega a **Concluído**, e o arquivo concluído aparece na pasta comum escolhida no espaço de trabalho. O dispositivo local não precisou retransmitir os bytes da origem.

## Limites e requisitos da origem

- Só links HTTPS diretos de arquivos são aceitos. Páginas que exigem clique, cookie, login interativo ou fluxo de compartilhamento do provedor podem falhar.
- A origem precisa informar dados suficientes para um download seguro. Uma origem com tamanho desconhecido pode ser recusada.
- As regras de armazenamento, tamanho, tipo de arquivo, permissão e destino bloqueado do espaço de trabalho continuam valendo.
- Se a origem mudar durante a transferência, o dosya pode parar em vez de armazenar um resultado inconsistente.
- Remover uma tarefa concluída da lista é diferente de excluir seu arquivo armazenado em **Arquivos**.

## Solução de problemas

**Não é um link direto de arquivo.** Abra a integração de importação compatível do provedor ou obtenha uma URL autorizada que retorne diretamente o conteúdo do arquivo. Copiar uma página de compartilhamento do navegador não basta.

**Endereço não permitido.** Use uma origem pública comum que forneça o arquivo por HTTPS. Destinos de rede privados, locais ou com outras restrições são recusados.

**Tamanho do arquivo desconhecido ou Arquivo muito grande.** Use uma origem que informe o tamanho e confirme que o arquivo resultante cabe nos limites atuais da conta e do espaço de trabalho.

**Armazenamento insuficiente.** Confira o uso do espaço de trabalho, os itens excluídos e os limites aplicáveis. Libere espaço ou escolha um espaço de trabalho com cota suficiente antes de repetir.

**O arquivo mudou no servidor de origem.** Aguarde a origem se estabilizar, obtenha um link direto atualizado e inicie uma nova tarefa.

**Não foi possível conectar à origem ou Source returned HTTP error.** Confira se a origem está on-line e se a URL continua válida sem sua sessão autenticada no navegador.

**O destino é um backup bloqueado.** Escolha uma pasta comum em que sua função permita gravar arquivos.

## Guias relacionados

- [Enviar arquivos e pastas do seu dispositivo](/uploading/files-and-folders)
- [Baixar arquivos do dosya](/uploading/download-files)
- [Entender o uso do armazenamento e as verificações de cota](/uploading/storage-usage)
- [Importar do Google Drive](/integrations/google-drive)
