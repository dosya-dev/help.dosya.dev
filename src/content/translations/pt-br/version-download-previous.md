---
{
  "articleId": "hc-version-download-previous",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar uma versão anterior de um arquivo",
  "summary": "Baixe uma revisão antiga pelo painel de detalhes de Arquivos, confira metadados e bytes locais e evite o link no cabeçalho do visualizador, que baixa a versão Atual.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx e apps/api/src/pages/api/files/[id]/download.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "baixar versão anterior",
    "operações no histórico de versões",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Selecionar a linha de um arquivo abre um painel de detalhes cuja seção **Versões** tem um ícone de download para cada revisão. Esse é o caminho visível disponível para baixar bytes antigos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: selecionar arquivo, localizar a linha em Versions, baixar uma revisão antiga permitida e verificar a cópia local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa segue o controle de download de versões antigas para um arquivo sem bloqueio completo. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, clique uma vez na linha desejada para abrir os detalhes. Confirme o nome do arquivo, o selo da versão atual, a pasta e a prévia antes de baixar algo.
2. Localize **Versões** nesse painel. Cada linha mostra `vN`, tamanho, autor do envio ou **Desconhecido**, tempo relativo e ícone de download. A linha atual aparece em verde.
3. Para um arquivo sem `full_lock`, escolha o ícone de download na linha antiga desejada. O link inclui `?version=N`, solicitando essa linha em vez do arquivo atual.
4. Mantenha a aba aberta enquanto o dosya verifica participação, acesso a Arquivos, restrição à pasta, permissão de download, ocultação ou bloqueios ancestrais e modo de bloqueio do arquivo. O link por linha não inclui o token de desbloqueio `ut`. Assim, o download antigo com `full_lock` falha mesmo após desbloquear a prévia.
5. Salve a resposta com um nome local distinto. O servidor usa o nome do arquivo na nuvem. Acrescente um sufixo como `-v2` localmente para não substituir outro download.
6. Compare o tamanho local em bytes com a linha escolhida e abra o arquivo em um app confiável. Se a API retornar `Version not found`, atualize o painel e confirme que a revisão ainda existe.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Painel Versions do arquivo com v3 Latest e linhas antigas v2 e v1 selecionáveis." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>A captura mostra as linhas numeradas do histórico usadas para escolher a revisão antiga desejada. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Atenção ao cabeçalho do visualizador.** A prévia no visualizador completo também permite selecionar uma linha antiga e inspecionar seus bytes brutos, mas o link **Baixar** do cabeçalho não tem parâmetro de versão e busca a versão Atual. Para baixar uma versão antiga, use o ícone da linha no painel de detalhes de Arquivos.

**Limitação do bloqueio completo.** Se tiver autorização para gerenciar a proteção, remova ou mude o bloqueio completo do arquivo, baixe a versão antiga desejada e restaure a proteção pretendida depois. Sem essa permissão, a interface atual do navegador não oferece link para baixar versões antigas que inclua o token de desbloqueio.

**O que muda.** O download conta os bytes da revisão selecionada na cota de saída de dados aplicável. Ele não restaura a revisão, não cria versão nem altera o arquivo na nuvem.

## Resultado esperado

Para um arquivo apto ao download, a cópia local salva tem o conteúdo e o tamanho da linha antiga escolhida. O registro na nuvem continua na versão Atual existente, com o histórico inalterado. Um arquivo com bloqueio completo continua bloqueado até um usuário autorizado mudar sua proteção.

## Guias relacionados

- [Revisar o histórico de versões antes de baixar](/files/version-history)
- [Encontrar os metadados do arquivo necessários à verificação](/files/file-details)
