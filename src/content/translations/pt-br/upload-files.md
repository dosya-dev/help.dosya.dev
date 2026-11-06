---
{
  "articleId": "hc-upload-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Enviar arquivos e pastas para o dosya",
  "summary": "Escolha um espaço de trabalho e uma pasta na nuvem, envie arquivos individuais ou toda uma estrutura de pastas e confira cada item concluído no dosya.",
  "category": "uploading",
  "articleSlug": "files-and-folders",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte local revisado em 2026-10-14 em apps/web/src/pages/uploads.tsx, apps/web/src/pages/role-create.tsx, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/dropped-entries.test.ts, apps/web/src/lib/folder-upload.ts, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/upload-drop.test.ts, apps/web/src/lib/upload-tree.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/folders/batch.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts e apps/api/src/lib/upload/init-gates.ts. Foram verificados os rótulos exatos de destino e seleção, as regras de função Access Upload, Upload files e Create folders, o descarte de subárvores com falha, a preservação dos nomes das pastas de origem, a recriação de diretórios vazios arrastados, o limite de expansão de 2.000 arquivos e a mensagem exata de recusa, a alternativa ao arrastar e soltar, os controles de simultaneidade, as políticas do espaço de trabalho e as ações dos itens concluídos. As três capturas de tela foram comparadas à interface atual. Nenhum recurso foi alterado. Verificação pontual do código-fonte em 2026-10-23: apps/web/src/pages/uploads.tsx renderiza upload.action.selectFiles e upload.action.selectFolder na área de soltar arquivos. Só os controles de seleção citados foram atualizados para Select files e Select folder. Nenhum envio em produção foi feito.",
  "related": [
    "hc-create-link",
    "hc-failed-upload"
  ],
  "keywords": [
    "envio",
    "pasta",
    "explorar",
    "arrastar e soltar",
    "arquivos"
  ],
  "sourceRevision": 4,
  "sourceHash": "37f134c0148fd809fcb5b8c8abd69cad4cd30b4fb672f34256598cd97d6d2c92"
}
---
Abra **Envios**, escolha o destino em **Opções de envio → Pasta** e use **Escolher arquivos** ou **Escolher pasta**. Aguarde **Concluído** na fila de envios antes de conferir ou compartilhar os arquivos enviados.

## Antes de começar

- Entre no [app do dosya](https://app.dosya.dev) e selecione o espaço de trabalho que deve receber os arquivos.
- Sua função precisa de **Acessar envios** para abrir `/uploads` e de **Enviar arquivos** para enviar os bytes. Enviar uma estrutura de diretórios também exige **Criar pastas** sempre que o dosya precisar recriar um diretório ausente.
- O espaço de trabalho deve ter espaço livre e aceitar o tamanho e a extensão do arquivo nas políticas atuais.
- Mantenha os arquivos originais disponíveis no dispositivo e o navegador aberto até a transferência terminar. Evite alterar os arquivos de origem durante o envio.
- Estes passos se aplicam ao armazenamento comum do espaço de trabalho. O [Vault](https://dosya.dev/vault/) tem um fluxo de criptografia separado. Selecionar um arquivo nesta página não o transforma automaticamente em um envio ao Vault.

## Passos: escolher o destino

1. **Abra Envios.** Selecione **Envios** na navegação do app. O título da página é **Enviar arquivos**. Você também pode abrir [Envios](https://app.dosya.dev/uploads) diretamente ou selecionar **Enviar** na barra de **Arquivos**.
2. **Confira o espaço de trabalho.** Confirme a seleção no seletor de espaços de trabalho do app. Os arquivos irão para esse espaço, então escolha-o antes de iniciar um novo lote.
3. **Escolha a pasta.** Localize **Opções de envio** e depois **Pasta**. Inicialmente, o botão mostra **Raiz (nível superior)**, a menos que um destino tenha sido informado ao abrir a página. A raiz é o nível superior do espaço de trabalho.
4. **Confirme outro destino, se necessário.** Selecione o botão da pasta, escolha uma pasta em **Escolher pasta** e confirme com **Escolher pasta**. Confira o nome atualizado antes de adicionar arquivos. A mudança vale para os novos arquivos que você adicionar. Ela não muda o destino de um lote já na fila.

<figure class="help-screenshot">
  <a href="/screenshots/files-upload-2026-10-10.webp">
    <img src="/screenshots/files-upload-2026-10-10.webp" alt="Página “Files” com arquivos e pasta de exemplo. A marcação 1 indica “Files” na navegação e a 2, “Upload” de envio na barra superior." width="1440" height="520" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Abra Files no espaço de trabalho selecionado. <strong>2.</strong> O botão Upload da barra também abre o fluxo de envio. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Passos: adicionar arquivos ou uma pasta

1. **Escolha arquivos individuais.** Selecione **Escolher arquivos** na área para soltar arquivos, escolha os arquivos avulsos e confirme. Eles vão diretamente para o destino selecionado em **Pasta**.
2. **Ou escolha uma pasta inteira.** Selecione **Escolher pasta** e confirme o diretório. O navegador fornece caminhos relativos com o nome da pasta selecionada. Assim, `Photos/a.jpg` é armazenado como `destination/Photos/a.jpg`.
3. **Ou arraste e solte.** Solte arquivos ou um diretório em **Solte arquivos ou pastas aqui para enviar**. Quando o navegador permite arrastar diretórios, o envio preserva o nome da pasta principal e a estrutura interna. Também recria diretórios vazios internos e até um diretório arrastado totalmente vazio.
4. **Confira a fila.** A **Fila de envios** aparece após adicionar arquivos. Confira os nomes, o tamanho total e o progresso individual. Um arquivo selecionado só conta como envio concluído quando sua linha mostra **Concluído**.
5. **Ajuste os envios simultâneos apenas se necessário.** Por padrão, o navegador envia 3 arquivos ao mesmo tempo e oferece opções de 1 a 5. Se o espaço de trabalho tiver um limite menor, as opções acima dele não aparecem. Reduza a configuração se várias transferências sobrecarregarem a conexão.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp">
    <img src="/screenshots/upload-destination-2026-10-10.webp" alt="Página de envio com área de soltar e “Upload options”. A marcação 1 indica “Folder” e a 2, o destino “Root (top level)”." width="1160" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Localize Folder em Upload options. <strong>2.</strong> Confira ou altere o destino antes de adicionar arquivos. Root (top level) é o nível superior do espaço de trabalho. <a href="/screenshots/upload-destination-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Passos: confirmar a conclusão

1. **Aguarde Concluído.** Mantenha a aba aberta até que todos os envios necessários sejam concluídos. Ao mudar de página dentro do app, o painel de envios pode continuar disponível enquanto a fila avança. Fechar ou recarregar a aba é uma ação diferente.
2. **Abra o resultado concluído.** Use **Ver arquivo** ao lado de uma linha concluída para localizar o arquivo ou **Abrir local de destino** para abrir a pasta que o contém.
3. **Confira o destino.** Em **Arquivos**, confirme os nomes e a estrutura de pastas no espaço de trabalho correto. Abra um arquivo pequeno de teste ao conferir um novo fluxo de trabalho.
4. **Limpe a fila concluída quando quiser.** **Limpar concluídos** remove as entradas concluídas da fila. Seus arquivos continuam no armazenamento.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp">
    <img src="/screenshots/upload-completed-2026-10-10.webp" alt="Fila após concluir o envio de um arquivo de exemplo. A marcação 1 indica “Done” e a 2, “View file”." width="1160" height="460" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Done confirma que este envio terminou. <strong>2.</strong> Selecione View file para conferir o resultado ou Go to location para abrir a pasta. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Os arquivos avulsos cujo envio foi concluído aparecem diretamente na pasta escolhida do espaço de trabalho. Um diretório selecionado ou arrastado preserva seu próprio nome e seus caminhos internos, sem reunir todos os arquivos em uma única pasta. Por exemplo, adicionar `Photos/a.jpg` a `Client delivery` gera `Client delivery/Photos/a.jpg`.

O dosya cria a estrutura de diretórios ausente antes de colocar os arquivos na fila. Arrastar diretórios em um navegador compatível também cria os diretórios vazios, pois o navegador fornece essas entradas. O seletor de pastas fornece caminhos associados a arquivos. Por isso, uma pasta selecionada totalmente vazia pode não fornecer nenhuma entrada que permita recriá-la. Um lote iniciado em um grupo mantém os arquivos nas mesmas pastas e também adiciona os arquivos concluídos a essa coleção sem hierarquia.

## Solução de problemas e limites

Se a página mostrar **Esta função não permite enviar arquivos**, fale com o proprietário ou administrador do espaço de trabalho sobre a permissão de envio. Escolher os mesmos arquivos repetidamente não altera sua função.

Se uma linha mostrar **Erro**, leia o motivo ao lado. Confira a conexão, o armazenamento livre e o acesso ao destino. Use **Repetir** quando estiver disponível ou **Reenviar todas as falhas** apenas depois de corrigir a causa comum. As linhas concluídas não são reiniciadas.

Se aparecer **Esta pasta está bloqueada. Digite a senha dela para abrir.**, desbloqueie essa mesma pasta antes de tentar de novo. Escolher outra pasta desbloqueada não altera o destino de uma linha já na fila.

Se uma regra de tamanho ou extensão recusar um arquivo, a linha continua mostrando o motivo e a transferência não começa. Um proprietário ou administrador deve alterar a regra do espaço de trabalho, ou você deve escolher um arquivo de origem compatível.

Se o seletor de pastas não retornar arquivos, o navegador não forneceu caminhos relativos de arquivos. Se o diretório vazio precisar existir no dosya, arraste-o para um navegador que forneça entradas de diretórios ou crie a pasta manualmente.

Se a criação de pastas retornar **You don't have permission to create folders**, peça a permissão **Criar pastas** a um proprietário ou administrador ou envie arquivos avulsos a um destino existente. **Não foi possível criar algumas pastas.** significa que outras partes da estrutura puderam ser usadas. **Não foi possível criar as pastas** significa que nenhum arquivo pôde entrar na fila. Os arquivos dentro de cada diretório com falha são ignorados e indicados como não incluídos. Eles não são reunidos na pasta superior.

A expansão da seleção ou dos itens arrastados é interrompida após 2.000 arquivos. Para uma estrutura de pastas, o dosya mostra **Muitos arquivos de uma só vez.** e um detalhe no formato **Only the first 2,000 files were queued - _N_ files left out. Drop the rest separately.** Anote quantos arquivos ficaram de fora, aguarde o fim do lote na fila e adicione o restante em outro lote. A seleção de arquivos avulsos vai diretamente para a fila e pode mostrar apenas **Uploading 2,000 files**. Compare a quantidade selecionada com a da fila e adicione o restante separadamente.

Os dados de transferência de um arquivo podem ficar indisponíveis após recarregar a página no navegador. Se **Repetir** estiver desativado e a mensagem pedir que adicione o arquivo de novo, escolha o original no dispositivo. Confira primeiro os arquivos concluídos para não reenviar uma pasta inteira sem necessidade.

Use os [passos de recuperação após uma interrupção de rede](/uploading/upload-resume-after-network) quando a linha mudar para **Interrompido**. Consulte os [estados de progresso do envio](/uploading/progress-and-states) antes de reiniciar um lote com estados diferentes.

A compatibilidade do navegador com pastas, os limites do serviço, a cota de armazenamento e as políticas do espaço de trabalho afetam os envios. Os exemplos da área de soltar não garantem que todo formato ou tamanho será aceito. Erros de conexão recuperáveis permitem nova tentativa, mas a conclusão sem acompanhamento não é garantida.

- Um espaço de trabalho pode definir regras de tamanho de arquivo, armazenamento por membro, extensão, armazenamento total e envios simultâneos. A linha com falha ou as opções de envios simultâneos disponíveis refletem a regra aplicável.
- Os nomes de arquivos e pastas precisam passar pelas verificações do servidor. Renomear no dispositivo os arquivos ou pastas de origem recusados muda os nomes enviados quando você iniciar um novo envio.
- Cada expansão de seleção ou de itens arrastados coloca no máximo 2.000 arquivos na fila. A expansão de pastas informa a quantidade não incluída. Para arquivos avulsos, compare você mesmo a quantidade selecionada com a da fila.
- Um diretório selecionado ou arrastado preserva o nome do diretório de origem. Arquivos avulsos não têm caminho relativo de pasta e vão diretamente para o destino escolhido.
- Arrastar diretórios preserva as entradas explícitas de diretórios vazios. A reconstrução pelo seletor de pastas se limita aos caminhos representados pelos arquivos selecionados.
- Alterar **Pasta** após a entrada de itens na fila afeta apenas as próximas adições. As linhas existentes mantêm os IDs de destino originais.
- **Limpar concluídos** remove os registros concluídos da fila e mantém os arquivos na nuvem.

Se o problema persistir, use o [suporte privado](https://app.dosya.dev/support). Informe o navegador, o tamanho aproximado do arquivo, a etapa com falha e o erro exato. Não é preciso publicar o arquivo privado em uma pergunta pública.

## Perguntas frequentes

### Posso sair da página Envios durante uma transferência?

Você pode navegar dentro do app enquanto os envios da fila global continuam. Mantenha a aba do navegador aberta e confira o painel de envios ou volte a **Envios** para verificar a conclusão. Fechar ou recarregar a aba pode interromper a transferência.

### Por que os arquivos ficam esperando em vez de serem enviados juntos?

A opção **Envios simultâneos** limita quantos arquivos são enviados ao mesmo tempo, e o espaço de trabalho pode impor um limite menor. As entradas que aguardam na fila não são necessariamente falhas. Confira se as entradas em andamento mostram progresso.

### Limpar concluídos exclui os arquivos enviados?

Não. A ação remove as entradas concluídas da exibição da fila. Use **Ver arquivo** ou **Abrir local de destino** antes de limpar, se quiser conferir onde um arquivo foi salvo.

## Guias relacionados

- [Criar um link de compartilhamento](/sharing/create-link)
- [Assistir ao tutorial de envio disponível](https://dosya.dev/tutorials/upload-files-and-folders/)
- [Por que envios grandes falham](https://dosya.dev/blog/why-large-uploads-fail) explica problemas mais amplos de transferência.