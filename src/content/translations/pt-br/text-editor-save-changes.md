---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve alterações em um arquivo de texto",
  "summary": "Salve edições de texto do navegador como nova versão, diferencie Salvar na página inteira de Salvar versão sobre a prévia e confira o conteúdo atual após sucesso ou resposta incerta.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23 com base em apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e no processo de início de envios: distinção entre o editor de texto simples/Markdown em página inteira e o editor sobre a prévia, incluindo carregamento do conteúdo atual, controles para salvar, rascunhos e verificações de conflito no cliente. Data original da revisão completa mantida. Produção não consultada.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "salvar alterações no editor de texto",
    "edição de texto no navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Os editores enviam o documento editado inteiro como nova versão do mesmo arquivo. Texto simples e Markdown abertos em **Arquivos** usam **Salvar** no editor em página inteira, que continua aberto após o sucesso. Outros textos reconhecidos usam **Salvar versão** no editor sobre a prévia, que fecha após o sucesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas com tema claro e escuro: revisar a edição de texto, escolher Save version, aguardar Saving e reabrir a versão mais recente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra o fluxo de trabalho de Save version no editor sobre a prévia. O editor de texto simples/Markdown em página inteira usa **Salvar** e continua aberto após salvar. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Acesso necessário.** Você precisa ser membro do espaço de trabalho, ter acesso a **Arquivos**, a permissão `upload_files`, um destino gravável e armazenamento suficiente no plano/espaço. Ainda valem as regras de extensões de envio, tamanho por arquivo, cota do membro, envios simultâneos, acesso a itens ocultos e backups bloqueados.

## Etapas

1. Abra um arquivo compatível com **Editar** e faça a menor alteração pretendida. O editor quebra linhas longas na tela, o que não significa que as reformata.
2. Releia as linhas ao redor. O dosya envia o documento inteiro do editor, não só as alterações. Exclusões acidentais em outros trechos também seriam enviadas.
3. Selecione **Salvar** no editor em página inteira ou **Salvar versão** no editor sobre a prévia. Durante a requisição, o botão fica desativado e mostra **Salvando…**. O editor em página inteira pode avisar antes que o arquivo mudou. Cancele e concilie as edições, salve uma cópia separada ou substitua de propósito só após revisar o conflito.
4. Mantenha a aba aberta até a operação terminar. Rascunhos locais da página inteira ajudam a recuperar texto quando há armazenamento no navegador. Não são conteúdo já salvo na nuvem. O editor sobre a prévia mantém texto não salvo apenas na memória.
5. Na página inteira, o salvamento bem-sucedido mostra **Salvo como nova versão**, mantém o editor aberto e atualiza a indicação de salvamento. Sobre a prévia, o salvamento bem-sucedido mostra **Salvo — Arquivo salvo como nova versão.**, fecha o editor e atualiza a prévia.
6. Confira o texto alterado e a versão mais recente na lista de versões. O editor em página inteira pode abrir **Histórico de versões**. O outro volta à prévia. Se não conseguir salvar, guarde uma cópia local antes de tentar de novo. Confira o conteúdo atual após uma resposta de rede incerta.

**Mensagens de erro.** O editor em página inteira informa **Não foi possível salvar o arquivo.** com detalhes do erro. O editor sobre a prévia informa **Não foi possível salvar**. A etapa de início ou de envio dos bytes pode incluir uma mensagem do servidor, `Could not start upload` ou `Failed to save`. Preserve o rascunho e resolva a causa. Se o servidor salvou, mas a resposta se perdeu, o erro informado não prova que não existe nova versão.

## Resultado esperado

Ao salvar com confirmação, o arquivo mantém o ID e o nome originais e passa a ter o texto editado como conteúdo atual. Versões anteriores continuam sujeitas à retenção e aos limites de versões. No conflito da página inteira, **Salvar como cópia** cria um arquivo com outro nome. Se houver erro, confira o conteúdo atual antes de supor que nada foi gravado.

## Guias relacionados

- [Saiba quais arquivos de texto podem ser editados](/files/edit-text)
- [Abra e confira o histórico de versões](/files/version-history)
