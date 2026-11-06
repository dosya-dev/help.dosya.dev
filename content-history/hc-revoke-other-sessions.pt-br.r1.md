---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogue todas as outras sessões conectadas",
  "summary": "Use Encerrar todas as outras sessões para encerrar o acesso de navegadores e celulares nos outros dispositivos, mantendo a credencial do dispositivo atual.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado pelo rastreamento de apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts e packages/test-harness/tests/me-sessions.int.test.ts. Nenhuma conta em produção, canal de notificação ou provedor externo foi contatado. A correção pontual do cache de revogação foi conferida em 2026-10-23 com apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/kv-cache.ts: a invalidação limpa a instância isolada do worker atual e solicita a exclusão no KV. Outra instância já ativa ou cache de borda pode manter a autorização em cache por um breve período. Confira a recusa em uma nova requisição de um dispositivo de teste sob seu controle após a propagação da invalidação. A data da revisão completa e as capturas existentes mantêm o escopo original. Nenhuma sessão em produção foi revogada.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "revogar outras sessões",
    "sair de outros dispositivos",
    "segurança da conta do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Encerrar todas as outras sessões** encerra as outras sessões ativas de navegador e revoga os outros tokens do app para celular da conta. A credencial que faz a requisição continua ativa. Faça isso em um dispositivo confiável. A ação protege a conta e independe do espaço de trabalho ativo ou da função nele.

A lista **Sessões ativas** reúne acessos de navegador e celular. Linhas de navegador podem mostrar tipo de dispositivo, navegador, local ou IP salvo e horário de login. Linhas do celular mostram **dosya.dev app** e a atividade mais recente. A linha atual tem o indicador **Atual** no app web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de Active sessions: identifica a linha Current e revoga credenciais de navegadores e celulares dos outros dispositivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme a sessão <strong>Current</strong> em um dispositivo confiável antes de encerrar todos os outros logins de navegador e app. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. No dispositivo confiável que você quer manter conectado, abra **Perfil → Sessões**.
2. Encontre a linha **Atual** e compare dispositivo, navegador, local ou IP e texto de atividade com o aparelho em suas mãos.
3. Confira as outras linhas. Se houver mais de uma sessão, a página web mostra **Encerrar todas as outras sessões** abaixo da lista.
4. Selecione **Encerrar todas as outras sessões**. A ação na web é imediata e não abre uma caixa de confirmação.
5. Aguarde **Sessões revogadas — Todas as outras sessões foram encerradas.**
6. Deixe a página recarregar e confirme que o dispositivo atual permanece. Após a propagação da invalidação do cache, um navegador ou app sob seu controle em outro dispositivo deve exigir login em uma nova requisição autenticada.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Navegação Profile para acessar a página de segurança Active sessions da conta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A revogação de sessões vale para a conta conectada mostrada em Profile. Trocar de espaço de trabalho não muda quais dispositivos são desconectados. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que é revogado

A operação remove as outras sessões de navegador, marca os outros tokens de celular como revogados e inicia a invalidação dos caches de autenticação. Outra instância isolada do worker ou cache de borda pode manter a autorização por um breve período. Após a propagação da invalidação, confira se uma nova requisição autenticada do dispositivo de teste revogado é recusada. Credenciais vinculadas da extensão Files criadas por um dispositivo revogado são revogadas junto com ele. As credenciais vinculadas à sessão atual de navegador ou celular são preservadas, pois representam a máquina que você escolheu manter.

A ação tem sucesso mesmo sem outras sessões restantes. O botão fica oculto na interface web quando a lista tem só uma entrada.

A ação não muda a senha, não desativa chaves de API, não revoga links públicos de compartilhamento nem remove sua participação nos espaços de trabalho. Se o acesso for suspeito, mude a senha após conferir a lista de dispositivos. Mudar a senha também encerra outras sessões da conta.

## Solução de problemas

**Erro ao revogar.** indica que o servidor não concluiu a operação. Se a requisição já não tiver cookie ou token de celular utilizável, a API pode retornar **No active session**. Entre de novo no dispositivo confiável e repita a conferência.

Se o dispositivo atual sumir da lista ou sair da conta, entre de novo. Confira se fez a ação por outro perfil de navegador ou outra instalação do app, diferente da esperada.

## Resultado esperado

Após a propagação da invalidação do cache, só o dispositivo solicitante e suas credenciais locais diretamente vinculadas continuam utilizáveis. Todos os outros navegadores e celulares listados precisam se autenticar de novo.

## Guias relacionados

- [Atualize as configurações do perfil](/account/profile-settings)
- [Confira as sessões ativas](/account/sessions)
