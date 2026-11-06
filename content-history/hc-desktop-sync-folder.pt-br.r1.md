---
{
  "articleId": "hc-desktop-sync-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configure uma pasta de sincronização no computador",
  "summary": "Vincule uma pasta local a uma pasta na nuvem, confira o modo e as exclusões e confirme que um arquivo de teste chegou ao destino desejado.",
  "category": "desktop",
  "articleSlug": "sync-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Assistente atual do app local macOS, vinculação de pastas e transferência Proteger e enviar verificados com D1/R2 reais isolados em 2026-10-10. Os bytes baixados da amostra coincidiram com o original local. O transporte de envio assinado foi adaptado ao R2 local. A seleção nativa de pastas foi automatizada. Outros modos, comportamento de exclusão e padrões excluídos foram verificados no código, sem teste completo em produção.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-modes",
    "hc-upload-files"
  ],
  "keywords": [
    "pasta de sincronização",
    "computador",
    "backup",
    "pasta local",
    "arquivos excluídos",
    "pausar",
    "sincronizar agora"
  ],
  "sourceRevision": 1,
  "sourceHash": "cb09987dadbf094a8acdfa7c04f5b49cd9a7a5054de62a22589b94911da64b0b"
}
---
Abra **Sincronização → Adicionar pasta para sincronizar**, escolha o destino na nuvem e uma pasta local e confira **Modo de sincronização** e **Avançado** antes de selecionar **Iniciar sincronização**. Comece com uma amostra pequena e confirme a cópia no destino antes de acrescentar sua pasta principal de trabalho.

## Antes de começar

- [Instale o app para computador e entre na conta](/desktop/install-and-sign-in). Selecione o espaço de trabalho desejado na barra lateral.
- Confirme que você pode enviar ao destino na nuvem e tem armazenamento disponível suficiente.
- Crie uma pequena pasta local de teste com um arquivo de texto inofensivo. Mantenha uma cópia separada dos arquivos importantes enquanto confere a vinculação e o modo.
- Feche aplicativos que estejam regravando o arquivo de teste durante a primeira transferência.
- Confira os [modos de sincronização](/desktop/sync-modes). O padrão atual do assistente é **Proteger e enviar**, que envia alterações locais sem excluir arquivos da nuvem.

## Etapas: selecione as pastas

1. **Abra a sincronização.** Selecione **Sincronização** na barra lateral e **Adicionar pasta para sincronizar** perto do canto superior direito. A tela vazia de sincronização também oferece essa ação na área principal.
2. **Escolha a pasta na nuvem.** Em **Pastas**, selecione o destino em **Pasta na nuvem**. **Raiz (espaço de trabalho inteiro)** vincula a pasta local à raiz do espaço de trabalho. Escolha uma pasta específica para limitar o teste. Se necessário, crie primeiro essa pasta na nuvem em **Arquivos**.
3. **Escolha a pasta local.** Selecione **Procurar**, escolha a pasta no computador e confirme no seletor do sistema operacional. O campo ao lado de **Procurar** deve mostrar o caminho. **Backup rápido** oferece atalhos para **Área de Trabalho**, **Documentos**, **Imagens** e **Downloads**. Essas escolhas podem conter muito mais arquivos que uma pasta pequena de teste.
4. **Confira as duas escolhas.** Confirme a pasta na nuvem selecionada e o caminho local antes de selecionar **Continuar**. Nos sistemas que pedem acesso a pastas, autorize só a pasta que pretende sincronizar.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-folders-2026-10-10.webp" alt="Caixa Add sync folder com Desktop samples selecionado em Cloud folder e caminho local de teste ao lado de Browse." width="512" height="562" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecione o <strong>destino na nuvem na lista superior</strong> e use <strong>Browse ao lado de Local folder</strong>. Continue fica disponível após escolher uma pasta local. <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: confira o modo e as exclusões

1. **Escolha o modo de sincronização.** Leia a direção e o comportamento de exclusão. Neste teste de envio, use **Proteger e enviar**. Só escolha outro modo se corresponder ao seu objetivo e selecione **Continuar**.
2. **Confira Arquivos e pastas excluídos.** A etapa **Avançado** mostra os padrões ignorados. Os padrões iniciais incluem itens temporários e de desenvolvimento, como node_modules, .git, .env, .DS_Store e *.tmp. Um arquivo que corresponda a uma exclusão não aparecerá no destino por essa vinculação.
3. **Ajuste só o necessário.** Digite outro nome de pasta ou padrão com curinga e selecione **Adicionar** para excluí-lo da sincronização. O controle de remoção ao lado do padrão remove aquela exclusão. **Restaurar padrões** repõe a lista inicial. Remover um padrão inicial pode incluir nas transferências arquivos que você não pretendia enviar ou baixar.
4. **Confira o aviso de pasta grande, se aparecer.** Uma pasta muito grande exige **Sincronizar mesmo** antes de continuar. Confirme que a escolha da pasta foi deliberada e reserve tempo, largura de banda e espaço em disco para a operação.
5. **Inicie a vinculação.** Selecione **Iniciar sincronização** e volte a **Visão geral** para acompanhar o status da pasta.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Etapa Sync mode com Protect and Upload selecionado entre os cinco modos de sincronização no computador disponíveis." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>O modo selecionado fica destacado. Leia sua descrição antes de continuar. <strong>Protect &amp; Upload</strong> é o padrão atual. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Etapa Advanced do assistente de sincronização no computador com padrões excluídos de arquivos e pastas, campo do padrão e Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Confira os <strong>marcadores dos padrões de exclusão</strong> antes de selecionar <strong>Start syncing</strong> no canto inferior direito. Use Add para uma nova exclusão ou os controles dos marcadores para remover uma. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A vinculação aparece em **Visão geral** com a pasta na nuvem, o caminho local, **Modo**, **Status** e **Última sincronização**. No envio de teste, espere a atividade se estabilizar e abra a mesma pasta na nuvem em **Arquivos** ou no app web. Confirme o nome do arquivo de teste, baixe-o e compare-o com o original.

Confira também **Problemas** e avisos por arquivo. Uma linha pode dizer **Em dia** enquanto informa um arquivo não sincronizado. O rótulo de status sozinho não prova que todos os arquivos chegaram ao destino.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-result-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-result-2026-10-10.webp" alt="Sync Overview no computador com o par Desktop samples no modo Protect and Upload, status Synced e horário recente de Last synced." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>A vinculação salva mostra <strong>modo, status e horário da última sincronização</strong>. Esta transferência de teste também foi conferida baixando o arquivo do destino. Faça a mesma verificação na sua primeira vinculação. <a href="/screenshots/desktop-sync-result-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Pause, retome ou pare uma vinculação

Pause ou retome uma vinculação pelo controle da linha da pasta. **Pausar tudo** interrompe as transferências de todas as vinculações. Retome quando quiser. **Sincronizar** solicita um novo ciclo de sincronização para a vinculação daquela linha.

Abra o menu de três pontos da linha para **Abrir pasta** e **Remover**. **Remover** interrompe a vinculação e limpa sua configuração de sincronização, sem excluir arquivos existentes no computador ou na nuvem. Confira se as transferências pararam antes de mudar a relação entre as duas pastas.

## Limitações

O modo escolhido rege a direção, as atualizações e as exclusões. **Proteger e enviar** preserva arquivos da nuvem quando arquivos locais são removidos, mas alterações locais ainda podem atualizar versões na nuvem. Não é um acervo imutável nem substitui um backup separado.

As transferências dependem de o app para computador e a máquina poderem executá-las. Repouso, perda de rede, unidades externas inacessíveis, sincronização pausada, limites de armazenamento e mudanças de permissão podem atrasar a conclusão. Itens excluídos e pastas virtuais de sistema não compatíveis são ignorados. O Vault usa outro fluxo de trabalho.

## Solução de problemas

**Continuar está desativado.** Escolha uma pasta local por **Procurar** e confirme no seletor. Confira se o caminho aparece ao lado de **Procurar**.

**Falta um arquivo na pasta da nuvem.** Confira o espaço de trabalho, o destino, o modo, os padrões de exclusão e **Problemas**. Veja se o arquivo local está dentro da pasta escolhida, em vez de ao lado dela.

**A nova vinculação não aparece ou não inicia.** Atualize a visão de **Sincronização**, confira o espaço de trabalho e possíveis pausas e reinicie o app se necessário. Nesta verificação local, a primeira vinculação exigiu reiniciar o app para o mecanismo começar as transferências. Não adicione a mesma vinculação repetidamente ao conferir seu estado salvo.

**As transferências continuam paradas.** Confira a conexão, o armazenamento e o acesso à unidade local. Use **Sincronizar** após corrigir a causa. Compartilhe o modo, o texto do erro e o nome do arquivo de teste com o [suporte](https://dosya.dev/contact/). Omita credenciais e conteúdo privado dos arquivos.

**Preciso de outro modo ou lista de exclusão.** A **Visão geral** atual não tem editor dessas configurações salvas. Pause e remova a vinculação e recrie-a com as escolhas desejadas. Confira primeiro os arquivos dos dois lados. Uma vinculação recriada faz uma nova comparação.

## Perguntas frequentes

### Remover exclui meus arquivos?

Remove a vinculação de pastas. Arquivos existentes no computador e na nuvem permanecem.

### Por que falta um arquivo excluído da sincronização?

As exclusões ignoram de propósito os caminhos correspondentes. Confira em **Avançado** ao criar a vinculação.

### Posso usar um espaço de trabalho inteiro como destino?

Sim. Selecione **Raiz (espaço de trabalho inteiro)**. Uma pasta dedicada é mais fácil de conferir no primeiro teste.

## Guias relacionados

- [Instale e entre no app para computador](/desktop/install-and-sign-in)
- [Escolha um modo de sincronização no computador](/desktop/sync-modes)
- [Envie arquivos e pastas](/uploading/files-and-folders)
