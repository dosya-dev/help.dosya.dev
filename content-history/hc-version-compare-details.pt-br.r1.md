---
{
  "articleId": "hc-version-compare-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comparar entradas no histórico de versões de um arquivo",
  "summary": "Compare número da versão, estado Atual, data e hora exatas, tamanho, autor do envio e bytes da prévia antes de restaurar. Entenda quais campos o histórico não mostra.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts e apps/api/src/pages/api/files/[id]/versions/restore.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código-fonte em 2026-10-23: conferidos o bloqueio herdado de pasta ancestral e a ausência de bloqueio separado dos metadados pelo bloqueio do próprio arquivo em apps/api/src/pages/api/files/[id]/versions.ts e versions.folder-lock.unit.test.ts. Metadados do histórico distinguidos do acesso aos bytes. Data da revisão original do artigo completo mantida. Nenhuma ação em produção.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "detalhes para comparar versões",
    "operações no histórico de versões",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
A aba **Versões** do visualizador lista primeiro as versões mais recentes. Cada linha mostra número da versão, tamanho em bytes, data e hora locais e autor do envio, quando disponível. Só a linha atual, no topo, tem **Atual**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: abrir Versions, comparar linhas numeradas, ver prévia de revisão antiga e voltar a Latest sem restaurar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho de comparação usa os metadados e controles de prévia presentes no painel de detalhes atual. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra a prévia do arquivo e confira se os detalhes estão visíveis. Em uma tela com a largura de um celular, abra o painel de detalhes pela parte inferior.
2. Escolha **Versões**. A contagem inclui a primeira versão implícita, mesmo que um arquivo nunca alterado não tenha linha histórica no banco de dados.
3. Compare `vN`, tamanho, data, hora e autor do envio. O painel não mostra resumo de alterações, soma de verificação, nome por revisão ou diferenças lado a lado.
4. Selecione uma linha antiga para ver a prévia dos bytes. Use ↑ e ↓ quando houver várias versões. A linha selecionada fica destacada.
5. Compare o conteúdo da prévia com **Atual**. Comentários podem estar associados a uma versão, mas a linha da versão não resume esses comentários.
6. Volte à linha **Atual** no topo se só precisava comparar. Escolha **Restaurar** apenas para criar uma nova versão atual com os bytes antigos.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Detalhes Versions de meeting-notes.txt, com v3 Latest, linhas v2 e v1, tamanhos, datas e horas, autor do envio e botões Restore." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>A captura do painel de detalhes mostra todos os campos disponíveis para escolher entre três revisões. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Regras de acesso.** Listar o histórico exige participação no espaço de trabalho, acesso à página Arquivos, alcance à pasta e visibilidade. Uma pasta ancestral com bloqueio completo impede o histórico até ser desbloqueada para quem o solicita. A rota de listagem de versões não bloqueia metadados separadamente pelo bloqueio completo do próprio arquivo. A prévia e o download dos bytes ainda seguem as regras de acesso aos bytes.

## Resultado esperado

Você identifica a revisão desejada pelo número, pela data e hora, pelo tamanho, pelo autor do envio e pelo conteúdo da prévia. A versão Atual fica inalterada até uma restauração deliberada.

## Guias relacionados

- [Usar o fluxo de trabalho completo do histórico de versões](/files/version-history)
- [Inspecionar os metadados do arquivo atual](/files/file-details)
