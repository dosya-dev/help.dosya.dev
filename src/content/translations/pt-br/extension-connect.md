---
{
  "articleId": "hc-extension-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale e conecte Save to dosya",
  "summary": "Instale a extensão do navegador pela página oficial da loja, aprove a conexão à sua conta e escolha onde salvar pelo navegador.",
  "category": "extension",
  "articleSlug": "install-and-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Links de instalação e código-fonte atual de login da extensão revisados em 2026-10-10. Capturados o popup real da extensão Chrome carregada localmente, a página atual de consentimento e o seletor de pastas. Autorização e troca PKCE reais na API isolada emitiram a sessão de teste. Tokens foram inseridos na extensão para a captura. Instalação pela loja e transferência nativa do retorno de autenticação do navegador não foram verificadas em produção nem em todos os navegadores.",
  "related": [
    "hc-extension-save",
    "hc-sessions"
  ],
  "keywords": [
    "extensão do navegador",
    "extensão Save to dosya",
    "navegador Chrome",
    "navegador Firefox",
    "navegador Edge",
    "navegador Safari",
    "instalar",
    "conectar",
    "Permitir conexão",
    "seletor de pastas"
  ],
  "sourceRevision": 2,
  "sourceHash": "add6ec7c0aa6ca1db768dc40a3690a51f2efbdcae1772fba4022bb3b704b5333"
}
---
Instale **Save to dosya** pelos links de navegador da [página oficial da extensão](https://dosya.dev/browser-extension/), abra o popup na barra de ferramentas e selecione **Sign in with dosya**. Aprove a conexão na página de consentimento do dosya e confira **Saving to** antes de salvar pela primeira vez.

## Antes de começar

- Tenha uma conta do dosya e acesso ao método habitual de login e à verificação em duas etapas, se houver.
- Use o link oficial de instalação específico do navegador. Confira lá disponibilidade e requisitos atuais. Páginas das lojas podem mudar.
- Escolha um espaço de trabalho comum e uma pasta onde possa adicionar arquivos. A lista de destinos da extensão exclui espaços de trabalho do Vault.
- Prepare uma página comum inofensiva para o primeiro teste. Configurações do navegador, lojas de extensões e outras páginas protegidas podem recusar a captura.

## Etapas: instale a extensão

1. **Abra a página oficial da extensão.** Acesse [Save to dosya](https://dosya.dev/browser-extension/) e escolha Chrome, Firefox, Edge ou Safari, conforme seu navegador.
2. **Siga as instruções de instalação do navegador.** Confirme o nome e a origem da extensão antes de adicionar. No Safari, pode ser preciso ativar a extensão nas configurações Extensions após instalar o app complementar.
3. **Encontre o popup na barra de ferramentas.** Abra o menu de extensões do navegador e selecione **Save to dosya**. Fixe o ícone na barra se o navegador permitir e você quiser um atalho visível.
4. **Comece pelo popup.** Selecione **Sign in with dosya**. Mantenha a janela de login ou consentimento aberta até a conexão ser concluída.

<figure class="help-screenshot">
  <a href="/screenshots/extension-sign-in-2026-10-10.webp">
    <img src="/screenshots/extension-sign-in-2026-10-10.webp" alt="Popup Save to dosya desconectado, com botão Sign in with dosya abaixo dos recursos de imagem, texto e captura de tela." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Abra Save to dosya pela barra de ferramentas do navegador. O botão <strong>Sign in with dosya</strong> fica perto da parte inferior do popup. <a href="/screenshots/extension-sign-in-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: aprove a conexão da conta

1. **Entre no dosya quando solicitado.** Use a conta que deve receber os arquivos salvos e conclua os fatores exigidos. A extensão abre o fluxo da conta do dosya, sem coletar a senha no popup.
2. **Leia a página de permissões.** O título é **Conectar a extensão Salvar no dosya ao [browser]**, com seu navegador. Explica que a extensão pode salvar arquivos nas suas pastas, criar pastas e criar um link de compartilhamento para um arquivo que salvou.
3. **Aprove de propósito.** Selecione **Permitir** para conectar ou **Cancelar** para sair sem aprovar esta solicitação. A página também diz que a extensão não pode excluir, renomear ou mover arquivos, nem gerenciar a conta, a equipe ou a cobrança.
4. **Volte à extensão.** Reabra o popup após o navegador concluir a transferência. Confira o e-mail no cabeçalho e o destino em **Saving to**.

<figure class="help-screenshot">
  <a href="/screenshots/extension-consent-2026-10-10.webp">
    <img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de consentimento com título Connect Save to dosya for Chrome e permissões acima de Allow e Cancel." width="448" height="554" loading="lazy" decoding="async" />
  </a>
  <figcaption>Leia as <strong>permissões no cartão central</strong> e use <strong>Permitir</strong> na parte inferior para aprovar esta conexão da conta. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: escolha o destino

1. **Abra a linha de destino.** Selecione o botão de pasta em **Saving to**. Antes da escolha de uma pasta específica, a linha pode mostrar o destino padrão do espaço de trabalho.
2. **Escolha o espaço de trabalho, se disponível.** O seletor aparece quando há mais de um espaço de trabalho disponível.
3. **Escolha uma pasta.** Busque um nome em **Search folders** e selecione a pasta em **Folders**. A seção **Recent** aparece depois de escolher destinos.
4. **Crie uma pasta se precisar.** Digite o nome em **New folder here** e selecione o botão com o sinal de mais. A nova pasta vira seu destino. Ela é criada dentro da pasta de destino atual se permanecer no mesmo espaço de trabalho ou na raiz após mudar para outro.
5. **Confirme a linha.** O popup deve mostrar o espaço de trabalho e a pasta desejados. Mudar o destino afeta os próximos salvamentos, sem mover arquivos já salvos em outro lugar.

<figure class="help-screenshot">
  <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">
    <img src="/screenshots/extension-folder-picker-2026-10-10-r2.webp" alt="Seletor de pastas de Save to dosya com Search folders, Desktop samples em Folders e campo New folder here." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use <strong>Search folders</strong> e a lista de pastas para escolher um destino existente. <strong>New folder here</strong> e o botão de mais criam uma pasta. <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O popup mostra o e-mail da conta, o destino desejado em **Saving to** e os controles **Save visible screenshot** e **Save selection**. Faça um teste pequeno pelo [guia de salvamento no navegador](/extension/save-from-browser) e abra a linha concluída para conferir o arquivo no dosya.

## Desconecte depois

Selecione a engrenagem <strong>Settings</strong> no canto inferior direito do popup e escolha <strong>Sign out</strong> para desconectar este navegador. Sair apaga o destino salvo, a lista de salvamentos recentes e as capturas pendentes da extensão. Termine ou resolva os envios pendentes antes.

Para revogar o acesso pelo dosya, abra **Perfil → Sessões**, encontre a sessão com o nome da extensão do seu navegador e revogue-a. Sair de uma aba web não equivale a revogar a sessão separada da extensão.

## Limitações

Permissões do navegador e consentimento da conta são separados. Selecionar Permitir na página da conta conecta a extensão ao dosya. O navegador pode pedir outra permissão para salvar uma imagem de um site específico. Conceda só o acesso a sites necessário à tarefa.

A extensão salva no armazenamento comum e não seleciona espaços de trabalho do Vault. Não faz backup de todo o navegador, não sincroniza favoritos e não exporta arquivos de páginas completas. As capturas aqui são do Chrome. Instalação e solicitações de permissão variam em outros navegadores.

## Resolva problemas

**A página da conta diz Este link está incompleto.** Reinicie o login pelo popup da extensão. Não abra uma URL de consentimento salva nos favoritos ou copiada manualmente.

**A conexão foi cancelada ou não correspondeu à solicitação.** Recomece por Sign in with dosya e conclua na janela recém-aberta. Evite reutilizar uma aba de retorno de autenticação anterior.

**Choose a folder não faz nada em uma versão antiga.** Atualize a extensão. O código atual define o destino após o login para abrir o seletor de pastas antes da primeira captura. Versões anteriores podiam deixar essa linha sem destino.

**Não há espaços de trabalho ou a pasta não aparece.** Confira o e-mail da conta e o acesso a um espaço de trabalho comum. Espaços de trabalho do Vault ficam de fora. O seletor pode manter pastas em cache por até uma hora. Se faltar uma nova pasta, espere o cache atualizar ou crie-a pelo seletor.

**O popup mostra a conta errada.** Use Settings → Sign out no canto inferior direito e inicie uma nova conexão com a conta desejada.

## Perguntas frequentes

### É necessária uma chave de API?

Não. A extensão tem um login próprio com consentimento da conta. Outras ferramentas, como Zapier, usam chaves de API.

### A extensão pode excluir meus arquivos?

A conexão da extensão não dá permissão para excluir, renomear ou mover. Confira a página real de permissões antes de aprovar.

### Posso mudar a pasta para cada projeto?

Sim. Abra Saving to e escolha outro destino antes do próximo salvamento.

## Guias relacionados

- [Salve imagens, texto e capturas de tela pelo navegador](/extension/save-from-browser)
- [Confira as sessões ativas](/account/sessions)
