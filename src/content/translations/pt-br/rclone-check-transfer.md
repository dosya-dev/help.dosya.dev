---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar uma transferência rclone com somas de verificação",
  "summary": "Compare os bytes baixados após uma transferência WebDAV com rclone, registre caminhos ausentes ou diferentes e considere a saída sem erros apenas uma das verificações.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts e apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts. Os comandos não foram executados no armazenamento de produção.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "conferir transferência rclone",
    "fluxos avançados com rclone",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
Um resumo de cópia bem-sucedida não compara bytes. No fluxo WebDAV do dosya lançado, use outro destino local e `rclone check --download` para que o módulo de acesso genérico `other` leia o conteúdo, em vez de presumir um hash remoto compatível.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas: preservar os dois caminhos, comparar bytes baixados, registrar o status das divergências e verificar um arquivo baixado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em quatro etapas: preservar os dois caminhos, comparar bytes baixados, registrar o status das divergências e verificar um arquivo baixado. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Salve a origem e o destino exatos da transferência concluída. Registre se uma conexão remota comum precisa do prefixo `All/` ou se uma conexão restrita a uma pasta expõe a pasta diretamente.
2. Liste as duas árvores recursivamente e guarde a saída antes de conferir: `rclone lsf ./sample-source --recursive` e `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Execute uma comparação sem gravação: `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. Adicione `--one-way` só quando forem esperados arquivos exclusivos do destino que não devem contar como erros. Não use essa opção para ocultar arquivos da origem ausentes no destino.
5. Leia cada caminho ausente, diferente ou ilegível. Capture imediatamente o status do processo com `echo $?` ou `$LASTEXITCODE` no PowerShell.
6. Confira um arquivo baixado antes de remover sua origem local. A verificação `--download` relê bytes remotos e consome a cota.

O WebDAV do dosya pode expor datas, ETags e uma propriedade SHA-256 armazenada, mas o módulo de acesso genérico `other` não garante uma comparação completa de hashes compatíveis. A comparação explícita por download não modifica nenhuma das árvores.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referência de “Verificar transferência rclone com somas de verificação”: página de visão geral do rclone dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Verificar uma transferência rclone com somas de verificação”: página de visão geral do rclone dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A verificação só termina sem erros quando cada caminho exigido da origem tem bytes correspondentes no destino. Itens esperados exclusivos do destino só são ignorados se `--one-way` foi selecionado deliberadamente. Todas as divergências ficam registradas para correção.

Falhas HTTP `401`, `403`, `404`, `423` e `429` são falhas de verificação e não confirmam conteúdo igual. Resolva falhas de credencial, permissão, caminho ou bloqueio, ou respeite Retry-After antes de conferir de novo.

## Guias relacionados

- [Copiar com rclone](/integrations/rclone)
- [Baixar com rclone](/integrations/rclone-download)
