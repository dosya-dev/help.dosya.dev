---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "pt-br",
  "revision": 1,
  "title": "Comparar os tempos de atividade das sessões",
  "summary": "Compare o tempo desde a criação da sessão no navegador com o último uso no celular para reconhecer dispositivos sem presumir atividade contínua.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/auth.ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Interpretação de active now corrigida: formatTimeAgo também retorna esse texto para linhas não atuais com menos de 60 segundos. Current identifica quem fez a requisição. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "comparar última atividade das sessões",
    "detalhes do gerenciamento de sessões ativas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
O tempo exibido em **Sessões ativas** não mede sempre a última atividade. No navegador, usa a criação da sessão. No celular, usa o último uso registrado, se houver, ou a criação. A credencial atual sempre recebe o texto **active now**.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Mapa dos tempos de sessão: criação no navegador, último uso no celular, active now e mudança para data após sete dias." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A comparação começa por Current e interpreta os tempos do navegador e do celular conforme os diferentes campos do servidor. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Sessões** e encontre o selo **Atual** antes de comparar os tempos.
2. As linhas do navegador mostram o navegador, a localização e o IP armazenados, além do tempo decorrido. As do celular mostram **dosya.dev app** e o tempo decorrido, sem os campos de localização do navegador.
3. Use **Atual** para confirmar qual credencial carregou esta requisição. Só **active now** não comprova isso: também aparece em sessões não atuais de navegador criadas há menos de um minuto ou em tokens de celular com atividade registrada há menos de um minuto.
4. Leia o tempo do navegador como “sessão criada há esse tempo”. Ele não muda a cada clique. Um navegador com tempo antigo ainda pode estar em uso.
5. Para uma sessão de celular que não seja a atual, leia o tempo como o último uso registrado do token ou, se não houver, o momento do login.
6. Compare o tempo com seu histórico de login e o tipo de dispositivo. Sessões web expiram após 30 dias. Tokens de acesso do celular duram 1 hora e podem ser renovados dentro de 60 dias, salvo se revogados.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Lista Active sessions com duas linhas Unknown device, metadados Firefox, Brisbane, IP, active now e Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A lista mostra Firefox, Brisbane, um endereço IP e active now nas duas linhas de navegador. A segunda também tem Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A exibição arredonda para baixo em minutos, horas ou dias e passa a mostrar uma data após sete dias. Atualize antes de usar um valor no limite entre faixas para decidir sobre segurança.

## Resultado esperado

Você entende por que cada tempo aparece e evita tratar a data e hora de criação de uma sessão no navegador como prova de atividade contínua. Se ainda não reconhecer uma linha, trate-a como credencial desconhecida: mude a senha e revogue as outras sessões.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Revogar outras sessões](/account/revoke-other-sessions)
