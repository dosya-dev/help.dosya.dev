---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija um erro de nome inválido na sincronização",
  "summary": "Use o erro exato da sincronização no computador para decidir se precisa mudar um nome, tente o item novamente e confirme que o caminho corrigido chega à nuvem.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-15 em apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts e apps/api/src/lib/validation-policy.generated.ts. O tratamento de nomes inválidos não foi executado novamente em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "computador sincronização nome inválido",
    "computador detalhes de falha de sincronização",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Um nome incomum não é automaticamente inválido. Use a mensagem exata em **Problemas** antes de renomear algo. O serviço de envio ajusta alguns caracteres, e sistemas operacionais diferentes impõem regras locais diferentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para nome inválido: localizar o item com falha, encurtar um nome com mais de 255 caracteres, usar Retry do par e conferir o resultado na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrija o erro de nome registrado, prepare todas as falhas listadas e use **Repetir** no par. Confira esse caminho. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Sincronização** e expanda o indicador **N arquivos não sincronizados**. A lista expandida tem o título **Não foi possível sincronizar N arquivos** e mostra o caminho, o erro do servidor ou do sistema operacional e **nova tentativa** ou **Não tentará**. Guarde uma cópia antes de renomear um caminho usado por outro aplicativo.

O endpoint de envio direto do dosya remove espaços em branco das extremidades, substitui `/` e `\` por `_`, remove caracteres de controle e troca um nome composto apenas por `.` ou `..` por `_`. Se o ajuste deixa o nome vazio, retorna **file_name is required**. Acima de 255 caracteres, retorna **Name too long (max 255)**. Caracteres como `<`, `>`, aspas duplas e apóstrofos não são rejeitados universalmente por essa política do servidor.

## Etapas

1. Expanda a lista de arquivos com falha da vinculação e localize o item não sincronizado. **Repetir** atua em todos os erros listados daquela vinculação.
2. Copie o caminho completo e o texto exato do erro antes de decidir se precisa renomear.
3. Se a mensagem é **Name too long (max 255)**, encurte o nome final para no máximo 255 caracteres, mantendo qualquer extensão útil.
4. Em uma recusa do sistema de arquivos local, remova só o caractere ou formato de caminho indicado no erro do sistema operacional. Mantenha o nome corrigido único na pasta.
5. Volte à vinculação e selecione seu único controle **Repetir** só quando todos os erros listados estiverem prontos para outra tentativa. Evite **Limpar**, que só dispensa os problemas registrados.
6. Confirme que a linha desaparece após a transferência e confira o caminho corrigido na nuvem, o tamanho do arquivo e se o conteúdo está legível.

Normalmente, um item com falha recebe até cinco novas tentativas antes de o registro de falhas marcá-lo como **Não tentará**. Renomear muitos arquivos com base em uma lista genérica de portabilidade pode causar mudanças ou colisões desnecessárias. Corrija primeiro um caminho representativo.

## Resultado esperado

O item corrigido é enviado com o nome único desejado e sai da lista de arquivos com falha. O original local continua disponível com seu novo nome, e arquivos não relacionados ficam como estavam.

Se o item renomeado ainda falhar, registre o novo erro exato. Um separador talvez já tenha sido ajustado. Falhas de permissão, colisão, comprimento de caminho ou arquivo bloqueado exigem outra solução.

## Guias relacionados

- [Diagnostique problemas de sincronização](/desktop/sync-issues)
- [Resolva conflitos](/desktop/sync-conflicts)
