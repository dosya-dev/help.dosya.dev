---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere suas edições após um conflito de texto",
  "summary": "Proteja suas edições se outra versão puder ter sido salva: preserve o rascunho, reabra o conteúdo mais recente, concilie as alterações com cuidado e salve uma vez.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23 com base em apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e no processo de início de envios: distinção entre o editor de texto simples/Markdown em página inteira e o editor sobre a prévia, incluindo carregamento do conteúdo atual, controles para salvar, rascunhos e verificações de conflito no cliente. Data original da revisão completa mantida. Produção não consultada.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "conflito de versões no editor de texto",
    "edição de texto no navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
O editor em página inteira de `.txt`, `.md` e `.markdown` confere os dados atuais do arquivo antes de salvar e pode avisar **Este arquivo foi alterado depois que você o abriu.** O editor sobre a prévia de outros textos não faz essa verificação. Nenhum dos dois envia `expected_version` para tornar a gravação final atômica. Assim, a verificação da página inteira não exclui a possibilidade de alterações entre a conferência e o envio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas com tema claro e escuro: copiar o rascunho não salvo, fechar sem salvar, reabrir a versão mais recente e conciliar edições antes de Save version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra como preservar o rascunho e conciliar as edições manualmente. Isso é necessário no editor sobre a prévia e ainda é útil junto da verificação de conflito antes de salvar na página inteira. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Pare de editar ao saber que outro cliente salvou o mesmo arquivo. Se o editor em página inteira informar uma alteração, selecione **Cancelar** enquanto a examina. Não selecione **Substituir** automaticamente.
2. Copie o rascunho inteiro para um editor local ou arquivo temporário seguro. O editor sobre a prévia mantém conteúdo não salvo só na memória. O editor em página inteira guarda rascunhos locais quando há armazenamento no navegador, mas isso não é conteúdo salvo na nuvem nem recuperação garantida.
3. Confira **Versões** e o conteúdo atual. O editor em página inteira oferece **Salvar como cópia** para manter o rascunho em um arquivo separado na mesma pasta e depois abre essa cópia. Outra opção é preservar o rascunho localmente antes de sair. Ao navegar com alterações não salvas na página inteira, você pode escolher **Continuar editando** ou **Descartar alterações**. Descartar também apaga o rascunho local.
4. Reabra **Editar** com o conteúdo atual e concilie só as alterações pretendidas. A página inteira sempre busca os bytes atuais. No editor sobre a prévia, escolha **Atual** na prévia antes de reabrir **Editar**.
5. Selecione **Salvar** na página inteira ou **Salvar versão** sobre a prévia. Na página inteira, **Substituir** salva de propósito o rascunho como nova versão atual após o aviso de conflito. Não concilia os documentos. Preserve o rascunho em caso de erro e confira o conteúdo atual antes de repetir uma tentativa com resposta incerta.
6. Reabra **Versões** e confira a nova linha **Atual**. Confirme que ela contém as alterações aceitas e as edições que você conciliou.

**Por que ainda é preciso coordenar as edições.** A API de envio aceita `expected_version` e pode recusar clientes desatualizados com `409 version_conflict`, mas nenhum dos editores do navegador envia esse campo. A verificação separada antes de salvar na página inteira ajuda, mas não garante atomicidade. O editor sobre a prévia não tem aviso equivalente. Coordene as edições e confira o resultado final.

**Recuperação após salvar por engano.** Enquanto uma versão anterior estiver dentro da retenção e dos limites de versões, abra sua prévia e compare-a com a nova versão atual. Concilie as edições na versão atual ou use **Restaurar**, que cria outra nova versão em vez de apagar o histórico.

## Resultado esperado

A versão atual final contém as alterações que você decidiu aceitar ou o rascunho está preservado em uma cópia separada. Você conferiu o conteúdo atual e não tratou a verificação de conflito no cliente como garantia de gravação atômica.

## Guias relacionados

- [Edite texto com os controles atuais do navegador](/files/edit-text)
- [Use o histórico do arquivo que só acrescenta versões](/files/version-history)
