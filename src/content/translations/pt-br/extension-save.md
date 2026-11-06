---
{
  "articleId": "hc-extension-save",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve imagens, texto e capturas de tela pelo navegador",
  "summary": "Use Save to dosya para capturar texto selecionado, uma imagem ou a área visível da página. Confira o progresso e abra o arquivo concluído.",
  "category": "extension",
  "articleSlug": "save-from-browser",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Seleção de texto e captura de tela da área visível reais verificadas com a extensão Chrome atual carregada localmente e API/R2 isolados em 2026-10-10. O texto armazenado continha a amostra selecionada. A assinatura PNG e o tamanho em bytes da captura correspondiam ao item concluído da fila. Uma compilação temporária alterou origens do serviço e concedeu acesso ao host da página local de teste. Captura de imagem por menu de contexto, solicitações de permissão e outros navegadores foram revisados no código, sem verificação manual em produção.",
  "related": [
    "hc-extension-connect",
    "hc-create-link",
    "hc-upload-files"
  ],
  "keywords": [
    "extensão do navegador",
    "imagem",
    "seleção de texto",
    "captura de tela",
    "página web",
    "atalho Cmd Shift S",
    "atalho Ctrl Shift S",
    "tentar de novo",
    "lista Recent saves"
  ],
  "sourceRevision": 2,
  "sourceHash": "b88db990d919fde890a0ee66e412712de7c4bc341f21d4d2e9d1ccc7bd37ae2b"
}
---
Abra **Save to dosya**, confira **Saving to** e escolha **Save selection** para texto selecionado ou **Save visible screenshot** para a área visível atual. Para salvar uma imagem, clique nela com o botão direito e selecione **Save image to dosya**. Confira **Recent saves** antes de presumir que a transferência terminou.

## Antes de começar

- [Instale e conecte a extensão](/extension/install-and-connect). Confira o e-mail da conta, o espaço de trabalho e a pasta em Saving to.
- Abra uma página web comum de onde tenha permissão para salvar. Configurações do navegador, lojas e alguns conteúdos incorporados ou protegidos não podem ser capturados.
- Mantenha uma conexão de rede para concluir o envio. Um item na fila ainda não é uma cópia concluída na nuvem.
- Use uma página inofensiva no primeiro teste. A captura de tela inclui tudo que aparece na área visível da página, inclusive texto privado exibido ali.

## Etapas: salve texto selecionado

1. **Selecione o texto na página.** Escolha o trecho antes de abrir a extensão.
2. **Confira o destino.** Abra Save to dosya e confira Saving to. Selecione a linha se precisar de outro espaço de trabalho ou de outra pasta.
3. **Salve a seleção.** Selecione **Save selection**. Também pode clicar com o botão direito no texto e usar **Save selection to dosya**.
4. **Acompanhe o resultado.** Confira a linha do arquivo de texto em Recent saves. O nome vem do título da página e termina em .txt.
5. **Abra o arquivo concluído.** Quando a marca verde aparecer, selecione a linha. O arquivo de texto contém o título da página, a URL de origem e o texto simples selecionado.

O texto selecionado é salvo como texto simples, sem layout, imagens nem formatação rica da página. Se precisar da disposição visual, capture a tela na área desejada.

## Etapas: capture a área visível da tela

1. **Mostre a área desejada.** Role até a seção e feche menus ou sobreposições que não queira na captura.
2. **Abra o popup.** Confira Saving to de novo e selecione **Save visible screenshot**.
3. **Confira Recent saves.** Aguarde a linha concluída do PNG. O nome inclui o título da página e a data e hora.
4. **Abra e confira a imagem.** Selecione a linha concluída para abrir no dosya. Confirme que a seção desejada está visível e legível.

A captura registra a área visível da aba ativa. Não rola a página, não captura a página inteira nem salva uma cópia HTML offline. Em páginas longas, role até outra seção e faça uma captura separada.

<figure class="help-screenshot">
  <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">
    <img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya conectado, com destino de amostra, Save visible screenshot, Save selection e dica para salvar imagem pelo botão direito." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>O <strong>destino fica no topo</strong>. Abaixo, escolha <strong>Save visible screenshot</strong> ou <strong>Save selection</strong>. A dica de imagem explica a ação separada do botão direito. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: salve uma imagem

1. **Encontre a imagem na página.** Clique com o botão direito na imagem em si, em vez de uma área vazia.
2. **Escolha o comando da extensão.** Selecione **Save image to dosya** no menu de contexto. Alguns navegadores agrupam comandos sob o nome da extensão.
3. **Confira a solicitação de permissão do site, se houver.** Uma imagem bloqueada pode exigir acesso ao site de origem. Abra a extensão, use o aviso de permissão quando oferecido e tente de novo. Se o site continuar bloqueando, a extensão não pode contornar a restrição.
4. **Confira a linha concluída.** Abra o popup, confirme o arquivo em Recent saves e abra-o no dosya.

O destino em Saving to também vale para esse comando de imagem. Imagens são salvas como arquivos separados, em vez de favoritos da página.

## Atalho de teclado

Use **Command + Shift + S** no macOS ou **Ctrl + Shift + S** em outros sistemas. O atalho salva texto selecionado quando há seleção. Caso contrário, faz uma captura de tela da área visível. Limpe a seleção se pretendia capturar a imagem da página.

Se outra ferramenta ou o navegador usar esse atalho, confira as configurações de atalhos de extensões do navegador ou use os botões do popup. Mudar o atalho não muda o destino.

## Resultado esperado

Recent saves mostra o nome e o destino com uma marca verde para um item concluído. Selecione a linha para **Open in dosya** ou use **Open dosya** acima da lista e vá à mesma pasta. Confira o texto ou a imagem realmente salvos antes de fechar a página de origem.

A lista contém atividades recentes da extensão, sem listar todo o armazenamento. Uma animação ou notificação pode acompanhar o salvamento, mas o arquivo concluído é a confirmação útil.

<figure class="help-screenshot">
  <a href="/screenshots/extension-saved-2026-10-10.webp">
    <img src="/screenshots/extension-saved-2026-10-10.webp" alt="Recent saves na extensão com amostras concluídas: captura de tela PNG e arquivo de texto Help guide samples, cada uma com marca verde." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Itens concluídos têm <strong>marcas verdes à direita</strong>. Selecione um nome para abrir o arquivo no dosya e conferir. O ícone de link ao lado inicia o compartilhamento. <a href="/screenshots/extension-saved-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Compartilhe um arquivo salvo concluído

O ícone de link ao lado da linha concluída abre um diálogo de compartilhamento. Confira a validade e gere o link de propósito. Isso cria um link acessível ao destinatário, em vez de apenas copiar o endereço de visualização do arquivo na sessão autenticada. Siga o [guia de compartilhamento](/sharing/create-link) para decidir o acesso e a validade.

## Limitações

A extensão limita cada captura a 50 MiB. A mensagem chama isso de 50 MB. A seleção de texto tem limite de um milhão de caracteres. Uma seleção maior é cortada. Escolha um trecho menor quando precisar do conteúdo completo.

Páginas web comuns geralmente funcionam, mas páginas protegidas do navegador e algumas imagens de outras origens podem não funcionar. A extensão salva imagens, texto selecionado e capturas da área visível. Não exporta a página inteira como HTML ou PDF. Salva no armazenamento comum, separado do Vault.

## Resolva problemas

**Select some text first.** Selecione um trecho na página ativa e tente Save selection de novo. Abrir o popup sem seleção não cria uma.

**This page cannot be captured.** Tente uma página web comum. Configurações do navegador, lojas de extensões e outras páginas protegidas podem recusar o acesso.

**Um salvamento aguarda ou falhou.** Confira a mensagem em Recent saves, a rede, o login, as permissões do destino e o armazenamento. Use **Retry now** na linha afetada após corrigir a causa. Algumas falhas temporárias têm novas tentativas automáticas.

**Uma imagem foi bloqueada.** Confira o aviso de permissão do site de origem e tente de novo após conceder o acesso necessário. Se a URL original não funcionar mais, volte à página e tente uma nova captura.

**O arquivo está na pasta errada.** Confira Saving to. Mudar o destino afeta novas capturas, sem mover itens já capturados ou na fila. Mova o arquivo concluído pelo dosya se precisar.

**Falta parte da página na captura de tela.** Role até o trecho aparecer e capture de novo. Save visible screenshot cobre uma área visível.

## Perguntas frequentes

### O atalho sempre faz uma captura de tela?

Não. Salva o texto selecionado se houver seleção. Caso contrário, faz uma captura de tela da área visível.

### Salvar texto preserva a formatação?

Cria um arquivo de texto simples com o título da página, a URL de origem e o texto selecionado.

### Uma captura na fila já está na nuvem?

Aguarde a linha concluída e confira o arquivo. Uma captura na fila ainda precisa de um envio bem-sucedido.

## Guias relacionados

- [Instale e conecte Save to dosya](/extension/install-and-connect)
- [Crie um link de compartilhamento](/sharing/create-link)
- [Envie arquivos e pastas](/uploading/files-and-folders)
