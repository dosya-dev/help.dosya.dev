---
{
  "articleId": "hc-version-vs-copy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Distinguir uma versão de uma cópia de arquivo",
  "summary": "Distinga uma nova versão de um registro copiado pelo ID do arquivo, caminho da pasta, histórico independente, autor do envio, origem e edições posteriores.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts e apps/api/src/pages/api/files/[id]/copy.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "versão ou cópia",
    "operações no histórico de versões",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Uma versão pertence a um ID de arquivo e a um histórico de Versões. **Copiar** cria outro registro, com ID próprio e um histórico que evolui de forma independente, mesmo que ambos tenham bytes e nomes idênticos no início.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema para localizar dois registros de mesmo nome, comparar detalhes e históricos de versões e identificar a cópia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa usa a identidade duradoura do registro, além do nome do arquivo. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Localize os dois registros candidatos. Anote a pasta ou o grupo de cada um e abra-os separadamente para o nome repetido não confundir a investigação.
2. Compare os IDs pela URL do arquivo ou pela área de informações. IDs diferentes comprovam registros separados. Linhas de versões nunca mudam o ID do arquivo ao qual pertencem.
3. Abra **Versões** em cada registro. Enviar uma substituição acrescenta uma versão a um histórico, enquanto a cópia começa e evolui de forma independente.
4. Compare **Criado em**, **Alterado em**, **Enviado por** e **Origem** como evidências de apoio. A cópia preserva internamente as datas e horas da origem e o hash do conteúdo, mas registra o cliente e o autor da cópia no novo registro.
5. Faça um teste inofensivo só se necessário: envie uma substituição bem pequena à cópia que você sabe ser descartável e confirme que só a contagem de Versões dela muda.
6. Remova o registro de teste ou restaure os bytes anteriores após identificar os registros. Não exclua nenhum candidato permanentemente até ter certeza de seu ID e histórico.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Painel Versions de um ID de arquivo, com um só histórico de três linhas, de v1 a v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Cada linha deste painel de detalhes pertence a um registro de arquivo. Uma cópia tem outro painel e outro ID de arquivo. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Mover é outra operação.** Mover muda só a referência de pasta do mesmo registro de arquivo. Seu ID e histórico de versões são mantidos. Copiar cria outro registro. Enviar uma nova versão acrescenta bytes ao registro existente.

## Resultado esperado

Você identifica qual registro continua o histórico original e qual é a cópia independente pelos IDs e históricos de versões, sem depender de nomes ou bytes iguais.

## Guias relacionados

- [Inspecionar o histórico completo de versões de um arquivo](/files/version-history)
- [Ler os detalhes de identidade e caminho](/files/file-details)
