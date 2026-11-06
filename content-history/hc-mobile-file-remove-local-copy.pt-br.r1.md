---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remover um download indesejado no celular com segurança",
  "summary": "Remova com segurança os bytes de arquivos armazenados no cache do celular. Entenda que o controle afeta todo o cache e diferencie essa limpeza das cópias em Gallery ou Files.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/src/upload/store.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "remover cópia local de arquivo no celular",
    "detalhes do uso de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
O app para celular não tem ação **Remove local copy** por arquivo. O controle disponível é **Ajustes** → **Espaço** → **Cache usado** → **Limpar**, que limpa de uma vez os caches do app que podem ser reconstruídos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da limpeza com Storage used by cache, verificação prévia sem linhas na fila, em envio, preparadas ou com erro que permita repetir, Clear, Cache cleared e conferência na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da limpeza do cache: confira **Storage used by cache**, conclua ou resolva cada linha de envio que permita repetir, toque em **Clear**, confirme **Cache cleared** e reabra o arquivo na nuvem. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Essa ação não remove cópias que você salvou em Downloads do Android, num cartão SD, em Files do iOS, Photos ou Gallery. Elas ficam fora do cache privado do dosya. Exclua-as no app correspondente do sistema.

## Passos

1. Abra **Ajustes** e encontre **Cache usado** em **Espaço**.
2. Leia o tamanho medido do cache. Ele inclui miniaturas, arquivos abertos, cópias temporárias, dados de extração de Live Photo e o cache descriptografado do Vault.
3. Conclua ou resolva cada item de envio no estado `queued` ou `uploading`, em preparação temporária ou no estado `error` que permita repetir antes de limpar. O dosya recusa a limpeza durante transferências ativas, mas uma linha com erro, sozinha, não bloqueia a ação.
4. Toque em **Limpar** e aguarde **Cache limpo**, em vez de sair enquanto o botão mostra **Limpando…**.
5. Confirme que o valor medido diminui. A limpeza tenta remover o que for possível, mas um componente que o sistema não remover pode deixar alguns bytes.
6. Reabra um arquivo na nuvem sem restrições e confirme que ele é baixado de novo, enquanto a cópia no servidor permanece intacta.

### O que fica protegido durante a limpeza

Uma linha de um envio inacabado pode apontar para a única cópia preparada temporariamente de um arquivo recebido de outro app. Se algum item estiver `queued` ou `uploading`, a limpeza é interrompida com a mensagem **Há um envio em andamento. Espere terminar e limpe o cache.**

A limpeza geral do cache de arquivos recebe os URIs das linhas não concluídas, mas as limpezas anteriores de Live Photo, bytes transitórios e Vault não usam essa lista de URIs que devem ser preservados. Uma origem preparada temporariamente ou com erro que permita repetir nessas áreas pode ser excluída mesmo que a linha permaneça. Conclua o envio, remova a linha com falha após preservar o original em outro lugar ou garanta de outra forma que nenhuma linha preparada ou com erro que permita repetir dependa do cache do dosya antes de tocar em **Limpar**. Cada etapa tenta limpar o que for possível, e uma falha não interrompe as etapas seguintes.

### O que é irreversível

Downloads em cache podem ser baixados de novo do servidor. O arquivo na nuvem, os comentários, versões, links de compartilhamento e a participação no espaço de trabalho não mudam. Excluir uma cópia externa em Files, Downloads ou Gallery é outra ação e pode ser irreversível fora da política de lixeira desse app.

## Resultado esperado

Os bytes reutilizáveis e temporários do cache do dosya são removidos quando possível, e os arquivos na nuvem continuam disponíveis. Após a verificação prévia, não há linhas preparadas ou com erro que permita repetir dependentes do cache. Assim, nenhuma origem pendente se perde. As exportações explícitas ao aparelho ficam nos destinos do sistema até serem removidas lá.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar um arquivo no celular](/files/mobile-download-file)
