---
{
  "articleId": "hc-extension-permissions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda as permissões do navegador para Save to dosya",
  "summary": "Confira o acesso da extensão à conta, as permissões próprias do navegador e a solicitação de imagem por site antes de decidir o que permitir.",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com apps/extension/wxt.config.ts, src/lib/manifest-hooks.ts, permissions.ts, popup/components/PermissionBanner.tsx e apps/web/src/pages/connect/extension.tsx: permissões de instalação, acesso opcional por origem e limites do consentimento. Só evidências do repositório local. Nenhuma requisição à produção foi feita. Conferência pontual do código em 2026-10-23: apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx passa toda a lista patterns exibida a requestOrigins de apps/extension/src/lib/permissions.ts. Allow solicita todas as origens exibidas juntas. Not now remove toda essa lista armazenada. Nenhuma solicitação de permissão em produção foi feita. Conferência visual pontual em 2026-10-23: inspecionada a imagem existente extension-permissions-workflow-map-2026-10-14.webp. Só o texto alternativo e a legenda foram alinhados aos quatro painéis reais: gerenciador, acesso a sites, correspondência com recursos e resultado salvo. A imagem não foi alterada.",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "permissões de Save to dosya",
    "acesso a sites pela extensão do navegador",
    "permissão activeTab",
    "permissão opcional de host",
    "privacidade da extensão"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosya usa três tipos distintos de acesso: recursos do navegador necessários à extensão, consentimento da conta no dosya e acesso opcional ao host de uma imagem quando o site bloqueia o salvamento. Confira cada um, pois aprovar um não concede silenciosamente os outros dois.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="Quatro painéis: abrir o gerenciador de extensões do navegador, conferir acesso a sites e permissões antes de ativar, relacioná-las aos recursos de captura desejados e reabrir a tela para confirmar as configurações salvas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra o gerenciador de extensões do navegador, confira acesso a sites e permissões antes de ativar, relacione as permissões aos recursos de captura que pretende usar e reabra a tela para confirmar o resultado salvo. <a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Recursos do navegador na extensão publicada

O manifesto solicita estes recursos para funções específicas do produto:

| Permissão do navegador | Por que Save to dosya a usa |
| --- | --- |
| **activeTab** e **scripting** | Ler um trecho selecionado ou capturar a área visível após você acionar a extensão na aba ativa. |
| **contextMenus** | Adicionar comandos para salvar imagem, texto selecionado ou captura de tela da área visível. |
| **storage** e **unlimitedStorage** | Guardar autorização, preferências de destino, dados capturados e fila de novas tentativas no navegador. |
| **identity** | Concluir a transferência protegida de autorização do dosya onde o navegador oferece essa API. |
| **notifications** | Informar salvamentos concluídos e falhas nas plataformas com notificações para extensões. |
| **alarms** | Conferir envios na fila a cada minuto e fazer limpeza a cada hora. |
| **offscreen** | Permitir envios no Chromium fora do popup. O Firefox envia diretamente em segundo plano, e o Safari usa sua alternativa compatível. |

As origens de rede obrigatórias são `https://api.dosya.dev/*` e `https://app.dosya.dev/*`. O pacote da loja remove o acesso geral a sites das permissões de host na instalação. O acesso a outras origens `http` ou `https` é opcional e solicitado só para o host afetado quando não é possível buscar a imagem de outra forma.

A versão para Firefox exige Firefox 140 ou posterior. A declaração na loja identifica informações de autenticação e conteúdo de sites, pois a extensão guarda o token da sessão e envia só o conteúdo da página que você escolhe salvar.

## O que o consentimento da conta permite

Selecionar **Sign in with dosya** abre uma página da conta chamada **Conectar a extensão Salvar no dosya ao [browser]**. O botão **Permitir** cria uma sessão da extensão que pode:

- salvar arquivos em pastas às quais você tem acesso
- criar pastas quando sua função no espaço de trabalho permite
- criar um link de compartilhamento para um arquivo salvo pela extensão

Essa conexão com escopo limitado não pode excluir, renomear ou mover arquivos, mudar configurações da conta, gerenciar membros da equipe nem controlar cobranças. Revogue depois a sessão do navegador em **Perfil → Sessões** se essa instalação não deva mais se conectar.

## Quando aparece uma solicitação específica de site

Salvar texto selecionado e fazer captura de tela da área visível usam a autorização da aba ativa criada pelo clique ou atalho. Não precisam de acesso permanente a todos os sites.

Uma imagem pode estar em uma origem diferente da página que a exibe. Se a requisição em segundo plano e a alternativa na página atual forem bloqueadas, a linha com falha é mantida. O popup lista todos os hosts de imagens bloqueadas armazenados, separados por vírgulas, nesta mensagem:

> Aviso: A site blocked saving an image. Allow dosya to read images from [hosts]?

Confira todos os hosts exibidos antes de escolher **Allow**. A ação solicita todos os padrões de origem HTTP(S) exibidos em uma única solicitação de permissão do navegador. Depois, tenta de novo automaticamente as linhas bloqueadas cujas origens de imagem correspondem à lista aprovada. **Not now** dispensa toda a lista armazenada e mantém as linhas com falha para uma nova tentativa deliberada. Acesso às origens exibidas não autoriza domínios sem relação com elas.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup conectado da extensão com botões de captura de tela e seleção que usam acesso à aba ativa. A dica do botão direito inicia o salvamento de imagens." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>As duas ações do popup funcionam na aba que você ativa de propósito. O comando de imagem é separado e pode solicitar acesso restrito ao host. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: confira o acesso atual

1. Abra o gerenciador de extensões do navegador e selecione **Save to dosya**.
2. Confira a seção de permissões ou acesso a sites. A redação varia por navegador, mas todo site liberado manualmente deve corresponder a um host de imagem que reconheça.
3. Compare as duas origens obrigatórias do serviço do dosya com as origens opcionais de sites.
4. Abra **Perfil → Sessões** no dosya e confirme que a sessão da extensão pertence a esta instalação no navegador.

Remova o acesso de um site opcional quando não precisar mais dele. Uma imagem futura desse host pode falhar de novo e oferecer outra opção **Allow**. Remover as duas origens do serviço do dosya impede o login e os envios. Reconectar não funciona até o navegador liberá-las de novo.

## Resultado esperado

O navegador mantém acesso às origens do app e da API do dosya. Toda outra origem liberada tem um propósito conhecido de salvar imagens. A sessão da conta continua limitada a salvar, criar pastas e compartilhar um arquivo por vez.

## Resolva falhas de permissão

**O popup diz dosya needs permission to reach api.dosya.dev to save files.** Aceite a solicitação do navegador para as duas origens oficiais do dosya e pressione **Sign in with dosya** de novo.

**Uma captura informa This page cannot be captured.** Use uma aba de site comum. Configurações do navegador, páginas de lojas de extensões, URLs internas e alguns documentos protegidos não permitem injetar scripts da extensão nem capturar a aba visível.

**O aviso de imagem volta após Allow.** Confirme que o host indicado ainda fornece a imagem e que o navegador registrou a permissão do site. A página pode carregar a imagem de outro host CDN. Uma origem alterada pode exigir outra decisão.

**Um arquivo chega ao dosya, mas não é possível criar pastas.** O acesso pelo navegador funciona. Falta a permissão **Criar pastas** na função do espaço de trabalho. Peça a um administrador para criar a pasta ou ajustar a função.

## Guias relacionados

- [Instale e conecte Save to dosya](/extension/install-and-connect)
- [Resolva uma permissão de página negada](/extension/extension-page-permission-denied)
- [Confira as sessões ativas](/account/sessions)
