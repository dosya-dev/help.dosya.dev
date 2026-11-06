---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva um popup da extensão que não abre",
  "summary": "Recupere com segurança o popup Save to dosya usando verificações de ativação específicas do navegador e proteja as capturas locais cujo envio ainda não terminou.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx, apps/extension/src/lib/auth/sign-in.ts. O comportamento de “Resolva um popup da extensão que não abre” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "extensão popup não abre",
    "soluções de problemas da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Um popup que não chega a aparecer não pode mostrar um diagnóstico do dosya. Confira primeiro a versão da extensão para o navegador e o perfil. Proteja as capturas locais inacabadas antes de redefinir a extensão.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Quatro painéis: confirmar o perfil do navegador, ativar e fixar a extensão, aplicar os requisitos do Safari e proteger as capturas na fila antes de redefinir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupere o popup pelos controles específicos do navegador. Registre o contexto antes de qualquer redefinição que remova capturas locais. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Confirme que o perfil ativo do navegador contém **Save to dosya** versão 0.1.3, instalada pela página publicada para Chrome, Edge, Firefox ou Safari.
2. No Chrome, abra o menu de extensões da barra de ferramentas, ative a extensão e fixe-a. No Edge, ative em Extensions e fixe o ícone na barra.
3. No Firefox, use a versão 140 ou posterior, ative a extensão e fixe-a. Chrome e Edge não têm versão mínima declarada localmente.
4. No Safari, use macOS 13 ou posterior. Abra uma vez o app instalado que contém a extensão e ative **Save to dosya** em Safari Settings → Extensions.
5. Volte a uma aba comum e selecione o ícone na barra de ferramentas. A versão correta abre o popup configurado com dimensões de 360 × 560 com **Save to dosya** no topo.
6. Se ainda não aparecer, registre o navegador, a versão e o perfil antes de desativar ou reinstalar. Evite redefinir enquanto o indicador ou o popup anterior indicar envios inacabados.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de conexão do dosya após a extensão do navegador conseguir abrir o fluxo de login." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Chegar à página de conexão comprova que a extensão instalada consegue abrir o fluxo de autorização compatível. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A ação da barra de ferramentas abre o popup no perfil desejado. A ativação no navegador ou os requisitos da plataforma explicam as falhas sem inventar um erro interno de um popup que não pôde aparecer.

Sair da conta apaga linhas locais na fila e dados das capturas. Arquivos já concluídos no dosya continuam disponíveis no app web.

## Guias relacionados

- [Reconecte a extensão do navegador](/extension/extension-reconnect)
- [Confira as permissões da extensão](/extension/extension-permissions)
