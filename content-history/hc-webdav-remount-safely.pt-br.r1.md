---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desmonte e reconecte o WebDAV com segurança",
  "summary": "Termine gravações WebDAV ativas, desmonte o volume dosya pelo cliente ou sistema operacional e reconecte sem montagens duplicadas nem perda de dados.",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/listing-cache.ts e apps/api/src/pages/webdav/[...path].ts. Nenhuma montagem do sistema operacional em produção foi desmontada.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "remontar WebDAV com segurança",
    "detalhes de confiabilidade da conexão WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
Desmontar enquanto o cliente ainda envia bytes PUT pode deixar o app local sem saber se a gravação foi confirmada. O dosya valida o Content-Length declarado, a soma de verificação opcional, a cota, a política, os bloqueios e as pré-condições antes de registrar o arquivo ou a versão final. Aguarde a resposta de conclusão do cliente e confira o destino antes de desmontar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: pausar sincronização e fechar arquivos montados, conferir gravações concluídas, desmontar normalmente e reconectar uma vez ao espaço de trabalho verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: pause a sincronização e feche arquivos montados, confira gravações concluídas, desmonte normalmente e reconecte uma vez ao espaço de trabalho verificado. <a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Remontar muda a conexão do cliente, não o conteúdo do dosya. Ajuda a limpar o estado local de listagem ou trocar um endpoint, mas não repara chave revogada, recusa de função, fixação errada de espaço de trabalho, bloqueio de conteúdo nem envio falho.

## Etapas

1. Pause tarefas de sincronização e não inicie novas operações no volume. Feche documentos abertos direto da montagem para seus apps não salvarem de novo em segundo plano durante a desmontagem.
2. Aguarde envios e downloads saírem dos estados ativo, pendente, repetindo ou em conflito. Confira gravações recentes em **Arquivos** do dosya pelo espaço de trabalho, pasta, nome e tamanho exatos antes de prosseguir.
3. Anote o endpoint com rótulo e o email da montagem, sem copiar nas notas a chave de API usada como senha. Confirme que o ID `ws_…` é o espaço de trabalho ao qual quer reconectar.
4. Use a ação normal **Disconnect**, **Eject** ou **Unmount** do cliente WebDAV ou sistema operacional. Não force o encerramento do cliente, a menos que o próprio fluxo de recuperação diga que a conexão já está fechada.
5. Confirme que o volume antigo sumiu e nenhum processo ainda informa transferência ativa. Se o sistema disser que o volume está ocupado, localize o arquivo ou processo aberto em vez de forçar a remoção.
6. Reconecte uma vez com o endpoint verificado e a chave atual. Abra **All** ou a raiz restrita e confira um arquivo conhecido e o item gravado recentemente. Remova conexões salvas duplicadas após a montagem correta estabilizar.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Visão geral do WebDAV do dosya com título de unidade de rede, endereço de montagem com rótulo e etapa Browse usada após reconectar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do WebDAV do dosya com título de unidade de rede, endereço de montagem com rótulo e etapa Browse usada após reconectar. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se remontar retornar 401, limpe ou substitua credenciais Basic antigas. Um 403 indica restrições de chave, condição, espaço de trabalho, participação, função ou visualização inteligente. Um 423 vem de conteúdo protegido. Um diretório desatualizado pode exigir uma atualização e até 60 segundos, o limite do cache no servidor.

Se o resultado do envio era ambíguo antes de desmontar, confira versões e tamanho em bytes antes de enviar de novo. Repetir PUT num nome existente pode criar uma nova versão atual. Preserve a origem local até conhecer o estado do servidor.

## Resultado esperado

O volume original é desconectado normalmente, sem referências abertas. Uma montagem verificada reconecta ao espaço de trabalho desejado. Arquivos conhecidos e gravações recentes concluídas aparecem nos caminhos esperados. Nenhuma operação foi repetida só para tentar descobrir se a gravação ocorreu.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Resolva erros de bloqueio e permissão do WebDAV](/integrations/webdav-lock-permission-errors)
