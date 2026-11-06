---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas com arquivos sem prévia no dosya",
  "summary": "Use as opções Abrir como texto e Baixar em uma prévia incompatível, entenda a legibilidade de dados binários e preserve o original intacto na nuvem.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts e apps/api/src/pages/api/files/[id]/download.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "download de arquivo sem prévia",
    "prévias de documentos e dados",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Quando nenhum visualizador específico atende ao arquivo, o dosya mostra a extensão e informa **Não há prévia para este tipo de arquivo. Você pode abri-lo como texto simples, mas o conteúdo binário aparecerá ilegível.**

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para arquivo sem prévia: conferir os dados, interpretar texto binário ilegível, validar um download desconhecido e abrir a cópia intacta em um app compatível." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para arquivo sem prévia: confira os dados do arquivo, interprete corretamente o texto binário ilegível, valide um download desconhecido e abra a cópia intacta em um app compatível. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Abrir como texto** é uma opção de diagnóstico que você escolhe usar. Ela não converte o arquivo. O visualizador de texto recusa conteúdo acima de 2 MB e normalmente avisa se os bytes parecem binários. Ao escolher essa ação, você aceita que a saída binária possa ser ilegível. **Baixar** mantém os bytes armazenados intactos, se o modo de bloqueio e as permissões permitirem.

## Passo a passo

1. Confira o nome do arquivo, a extensão, o tipo MIME e a versão selecionada no painel de detalhes.
2. Escolha **Abrir como texto** só se o formato puder conter texto legível ou se a intenção for examinar os dados brutos para diagnóstico.
3. Na exibição de texto da prévia incompatível, não interprete caracteres binários ilegíveis como corrupção na origem.
4. Escolha **Baixar** para obter o original intacto para seu app nativo.
5. Faça uma varredura ou valide o arquivo baixado conforme as exigências da sua organização antes de abrir um executável ou arquivo compactado desconhecido.
6. Abra a cópia em um app compatível e confira o conteúdo. Mantenha o arquivo de origem na nuvem intacto até confirmar o formato.

Desbloqueie arquivos com bloqueio completo antes de ler seus bytes. Um arquivo em modo só visualização pode ser visto apenas pelos caminhos de exibição direta permitidos e pode não permitir download como anexo. Se nenhuma ação aparecer, confira o estado de bloqueio e seu acesso, em vez de renomear a extensão.

## Resultado esperado

O arquivo sem prévia é examinado conscientemente como texto ou baixado byte por byte para um app compatível. Nenhuma tentativa de prévia reescreve o original nem promete que dados binários serão legíveis.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Examine um arquivo compactado](/files/archive-preview)
