---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpar a seleção após uma ação em lote",
  "summary": "Limpe as seleções de arquivos e pastas na web, saiba quais ações em lote concluídas as limpam automaticamente e evite levar IDs antigos para outra visualização.",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/lib/bulk-run.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "limpar seleção após uma ação",
    "operações de seleção de vários arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
A página Arquivos na web guarda separadamente os arquivos e as pastas selecionados, mas a barra de ações em lote mostra a contagem total. Use **Limpar** para sair do modo de seleção sem iniciar outra ação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para limpar a seleção: confira a contagem total, pressione Clear, saia do contexto anterior e verifique se a próxima seleção inofensiva começa em um." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para limpar a seleção: confira a contagem total, pressione Clear, saia do contexto anterior e verifique se a próxima seleção inofensiva começa em um. <a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Mover, enviar à lixeira, excluir permanentemente, restaurar e outros fluxos em lote bem-sucedidos limpam a seleção ao terminar. A página também a limpa ao mudar de pasta ou visualização, tipo de biblioteca, busca ou espaço de trabalho ativo. Cancelar um diálogo pode manter as linhas originais selecionadas para você rever a escolha.

## Passos

1. Leia a contagem `_N_ selected` e confira cada arquivo e pasta destacado antes de agir.
2. Conclua ou cancele o diálogo de confirmação enquanto o modo de seleção está visível. Não presuma que Cancelar mudou os IDs selecionados.
3. Pressione **Limpar** à direita da barra de ações em lote para esvaziar as seleções de arquivos e pastas.
4. Confirme que a barra foi recolhida e que todas as caixas das linhas ou os destaques dos cartões voltaram ao estado não selecionado.
5. Navegue ou faça uma busca só após limpar, quando quiser ter certeza de começar uma seleção nova.
6. Selecione uma linha inofensiva e confira se a nova contagem começa em 1 antes de iniciar a próxima ação em lote.

Uma ação em lote em andamento pode não aceitar cancelamento, mesmo que a seleção seja limpa depois. Limpar a interface não desfaz requisições já enviadas. A exclusão exige confirmação e pode já ter alterado itens quando o estado final aparecer. Use **Restaurar** em Excluídos para reverter o envio à lixeira. A exclusão permanente continua irreversível.

## Resultado esperado

Nenhum arquivo ou pasta anterior continua destacado, a barra de ações em lote está recolhida e a próxima linha selecionada inicia uma nova contagem, independente da ação concluída ou cancelada.

## Guias relacionados

- [Selecionar vários arquivos](/files/select-multiple-files)
- [Limpar uma seleção de arquivos](/files/clear-file-selection)
