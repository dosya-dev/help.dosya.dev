---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteger o dosya após perder um dispositivo conectado",
  "summary": "Após perder um celular ou computador, proteja o dosya em um dispositivo confiável: mude a senha, revogue credenciais e confira a verificação em duas etapas imediatamente.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/pages/api/me/sessions/[id].ts. O comportamento das sessões em produção não foi testado. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. A revogação ao mudar a senha passou a considerar a propagação do cache e a preservação de credenciais vinculadas a quem faz a requisição. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/pages/api/me/password.ts. A verificação agora usa a lista de sessões atualizada no dispositivo confiável. Testes de recusa são feitos só em outro dispositivo disponível sob seu controle. Não é necessário acessar o aparelho perdido. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em produção.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "sessões após perder um dispositivo",
    "detalhes do gerenciamento de sessões ativas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
Use um dispositivo ainda sob seu controle. Mudar a senha mantém a credencial de quem faz a requisição e as diretamente vinculadas no mesmo dispositivo, revoga as demais do navegador e celular e inicia a invalidação do cache. Outra instância isolada do worker ou cache de borda pode reter brevemente a autorização em cache. No dispositivo confiável, atualize **Perfil → Sessões** e confirme que a credencial do aparelho perdido não aparece. Se outro dispositivo ainda sob seu controle também foi revogado, teste nele uma nova requisição autenticada após a invalidação do cache se propagar. Não presuma que pode acessar o aparelho perdido para testar.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Mapa após perder um dispositivo: mudar a senha em navegador confiável, revogar sessões, substituir a 2FA e apagar dados remotamente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sequência preserva a credencial confiável que fez a requisição, encerra as outras credenciais do dosya, substitui o fator perdido e trata separadamente as cópias locais. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Entre em um navegador confiável. Se o dispositivo perdido tinha seu app de autenticação, use um código de recuperação ainda não usado.
2. Abra **Perfil → Senha e 2FA → Alterar senha**. Digite a senha atual e uma nova com pelo menos 8 caracteres, diferente da atual.
3. Confirme **Senha alterada — Sua senha foi atualizada.** O dosya exclui outras sessões web, revoga outras credenciais do celular e inicia a invalidação dos caches, preservando a credencial usada na requisição e suas credenciais locais vinculadas.
4. Abra **Perfil → Sessões**. Se restar mais de uma credencial, selecione **Encerrar todas as outras sessões** e aguarde **Sessões revogadas — Todas as outras sessões foram encerradas.**
5. Se perdeu o celular com o app de autenticação, configure o app no novo celular e gere novos códigos de recuperação após confirmar o acesso.
6. Confira notificações de segurança sobre mudanças de senha, sessões, login ou e-mail. Contate o suporte se uma mudança de identidade não foi sua.
7. Use as ferramentas do fabricante para bloquear e apagar arquivos locais remotamente. O dosya não pode apagar os dados do aparelho.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Active sessions com duas linhas Unknown device, metadados Firefox e Brisbane, selo Current e Revoke all other sessions." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>A página mostra um botão de revogação em conjunto acima de duas credenciais de navegador e marca a inferior como Current. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Revogar não remove arquivos já baixados no dispositivo perdido. Após a invalidação do cache se propagar, o cookie excluído ou o token revogado não pode autorizar uma nova requisição autenticada.

## Resultado esperado

A credencial confiável que fez a requisição e as credenciais locais diretamente vinculadas continuam conectadas. As demais do navegador e celular são revogadas e não aparecem na lista atualizada no dispositivo confiável. Após a invalidação do cache se propagar, as antigas não autorizam novas requisições. Não é preciso testar o aparelho perdido. A verificação em duas etapas funciona no novo celular, e os códigos de recuperação antigos não dão mais acesso após a geração de novos códigos.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Revogar outras sessões](/account/revoke-other-sessions)
