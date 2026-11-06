---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteger a conta após encontrar uma sessão desconhecida",
  "summary": "Ao encontrar uma sessão desconhecida no dosya, preserve os indícios, mude a senha, revogue outras credenciais e revise a segurança da identidade.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/notifications/catalog.ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. A contenção ao mudar a senha passou a considerar a preservação de credenciais vinculadas a quem faz a requisição e a propagação do cache. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "proteger a conta após sessão desconhecida",
    "revisão de sessões e segurança da conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Uma sessão desconhecida indica que alguém pode ter um cookie ou token de renovação do celular ativo. Use um dispositivo confiável e preserve a notificação ou os detalhes da sessão antes de remover o acesso.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Mapa após uma sessão desconhecida: guardar indícios de dispositivo e IP, usar Change password, revogar em conjunto e revisar a 2FA." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sequência salva os detalhes da linha suspeita antes de encerrar outras credenciais e conferir mudanças na identidade e no fator de autenticação. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Registre o rótulo do dispositivo e do navegador ou app, a localização ou o IP, se houver, e o tempo exibido na linha desconhecida. Guarde os e-mails **New sign-in from …**, pois incluem data e hora absolutas e mais contexto.
2. Veja se uma VPN, viagem, outro perfil de navegador ou app recém-reinstalado explica a linha. Não descarte o evento só por reconhecer a cidade.
3. Abra **Perfil → Senha e 2FA → Alterar senha** e escolha uma nova senha com pelo menos 8 caracteres, diferente da atual.
4. A atualização preserva sua credencial atual e as locais diretamente vinculadas, revoga outras credenciais web e de celular e inicia a invalidação do cache. Confira a mensagem **Senha alterada**. Outra instância isolada do worker ou cache de borda pode reter brevemente a autorização. Após a invalidação do cache se propagar, faça uma nova requisição autenticada em outro dispositivo sob seu controle para conferir o acesso.
5. Acesse **Perfil → Sessões** e use **Encerrar todas as outras sessões** se restar uma linha inesperada.
6. Em **Perfil → Identidade**, procure avisos de mudança de e-mail. Em **Senha e 2FA**, confira se houve mudança de método ou novos códigos de recuperação sem seu conhecimento.
7. Contate o suporte se o e-mail da conta mudou, se você não consegue verificar seu dispositivo atual ou se a atividade suspeita continua.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Tela Active sessions com duas linhas Unknown device do Firefox, Brisbane, IPs, active now e Current na linha inferior." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A lista capturada mostra navegador, cidade, IP, texto de atividade e selo Current para comparar as duas credenciais. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Mudar a senha não apaga dados já baixados por um invasor. Também não desfaz edições ou compartilhamentos de arquivos. Revise separadamente as atividades do espaço de trabalho se houve tempo para agir com a credencial.

## Resultado esperado

Após a invalidação do cache se propagar, só a credencial confiável de navegador ou celular e as locais diretamente vinculadas seguem ativas. As configurações de senha e verificação em duas etapas refletem suas escolhas. O e-mail de segurança obrigatório registra a correção. Encaminhe problemas de controle dos dados ao suporte com os indícios salvos de dispositivo, IP, data e hora.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Relatar atividade suspeita](/account/suspicious-activity)
