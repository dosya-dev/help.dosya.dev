---
{
  "articleId": "hc-desktop-install",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale e entre no app para computador",
  "summary": "Baixe o app para computador compatível com seu sistema, entre na conta existente e confira o espaço de trabalho antes de configurar a sincronização de pastas.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Login e seleção do espaço de trabalho verificados no app para computador macOS 3.1.1 compilado localmente, com uma API real isolada, em 2026-10-10. Capturas de tela reais de login e espaço de trabalho revisadas. Instruções oficiais de download conferidas. Não foram executados instalação no Windows, Linux ou lojas, nem login em produção. Elementos visuais e textos repetidos revisados com base nas instruções existentes deste guia e no conteúdo das capturas. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem foi alterado.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "app para computador",
    "instalar",
    "baixar",
    "macOS",
    "Windows",
    "Linux",
    "entrar",
    "espaço de trabalho"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
Baixe o dosya na [página oficial do app para computador](https://dosya.dev/desktop/#downloads), instale o pacote para seu sistema operacional e entre com sua conta do dosya. Depois, confira o seletor de espaço de trabalho no alto da barra lateral antes de enviar arquivos ou adicionar uma pasta de sincronização.

## Antes de começar

- Tenha uma conta do dosya e o método de login que usa normalmente. Se a verificação em duas etapas estiver ativa, tenha seu autenticador ou outro fator exigido à mão.
- Confira os requisitos atuais na página de download. Versões dos instaladores, sistemas compatíveis e disponibilidade nas lojas podem mudar. Use as opções exibidas lá.
- Escolha uma pequena pasta de exemplo para a primeira sincronização. Instalar e entrar não vincula automaticamente todas as pastas do computador.
- Se sua organização controlar a instalação de programas, siga o processo aprovado por ela.

## Etapas: baixe e instale

1. **Abra a seção oficial de download.** Acesse [Get the app](https://dosya.dev/desktop/#downloads). A página escolhe um sistema operacional com base no navegador. Use **Windows**, **macOS** ou **Linux** se a escolha estiver errada.
2. **Escolha o pacote para este computador.** Use a opção de download ou loja exibida para seu sistema. Confira a arquitetura e os requisitos do sistema em vez de escolher só pelo nome do arquivo.
3. **Instale o app.** No Windows, execute o instalador baixado e siga as instruções. No macOS, abra a imagem de disco, copie o app para Aplicativos e abra-o de lá. No Linux, siga as instruções do pacote na página de download: um AppImage precisa de permissão de execução, enquanto um pacote Debian usa o instalador de pacotes do sistema. Se instalar por uma loja, siga as instruções dela.
4. **Confira um aviso inesperado do instalador.** Confirme a origem e compare a soma de verificação SHA-512 seguindo **Checksum and requirements** na página. Se a verificação falhar, baixe outra cópia da página oficial e pare de usar o pacote divergente.
5. **Abra o dosya.** Siga as telas de introdução ou selecione **Pular introdução** para chegar ao login.

## Etapas: entre e confira o espaço de trabalho

1. **Use sua conta existente.** Em **Você está de volta**, informe **E-mail** e **Senha** e selecione **Entrar**. Se usar um provedor, selecione **Continuar com Google**, **Continuar com GitHub** ou **Continuar com Apple**, conforme o caso, e conclua o fluxo no navegador.
2. **Conclua a verificação adicional, se houver.** Siga a verificação em duas etapas da conta, se exibida. Não crie outra conta para contornar a falta de um fator. Use o método de recuperação configurado ou contate o suporte.
3. **Confira a conta.** Seu nome e e-mail aparecem na parte inferior da barra lateral após o login. Confirme que são da conta cujos arquivos quer usar.
4. **Confira o espaço de trabalho de destino.** Abra o nome no alto da barra lateral para escolher o espaço de trabalho desejado. Um espaço de trabalho da equipe pode ter permissões e limites de armazenamento diferentes do seu espaço de trabalho pessoal.
5. **Escolha a próxima tarefa.** Use **Arquivos** para navegar, **Enviar** para uma transferência manual ou **Sincronização** para vincular uma pasta local. Siga o guia de configuração da sincronização antes de adicionar uma pasta de trabalho importante.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="Tela de login do app para computador com os campos Email e Password, botão Sign in e opções de entrada por provedores." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>O botão <strong>Sign in</strong> fica abaixo de Email e Password. Os botões dos provedores ficam mais abaixo na mesma tela. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Painel do app para computador após o login, com o espaço de trabalho Help guide samples no alto à esquerda e a conta de exemplo embaixo à esquerda." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Confira o <strong>espaço de trabalho no alto à esquerda</strong> e a <strong>conta embaixo à esquerda</strong> antes de iniciar uma transferência. A barra lateral contém Files, Upload e Sync. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O painel abre, a barra lateral mostra a conta correta e o seletor de espaço de trabalho indica o destino desejado. Abra **Arquivos** e confirme que reconhece as pastas desse espaço de trabalho. Se a conta for nova, é esperado que a lista de arquivos esteja vazia.

Entrar com sucesso é o ponto de partida para sincronizar. Adicione e verifique uma vinculação de pastas separadamente. Estas etapas de login não selecionam nenhuma pasta local.

## Limitações

As capturas mostram o app atual para macOS com uma conta de exemplo descartável. As caixas de diálogo dos instaladores e os pedidos de permissão variam entre plataformas e origens de instalação. O login por provedores e os instaladores de cada sistema operacional não foram testados neste guia.

O app precisa de rede para fazer login na conta e operar na nuvem. Transferências de sincronização também dependem do acesso e do armazenamento disponível no espaço de trabalho escolhido. Sincronização comum de pastas no computador e **Vault** são fluxos separados. Escolher uma pasta para sincronizar não a torna uma pasta do Vault.

## Solução de problemas

**O download é para o sistema errado.** Selecione a plataforma correta em Get the app e confira os requisitos de arquitetura antes de baixar novamente.

**Não foi possível entrar.** Confira o e-mail e o método habitual de login. Use **Redefinir senha** se a conta usa senha. Se usa um provedor, tente o botão dele. Siga as instruções de verificação em duas etapas exibidas, quando aplicável.

**O login informa um erro de conexão.** Confirme que o computador está conectado e que a VPN, o proxy ou o firewall permite conexões do dosya. Confira o [status do serviço](https://status.dosya.dev/) e tente de novo quando a conexão voltar.

**O painel mostra os arquivos errados.** Confira o e-mail da conta e o seletor de espaço de trabalho. Se faltar um espaço de trabalho da equipe, peça ao proprietário que confirme sua participação e suas permissões.

**O fluxo do provedor termina no navegador, mas o app continua sem entrar.** Volte ao dosya, veja se o navegador ofereceu reabrir o app e tente novamente pelo botão **Entrar** do app. Informe ao [suporte](https://dosya.dev/contact/) o erro exibido e o sistema operacional, sem senhas, códigos de verificação ou tokens de sessão.

## Perguntas frequentes

### Preciso de outra conta para usar o app para computador?

Não. Use a conta que você já usa no app web.

### Entrar envia as pastas do meu computador?

Não. Escolha arquivos para envio manual ou crie uma vinculação de sincronização para uma pasta local específica.

### Posso alternar entre arquivos pessoais e da equipe?

Use o seletor de espaço de trabalho. Confira-o de novo antes de configurar cada vinculação de pastas.

## Guias relacionados

- [Configure a sincronização no computador](/desktop/sync-folder)
- [Escolha um modo de sincronização no computador](/desktop/sync-modes)
- [Revise sessões ativas](/account/sessions)
