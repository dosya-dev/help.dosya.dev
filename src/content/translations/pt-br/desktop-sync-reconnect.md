---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconecte a sincronização após repouso ou mudança de rede",
  "summary": "Recupere a sincronização no computador após interrupções ligadas a Wi-Fi, repouso, proxy ou sessão. Entenda os tempos de novas tentativas e confira os arquivos retomados nos dois lados.",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Reconexão conferida em `apps/desktop/src/main/sync/network-errors.ts`, `remote-client.ts`, `index.ts`, `remote-poller.ts` e controles de Sincronização → Visão geral em 2026-10-14. A recuperação em produção não foi executada.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "computador reconectar sincronização",
    "sincronização avançada no computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
O dosya deixa a vinculação afetada em **Offline** quando não consegue acessar o serviço e retoma após a conexão voltar. A mensagem exata é **Não foi possível conectar ao dosya.dev agora. A sincronização será retomada automaticamente quando a conexão voltar.** Mantenha o app em execução enquanto restaura a rede.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de reconexão: restaurar a conexão, esperar a verificação de recuperação automática e conferir a atividade de sincronização retomada." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Restaure primeiro a conexão. Depois, deixe a vinculação parada fazer a verificação de recuperação e retomar antes de forçar outro ciclo. <a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Antes de começar

- Confirme que a pasta local afetada ou a unidade externa continua montada. Recuperar a rede não corrige um caminho local ausente.
- Antes de reiniciar qualquer coisa, anote o status da linha e a dica de ferramenta completa do erro. **Offline**, **Aguardando**, **Precisa de permissão**, **Precisa de atenção** e **Erro** exigem ações diferentes.
- Mantenha arquivos locais parciais e dados temporários do dosya durante a recuperação. Removê-los pode descartar o estado de retomada de downloads.
- Permissões do espaço de trabalho e dos arquivos continuam valendo após reconectar. Recuperar o Wi-Fi não corrige acesso insuficiente de um membro autenticado.

## Etapas

1. Abra **Sincronização → Visão geral** e identifique a vinculação pela pasta na nuvem e pelo caminho local. Se o próprio carregamento do status falhar, a página mostra **Falha ao ler status da sincronização** e **Não foi possível acessar o mecanismo de sincronização. Reinicie o dosya.** Selecione **Tentar novamente** antes de reiniciar.
2. Restaure o acesso por Wi-Fi, Ethernet, VPN ou proxy. Abra uma tela normal do espaço de trabalho no dosya para confirmar o acesso ao serviço, sem criar outra vinculação.
3. Deixe o processo do app aberto. Requisições de rede usam esperas de cerca de **1, 3 e 8 segundos** nas falhas que permitem novas tentativas. Uma vinculação em **Offline** passa pela verificação no ciclo de recuperação de **30 segundos** do mecanismo.
4. Um evento `online` do navegador ou despertar do computador pede recuperação imediata e limpa a decisão de proxy em cache. Sem isso, uma rota de proxy alterada pode ficar em cache por até **60 segundos** antes de ser recalculada.
5. Acompanhe **Atividade** para ver **Connection restored - resuming sync**. Conforme o modo, a recuperação reinicia o monitor de arquivos e o processo de consulta periódica e pode fazer nova varredura. Um ciclo ativo parado só fica apto a gerar **Still working:** após mais de 30 segundos sem progresso. Como a condição é avaliada no próximo ciclo de recuperação de 30 segundos, a entrada costuma aparecer cerca de 30–60 segundos após o último progresso.
6. Se quiser outra passagem, selecione **Sincronizar** na linha só após normalizar a conexão. Se uma vinculação configurada perdeu sua instância de execução, o controle também tenta iniciá-la novamente.
7. Confira um arquivo afetado no destino. Downloads retomáveis usam um arquivo `.dosya-sync-tmp` e validadores. Envios em várias partes podem continuar as partes faltantes. O nome final só deve aparecer após o download completo ser promovido ao destino final.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Sync Activity do dosya no computador com operações recentes de pastas usadas para confirmar a recuperação após uma interrupção de conexão." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Associe as entradas de conexão restaurada e transferências posteriores à pasta afetada e confira a cópia no destino. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O aviso **Offline** some após uma verificação de recuperação bem-sucedida no servidor, a vinculação volta ao trabalho e as alterações pendentes elegíveis seguem conforme o modo. Arquivos concluídos antes da interrupção continuam completos. A retomada não deve exigir reconstruir a vinculação.

Repouso e despertar usam uma pausa transitória. O despertar correspondente retoma sem persistir uma pausa global manual. Pausas feitas deliberadamente com **Pausar sincronização** ou **Pausar tudo** são diferentes e exigem retomada pelo usuário. Pausas com duração mantêm o prazo de 30 minutos, 1 hora, 4 horas ou 8 horas mesmo após reiniciar o app.

## Solução de problemas

**A mensagem é “A sessão expirou. Faça login novamente.”** Entre novamente. Uma sessão renovada dispara uma verificação imediata de recuperação. O ciclo em segundo plano também verifica vinculações com sessão expirada a cada 30 segundos. Só reconectar a rede não renova a autenticação.

**A linha mostra Aguardando.** Respeite o tempo de espera exibido para o limite de requisições. O mecanismo agenda a recuperação pelo intervalo do servidor acrescido de um segundo de margem. Pressionar **Sincronizar** repetidamente não o encurta.

**O macOS pede permissão de novo.** Selecione **Reescolher pasta** e escolha a mesma pasta local. É um problema no marcador de acesso à pasta do app com isolamento de segurança, não uma falha de rede.

**A conexão mudou sem ficar offline.** Trocar VPN ou proxy corporativo pode não emitir o evento online do app. Espere o cache de proxy de 60 segundos expirar ou reinicie o dosya se a rota continuar desatualizada.

**Restam erros após recuperar.** Expanda **N arquivos não sincronizados**, corrija cada causa e selecione **Repetir** nessa lista. A conexão pode voltar enquanto um bloqueio, um limite de armazenamento ou a falta de permissão no sistema de arquivos ainda impede a transferência de um arquivo.

## Guias relacionados

- [Diagnostique a sincronização](/desktop/sync-issues)
- [Escolha o modo de sincronização](/desktop/sync-modes)
