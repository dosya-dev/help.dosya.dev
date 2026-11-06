---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogar uma sessão desconhecida do dosya",
  "summary": "Desconecte um dispositivo desconhecido em Sessões no app dosya para celular, mantendo conectados o dispositivo atual e as sessões não relacionadas.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado e validado localmente em apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts e packages/test-harness/tests/me-sessions.int.test.ts. A inspeção não fez requisições a contas nem serviços de produção.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revogar uma sessão do dosya",
    "sair de dispositivo desconhecido",
    "segurança de sessões no celular",
    "conta segura de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Use a revogação de um único dispositivo quando uma entrada for desconhecida e você confiar nos demais dispositivos conectados. O app atual do dosya para celular oferece essa ação em cada linha que não seja a atual. Na web, a página **Sessões ativas** só oferece **Encerrar todas as outras sessões**. Use a tela Sessões no celular para revogar o acesso do dispositivo escolhido.

A lista inclui sessões de navegador e tokens do app para celular. O app marca sua própria linha como **Este aparelho** e oculta nela o controle de sair. Isso impede que a revogação funcione como uma forma indireta de encerrar a própria sessão.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de Sessões no celular para identificar um dispositivo desconhecido e sair apenas dele, mantendo a sessão atual." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifique o dispositivo desconhecido pelo nome e pelos detalhes de atividade. Depois, use apenas o controle de sair dessa linha. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. No app do dosya para celular, abra **Perfil → Sessões**.
2. Localize primeiro **Este aparelho**. Mantenha essa linha como referência confiável.
3. Compare o nome e os metadados de cada outro dispositivo. Nas sessões de navegador, os metadados podem incluir navegador, localização ou IP armazenados e última atividade. As entradas do app identificam **dosya.dev app**.
4. Na única linha que não reconhecer, selecione o ícone de sair. O rótulo de acessibilidade é **Sair de [device]**.
5. Aguarde o aviso de confirmação **Desconectado**.
6. Atualize a lista. A linha selecionada deve desaparecer, enquanto **Este aparelho** e as outras linhas confiáveis permanecem.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Detalhes de sessão ativa usados para diferenciar um dispositivo desconhecido do login dosya atual confiável." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use o dispositivo e o texto de atividade recente como evidência. Nomes parecidos, sozinhos, podem descrever mais de um perfil do navegador. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que acontece com o dispositivo selecionado

Revogar uma sessão de navegador exclui essa sessão e limpa seu cache de autenticação. Revogar um token do app para celular revoga a família de tokens à qual ele pertence, incluindo sessões vinculadas que ele criou, como o acesso pela extensão Arquivos. O dispositivo selecionado precisa entrar de novo antes de acessar arquivos protegidos ou dados da conta.

O servidor recusa a revogação da credencial atual de navegador ou celular com **Cannot revoke your current session. Use logout instead.** Para uma linha ausente ou já encerrada, o servidor retorna **Session not found**. Os IDs de sessão são restritos à conta atual. Por isso, a sessão de outra conta também é informada como não encontrada.

A revogação não apaga downloads locais já armazenados no dispositivo. Se a linha representar um dispositivo perdido ou roubado, mude também a senha da conta e confira os links públicos, as chaves de API e os aplicativos conectados.

## Solução de problemas

Se o app mostrar **Sessões não carregadas.**, escolha **Repetir**. Se não houver uma opção para encerrar uma única sessão no app web, não conclua que a linha está protegida. Use a tela do celular ou a ação mais ampla da web para encerrar todas as outras sessões.

Se a linha reaparecer após uma revogação bem-sucedida, a pessoa ou o dispositivo entrou de novo. Trate um login desconhecido recorrente como atividade suspeita e proteja imediatamente o método que você usa para entrar.

## Resultado esperado

O dispositivo escolhido desaparece de Sessões e precisa se autenticar de novo. O dispositivo atual e todas as sessões que você não selecionou continuam ativos.

## Guias relacionados

- [Conferir sessões](/account/sessions)
- [Agir diante de atividades suspeitas](/account/suspicious-activity)