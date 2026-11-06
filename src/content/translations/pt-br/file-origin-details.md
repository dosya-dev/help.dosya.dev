---
{
  "articleId": "hc-file-origin-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir de onde veio um arquivo",
  "summary": "Interprete Origem, quem enviou, datas, região e metadados da origem e da conta de importação. Entenda como copiar muda o evento de criação registrado.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx e apps/api/src/pages/api/files/[id]/copy.ts em 2026-10-14. Os metadados em produção não foram consultados.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "detalhes da origem do arquivo",
    "detalhes e cópia de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Origem** identifica o cliente ou protocolo que criou o registro atual do arquivo. É um metadado operacional útil, mas não é uma cadeia de custódia permanente nem a pasta anterior do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro em quatro etapas: abrir Details do arquivo, conferir origem, quem enviou e metadados de criação e verificar se a origem corresponde ao caminho de entrada esperado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa adaptado ao tema mostra os campos de metadados usados para investigar como um arquivo entrou no dosya. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Rótulos disponíveis.** A aba **Detalhes** do visualizador sempre mostra **Tamanho**, **Tipo**, **Região**, **Enviado por**, **Criado em** e **Alterado em**. **Origem** só aparece se o registro tiver um valor armazenado. **Sincronizado** só aparece em arquivos sincronizados. O painel de detalhes de Arquivos também pode mostrar **Origem** e **Conta** específicos da importação. **Informações** inclui detalhes do local e da versão, mas não exibe o campo geral Origem.

## Etapas

1. Abra a prévia do arquivo e escolha **Detalhes**. Confira o nome e o ID do arquivo para não analisar uma cópia com nome parecido.
2. Leia **Origem**, se aparecer, junto com **Enviado por**, **Criado em** e **Alterado em**. O dosya converte os valores armazenados em **Web**, **App para computador**, **Celular**, **CLI**, **WebDAV**, **S3**, **FTP** ou **Importação**. A prévia omite a linha quando não há origem armazenada. Um valor desconhecido não vazio mostra `-`, assim como um valor ausente ou desconhecido na coluna Origem da tabela de Arquivos.
3. Para um item importado, abra o painel de detalhes de Arquivos e compare **Origem** e **Conta**. Esses campos identificam a conexão de importação e são separados do rótulo geral de origem.
4. Use **Região** e **Sincronizado** apenas para conferir as informações correspondentes. Eles não revelam a pasta anterior nem a pessoa que criou originalmente os bytes fora do dosya.
5. Se o item foi copiado, a cópia deve mostrar em Origem o cliente usado para copiar e, em quem enviou, o autor atual da ação, mesmo que datas e horas da origem e o hash do conteúdo tenham sido preservados internamente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png no visualizador de imagens, com Details de tamanho, tipo, região, quem enviou, criação, alteração e Origin: Web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra o painel exato de metadados usado para interpretar a origem da entrada de um arquivo e os detalhes do registro atual. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Não deduza uma procedência sem comprovação.** Origem não identifica quem enviou um compartilhamento, não prova a propriedade do conteúdo, não preserva cada etapa da transferência nem registra o histórico de movimentações. Mover um arquivo muda apenas sua referência de pasta e mantém a origem. Copiar cria um registro novo e, portanto, um novo evento de entrada.

**Se o campo não aparecer ou mostrar um traço.** Uma linha ausente na prévia significa que o registro não tem origem armazenada. Um traço na tabela de Arquivos pode significar valor ausente ou desconhecido no mapeamento atual de rótulos. Para investigar melhor, use **Origem** e **Conta** da importação, quem enviou, datas e horas, evidências de auditoria ou registros do cliente de origem.

## Resultado esperado

Você identifica a categoria de cliente compatível que criou este registro de arquivo e a distingue de quem enviou, da conexão de importação, da região de armazenamento, do estado de sincronização e do histórico de pastas.

## Guias relacionados

- [Abrir a prévia para conferir todos os detalhes do arquivo](/files/preview-files)
- [Organizar um arquivo sem mudar seu registro de origem](/files/organize-files)
