---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de um link para o app no computador",
  "summary": "Diagnostique links de autenticação e de pastas de sincronização do dosya no macOS, Windows e Linux, rejeitando destinos incompatíveis, vencidos ou inseguros.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh e apps/desktop/tests/e2e/deep-link-protocol.spec.ts. Retornos de autenticação OAuth e registro do protocolo no sistema operacional não foram testados em produção.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "computador resolver problema de link para o app",
    "navegação e notificações no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Use os links canônicos `dosya://auth/callback` para autenticação e `dosya://sync?path=…` para uma pasta local de sincronização. Destinos incompatíveis não têm alternativa pelo navegador. Identifique primeiro qual link falhou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Quatro painéis: classifique o link para o app, repita a entrega ao app instalado pelo sistema, reinicie a autenticação com retorno vencido e valide um caminho absoluto seguro de sincronização." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Distinga a entrega pelo protocolo, o estado de autenticação de uso único e a validação rigorosa do caminho de sincronização. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Mantenha o link completo privado, pois um retorno de autenticação pode conter um token.
- Confirme que o dosya está instalado. É preciso fazer login para sincronizar. O retorno de autenticação faz parte do próprio processo de entrada.

## Etapas

1. Compare o link com os formatos canônicos `dosya://auth/callback?token=…&state=…` e `dosya://sync?path=…`. O cliente trata destinos de autenticação e sincronização. Use esses formatos documentados ao criar ou tentar um link novamente.
2. Se nada abrir, inicie o dosya uma vez e tente de novo. Versões empacotadas registram o esquema. O Windows também repara o registro do cliente de protocolo ao iniciar. O macOS usa `open-url`. O Windows e o Linux recebem argumentos de URL.
3. Para um retorno de autenticação, reinicie o fluxo de login em vez de repetir uma URL antiga. O retorno exige o `state` pendente de uso único. Se esse valor estiver ausente ou divergente, o retorno é recusado.
4. Após um retorno válido, confirme que o cliente chega ao painel autenticado. O cookie de sessão resultante é definido para 30 dias. Não cole o token do retorno em um relato.
5. Para um link de sincronização, confirme que `path` indica um diretório absoluto existente. O valor decodificado deve ter até 1.000 caracteres, sem caracteres de controle, NUL ou segmentos `..`.
6. Tente de novo o link validado e confirme que o dosya abre `/sync?localPath=…`. Links recebidos quando o app é iniciado do zero aguardam o processo da interface ficar pronto. Destinos incompatíveis ou malformados não têm redirecionamento alternativo ao navegador.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Visão geral do dosya no computador após um retorno de autenticação válido ou antes de abrir um link compatível de pasta de sincronização." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Verifique um link personalizado compatível pelo estado autenticado resultante no app, não pela aba do navegador. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um retorno de autenticação válido conclui o login pendente. Um link de sincronização válido abre a página Sincronização com o diretório local verificado. A codificação repetida do caminho é decodificada no máximo cinco vezes antes da recusa.

Se o sistema abrir outro programa ou não fizer nada após o dosya ter iniciado uma vez, repare ou reinstale o cliente empacotado para esse sistema. Não há um fluxo de recuperação “abrir no navegador” dentro do app.

## Guias relacionados

- [Use a bandeja do sistema no computador](/desktop/desktop-system-tray)
- [Busque atualizações no computador](/desktop/desktop-check-updates)
