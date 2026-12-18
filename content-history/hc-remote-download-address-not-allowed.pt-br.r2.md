---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "pt-br",
  "revision": 2,
  "title": "Entender o erro Endereço não permitido no download por URL",
  "summary": "Troque um endereço local, privado, sem HTTPS ou com redirecionamento bloqueado por uma URL HTTPS pública de arquivo e confirme que o dosya aceita a nova tarefa de download.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisão local de “Entender o erro Endereço não permitido no download por URL” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/ssrf-guard.ts`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/pages/api/remote-downloads/index.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito. Revisado em 2026-12-18 para os limites de download por URL baseados no plano, em apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download por URL endereço não permitido",
    "detalhes de falha no download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
O dosya só aceita origens HTTPS públicas para downloads no servidor. A proteção de endereços recusa entradas inseguras antes de criar uma tarefa. Assim, a falha aparece no aviso temporário **Não foi possível iniciar o download** como **This address isn’t allowed**, sem criar um item com falha na tabela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas do erro Address not allowed no download por URL: confira a URL recusada e os redirecionamentos, anote esquema, host, porta e endereço final. Remova destinos locais e privados, exija HTTPS público na porta 443. Envie uma vez a URL pública do arquivo, escolha Fetch file e aguarde o aviso temporário. Exija Download started como comprovante e confira uma nova linha Queued." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como entender o erro Address not allowed no download por URL: de “Confira a URL recusada e os redirecionamentos, anote esquema, host, porta e endereço final.”, passa por “Remova destinos locais e privados, exija HTTPS público na porta 443.” e “Envie uma vez a URL pública do arquivo, escolha Fetch file e aguarde o aviso temporário.” e termina em “Exija Download started como comprovante e confira uma nova linha Queued.”. <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Integrações → Download remoto** no espaço de trabalho desejado. Você precisa ser membro e ter uma função com permissão para adicionar arquivos. Obtenha uma URL de origem cujo conteúdo o proprietário autorize o servidor do dosya a baixar.

A proteção recusa esquemas sem HTTPS, portas explícitas diferentes de `443` e hosts `localhost`, `.local` ou `.internal`. Em IPv4, bloqueia loopback, endereços privados, de enlace local, NAT da operadora, a origem do próprio dosya e a faixa multicast e reservada `224.0.0.0/3`. Em IPv6, bloqueia `::`, `::1`, `fc00::/7`, `fe80::/10` e formas mapeadas ou compatíveis com IPv4 cujo endereço IPv4 embutido esteja bloqueado. As respostas DNS também são verificadas, e cada redirecionamento é conferido de novo. São permitidos cinco redirecionamentos.

## Etapas

1. Copie o endereço recusado para uma anotação privada e identifique esquema, nome do host, porta opcional e destino do redirecionamento, sem expor tokens embutidos.
2. Troque `http://` por uma URL de download `https://` real, emitida pelo provedor. Só mudar o texto não ajuda se o endpoint HTTPS ainda resolver para um endereço bloqueado.
3. Remova portas diferentes de 443 e evite nomes de máquinas locais, endereços de roteadores, endpoints privados na nuvem ou URLs que redirecionem para uma rede interna.
4. Teste a substituição numa janela privada do navegador e exija uma resposta pública de arquivo sem VPN, DNS local, cookies ou login interativo.
5. Cole a substituição no campo de **Download remoto**, mantenha o destino desejado selecionado e escolha **Baixar arquivo** uma vez.
6. Exija o aviso temporário **Download iniciado** e uma nova linha **Queued**. Se a recusa se repetir, confira cada redirecionamento em vez de reenviar a URL original repetidamente.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para entender o erro Address not allowed no download por URL: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para entender o erro Address not allowed no download por URL: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O dosya aceita a origem HTTPS pública e cria uma tarefa na fila. Você pode fechar o navegador após o aviso temporário de sucesso, pois a transferência roda nos servidores do dosya.

Uma falha de consulta DNS aparece como **Couldn’t reach that URL**. Já uma URL pública que redireciona para um destino privado continua sendo recusada como endereço inseguro. Uma tentativa bloqueada não ocupa vaga de tarefa ativa nem entra em nenhuma contagem de downloads por URL das últimas 24 horas, pois nenhuma tarefa foi inserida.

## Guias relacionados

- [Resolver problemas de download por URL](/integrations/remote-download-errors)
- [Iniciar um download por URL](/integrations/remote-download-start)
