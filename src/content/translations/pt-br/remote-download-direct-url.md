---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "pt-br",
  "revision": 1,
  "title": "Distinguir uma URL direta de arquivo de uma página de compartilhamento",
  "summary": "Teste com segurança se uma URL HTTPS retorna bytes de arquivo com tamanho confiável, em vez de página HTML de compartilhamento, tela de login ou cadeia bloqueada de redirecionamentos.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Distinguir uma URL direta de arquivo de uma página de compartilhamento” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/ssrf-guard.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download por URL direta",
    "detalhes de falha no download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
O formulário de **Download remoto** exige uma URL que retorne bytes de arquivo diretamente. O dosya faz a verificação inicial com `GET` e `Range: bytes=0-0`. Respostas HTML e XHTML são tratadas como páginas de compartilhamento mesmo que o navegador mostre um botão de download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para distinguir URL direta de arquivo de página de compartilhamento: abra a URL candidata sem cookies do provedor e confirme o retorno de bytes de arquivo. Confira cada redirecionamento, exija HTTPS público e porta 443. Confira os cabeçalhos de tamanho da resposta final, exija total em Content-Range ou Content-Length. Compare nome e tamanho na fila com o arquivo do provedor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como distinguir URL direta de arquivo de página de compartilhamento: de “Abra a URL candidata sem cookies do provedor e confirme o retorno de bytes de arquivo.”, passa por “Confira cada redirecionamento, exija HTTPS público e porta 443.” e “Confira os cabeçalhos de tamanho da resposta final, exija total em Content-Range ou Content-Length.” e termina em “Compare nome e tamanho na fila com o arquivo do provedor.”. <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use uma URL HTTPS pública autorizada na porta 443. A origem precisa funcionar sem sua sessão no navegador, pois o dosya não encaminha cookies, estado de login interativo ou cabeçalhos de requisição personalizados.

Uma resposta utilizável informa um tamanho total positivo em `Content-Range`, se for uma resposta `206`, ou em um valor numérico de `Content-Length` nos demais casos. O dosya segue no máximo cinco redirecionamentos e verifica o endereço público a cada etapa.

## Etapas

1. Abra o link candidato numa janela privada do navegador, sem estar conectado ao provedor.
2. Recuse páginas que peçam login, mostrem controles de compartilhamento ou retornem HTML no lugar dos bytes do arquivo.
3. Confira o endereço HTTPS final após os redirecionamentos. Ele não deve usar nome de host local, IP privado nem porta diferente de 443.
4. Confirme que a resposta informa um tamanho positivo em bytes. Não é possível reservar um download por URL para um fluxo em blocos sem tamanho total.
5. Cole a URL direta final em **Integrações → Download remoto**, escolha o destino e selecione **Baixar arquivo**.
6. Exija **Download iniciado** e compare o nome do arquivo e o total de bytes na fila com o arquivo do provedor antes de sair da página.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para distinguir URL direta de arquivo de página de compartilhamento: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para distinguir URL direta de arquivo de página de compartilhamento: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A verificação inicial aceita a resposta, obtém o nome do arquivo de `Content-Disposition` ou da URL final e cria uma tarefa com total de bytes conhecido. O nome armazenado passa por normalização e fica limitado a 200 caracteres.

**Não é um link direto de arquivo** indica que a origem retornou HTML. **A origem retornou HTTP N** indica que a resposta final usou um código de erro HTTP. Gere uma URL de download do provedor em vez de reutilizar sua página de compartilhamento.

## Guias relacionados

- [Resolver problemas de download por URL](/integrations/remote-download-errors)
- [Iniciar um download por URL](/integrations/remote-download-start)
