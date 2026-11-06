---
{
  "articleId": "hc-extension-reconnect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconecte Save to dosya quando a extensão ficar sem login",
  "summary": "Inicie uma nova autorização no navegador, aprove a página de consentimento do dosya e confirme a conta e a pasta de destino antes de capturar de novo.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx e apps/web/src/pages/connect/extension.tsx: novo fluxo PKCE, prazo pendente de cinco minutos, rótulos de consentimento, acesso restrito por escopo e conferência da identidade após voltar. Só evidências locais do repositório. Nenhuma requisição de produção feita.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "reconectar Save to dosya",
    "extensão do navegador sem login",
    "sessão vencida da extensão",
    "botão Sign in with dosya",
    "autorização da extensão"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
A extensão mantém uma sessão do dosya separada da sessão do site. Reconecte se o popup voltar à tela sem login ou uma notificação de navegador compatível disser **Signed out of dosya** e **Sign in again from the popup**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Reconexão do popup sem login, passando pelo consentimento da conta dosya até restaurar o destino Saving to." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece no popup sem login, aprove o pedido dosya recém-aberto e confira email e linha <strong>Saving to</strong> ao voltar. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de reconectar

- Conclua o login na conta do dosya que deve receber capturas, incluindo chave de acesso ou verificação em duas etapas.
- Abra a extensão no perfil do navegador onde foi instalada. Outro perfil tem sessões e armazenamento separados.
- Não mexa no item com falha até restaurar a conexão. Sem isso, uma nova tentativa termina como **Signed out**.

## Etapas: reconecte a conta

1. Abra **Save to dosya** na barra do navegador e selecione **Sign in with dosya**.
2. Se o navegador perguntar se a extensão pode acessar `api.dosya.dev` e `app.dosya.dev`, aprove essas duas origens do dosya. Recusar deixa o popup sem login e mostra **dosya needs permission to reach api.dosya.dev to save files**.
3. Conclua o login normal do dosya na janela ou aba aberta. A extensão recebe o resultado aprovado, nunca a senha digitada na página da conta.
4. Em **Conectar a extensão Salvar no dosya ao [browser]**, confira os acessos e selecione **Permitir**. A conexão salva arquivos, cria pastas e um link de compartilhamento de um arquivo que salvou. Não exclui, renomeia nem move conteúdo, não muda a conta e não administra a equipe nem a cobrança.
5. Volte ao popup. O retorno por aba do Safari mostra antes **Extensão Salvar no dosya conectada** e **Você pode fechar esta aba.** Feche essa aba e reabra o popup da barra do navegador.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya conectado com email da conta, destino Saving to e dois botões de captura do navegador." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Ao voltar com sucesso, a tela de login dá lugar a email da conta, seletor de destino e controles para salvar. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Confirme a sessão restaurada

Confira o e-mail do cabeçalho e o espaço de trabalho e a pasta completos de **Saving to**. Quando o token vence, o destino anterior normalmente é mantido nesse navegador, mas a pasta pode ter sido renomeada, removida ou ficado inacessível enquanto a sessão estava desconectada.

Faça uma captura inofensiva da tela visível e acompanhe sua linha em **Recent saves**. Uma marca verde indica envio à nuvem concluído. Selecionar a linha concluída abre o arquivo no dosya. Itens com falha mantêm **Retry now**. Repita só após conferir a nova conta e o novo destino.

## Resultado esperado

O popup da barra mostra o e-mail correto, o destino **Saving to** acessível e controles de captura ativos. Um teste pequeno chega uma vez a essa pasta e abre pela linha concluída em Recent saves.

## Se a reconexão não concluir

**O popup ainda mostra a tela de login.** Comece pelo botão atual **Sign in with dosya**, não por um favorito de consentimento antigo ou uma aba de retorno. Uma tentativa pendente vale por cinco minutos. Após abandonar uma, espere o prazo passar e comece pelo popup.

**A página de consentimento diz Este link está incompleto.** Feche-a. O estado e os dados de retorno exigidos vêm da extensão. Não é possível corrigir manualmente um endereço copiado.

**A página informa Too many requests.** A autorização permite 10 tentativas em 15 minutos por sessão web. Pare de pressionar o botão repetidamente e tente após esse intervalo.

**A conta errada aparece ao voltar.** Abra o menu **Settings** do popup, escolha **Sign out** e autorize a conta correta. Sair explicitamente apaga destino, pastas recentes, capturas pendentes e dados de pasta em cache dessa instalação. Resolva primeiro as tarefas pendentes que ainda forem úteis.

**Uma sessão revogada continua voltando a sem login.** No app web, confira a sessão da extensão em **Perfil → Sessões**. Inicie outra autorização após confirmar que a revogação anterior foi intencional.

## Guias relacionados

- [Instale e conecte Save to dosya](/extension/install-and-connect)
- [Escolha o destino da extensão do navegador](/extension/extension-save-folder)
- [Confira sessões ativas](/account/sessions)
