---
{
  "articleId": "hc-sessions-verify-revoked-device",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar se uma sessão revogada foi encerrada",
  "summary": "Confirme que a credencial revogada de navegador ou celular do dosya não aparece mais e não autoriza novas requisições autenticadas após a invalidação do cache se propagar.",
  "category": "account",
  "articleSlug": "sessions-verify-revoked-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/mobile-auth.ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. A verificação da revogação passou a considerar a propagação do cache, sem prometer recusa já na requisição seguinte. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "verificar dispositivo com sessão revogada",
    "detalhes do gerenciamento de sessões ativas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "bdfd6ad48d04b87c03cb6b3d06330b9d43b87c23ea0ce7b02eeea9f76f9e3959"
}
---
Uma revogação bem-sucedida remove a linha da sessão de navegador ou marca a família de tokens do celular como revogada e inicia a invalidação do cache de autenticação correspondente. Outra instância isolada do worker já em execução ou cache de borda pode reter brevemente a autorização em cache. O alvo não pode ser a credencial que faz a requisição.

<figure class="help-screenshot"><a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp" alt="Mapa de verificação da revogação: lista de sessões atualizada, requisição autenticada no dispositivo removido e falha no login." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A verificação exige que a linha alvo suma e que uma requisição seja recusada pelo servidor, pois uma tela já carregada pode continuar visível. <a href="/screenshots/sessions-verify-revoked-device-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. No dispositivo confiável, recarregue **Perfil → Sessões** após a revogação e confira se a linha-alvo não aparece mais.
2. Se usou **Encerrar todas as outras sessões**, confirme que a lista mantém **Atual**. Ela também pode preservar extensões vinculadas a quem faz a requisição, pois representam o mesmo dispositivo.
3. No dispositivo revogado, atualize uma rota privada ou tente outra ação autenticada. Uma tela já carregada pode continuar visível até haver contato com o servidor. Ver a tela não comprova acesso.
4. Após a invalidação do cache se propagar, espere uma exigência de login ou falha de autenticação em uma nova requisição. O celular revogado perde sua família de tokens, incluindo credenciais vinculadas da extensão Files.
5. Revise o aviso **A session was signed out** no app ou via push. Ele identifica o alvo pelo navegador e sistema operacional armazenados, tempo decorrido e localização ou, na ausência dela, IP. Esse evento rotineiro não é enviado por e-mail.
6. Se uma linha voltar após um novo login, compare seu novo horário. Entrar legitimamente cria uma nova credencial.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Página Active sessions com duas linhas Unknown device de navegador, selo Current e botão Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A lista ilustrada tem duas credenciais do Firefox com localização, IP e active now abaixo do controle de revogação em conjunto. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Após a invalidação do cache se propagar, a revogação impede novos acessos ao servidor, mas não remove conteúdo já em cache ou baixado no aparelho. Se a preocupação for com os dados armazenados no aparelho, use a ferramenta do dispositivo para apagá-los remotamente.

## Resultado esperado

A linha revogada não aparece na lista atualizada. Após a invalidação do cache se propagar, a credencial antiga não autoriza novas requisições autenticadas. É preciso entrar novamente. O aviso sobre um único dispositivo descreve a credencial encerrada, não o dispositivo confiável que iniciou a revogação. Já a revogação em conjunto informa a contagem combinada de dispositivos.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Revogar outras sessões](/account/revoke-other-sessions)
