---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconhecer dispositivos na lista de sessões do dosya",
  "summary": "Entenda os rótulos de dispositivo e navegador nas sessões do dosya, compare linhas do app e da web e identifique quais credenciais são suas antes de revogá-las.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/share/user-agent.ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Os rótulos de dispositivos nativos foram qualificados conforme classifyDevice e o uso de Mobile app quando a classificação é desconhecida. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "reconhecer dispositivos nas sessões",
    "revisão de sessões e segurança da conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
O dosya obtém os rótulos de dispositivo do navegador pela identificação do cliente (user-agent) salva. São informações declaradas pelo software, não uma identidade de hardware verificada. Ferramentas de privacidade podem reduzir sua precisão.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Mapa para reconhecer dispositivos: Current, navegador, plataforma, linhas do app para celular, contexto do IP e tempo da credencial." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O reconhecimento usa os rótulos obtidos da identificação do cliente (user-agent) como indícios. Uma linha sem explicação exige mudar a senha ou revogar a credencial. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Sessões** e primeiro identifique a linha com **Atual**.
2. A análise do navegador reconhece Firefox, Edge, Chrome e Safari. Sem correspondência, o campo do navegador mostra **Unknown**.
3. A classificação de dispositivos reconhece iPhone, iPad, celular ou tablet Android, Mac, Windows PC e Linux. Todo o restante aparece como **Unknown device**.
4. Uma linha de token nativo mantém o rótulo da plataforma reconhecida, como iPhone ou Android Phone. Se a classificação pela identificação do cliente (user-agent) for desconhecida, a linha usa **Mobile app**. Em ambos os casos, os metadados identificam **dosya.dev app**.
5. Compare o rótulo com localização, IP e horário. Dois navegadores no mesmo computador podem ter credenciais separadas. Entrar novamente pode criar outra linha.
6. Não identifique uma sessão só pela ordem na lista. A lista é ordenada pela criação, mas os metadados do celular podem refletir uma atividade posterior do token.
7. Se não reconhecer uma linha, proteja a conta em vez de esperar os 30 dias de validade da sessão web ou a janela de renovação de 60 dias do celular.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Página Active sessions do dosya com duas linhas Unknown device, Firefox, Brisbane, IPs, active now e um selo Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Na captura de tela, os rótulos de dispositivo acompanham os campos visíveis de navegador, cidade, IP e atividade em cada uma das duas linhas. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O dosya não exibe números de série, nomes de dispositivo do sistema operacional nem modelos exatos de hardware nesta lista web.

## Resultado esperado

Cada linha reconhecida tem um tipo de credencial, classe de dispositivo, rótulo de navegador ou app e contexto de tempo explicáveis. Toda linha sem explicação é tratada como incidente de segurança e removida ao mudar a senha ou revogar em conjunto.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Relatar atividade suspeita](/account/suspicious-activity)
