---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "pt-br",
  "revision": 1,
  "title": "Cancelar a exclusão agendada da conta",
  "summary": "Cancele durante os 30 dias de recuperação, preserve a conta e os arquivos armazenados e entenda por que uma assinatura já cancelada continua cancelada.",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado em apps/web/src/pages/profile/delete.tsx, apps/web/src/components/deletion-banner.tsx, apps/api/src/pages/api/me/delete-cancel.ts, apps/api/src/pages/api/me.ts e apps/api/src/lib/account/preview.ts. Nenhuma ação em conta de produção, e-mail ou provedor de cobrança foi feita. Correção pontual do código-fonte conferida em 2026-10-22: apps/api/src/pages/api/me.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/pages/api/me/delete.password.unit.test.ts, apps/web/src/pages/profile/delete.tsx, apps/api/src/lib/account/preview.ts e apps/api/src/lib/account/purge.ts. Agendar preserva a credencial do solicitante e as vinculadas ao mesmo dispositivo, revogando as demais. A destruição abrange espaços de trabalho próprios sem outros membros. A data de revisão do artigo completo e as capturas mantêm a abrangência original. Nenhuma ação de conta ou cobrança foi feita.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "cancelar exclusão da conta",
    "janela de recuperação de 30 dias",
    "restaurar conta dosya",
    "exclusão de conta de armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
Ao confirmar a exclusão da conta, você a agenda para **30 dias** depois. Os arquivos não são apagados na hora. Após entrar de novo, o dosya exibe um aviso persistente com a data exata e os dias restantes. É preciso cancelar explicitamente: entrar para baixar um último arquivo não cancela a exclusão por si só.

Use **Cancelar exclusão** antes da data agendada. A ação limpa as datas de exclusão e o contador de tentativas, invalida códigos de exclusão ainda não usados e mantém a conta, os espaços de trabalho elegíveis e os arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para recuperar conta com exclusão agendada: aviso de data persistente e controle Cancel deletion em Profile antes do prazo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leia a data agendada no aviso, abra a página de exclusão e cancele enquanto a janela de 30 dias ainda estiver ativa. <a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Use a conta com exclusão agendada. A sessão ou o token usado para agendar e suas credenciais vinculadas ficam ativos. Outras sessões do navegador, tokens do app para celular e credenciais de extensões vinculadas são revogados. Na sessão do navegador usada para agendar a exclusão, continue sem entrar de novo. Em outro dispositivo, entre nessa conta.
2. Leia o aviso: **Sua conta está com exclusão agendada para [date] · Faltam [n] dias.** Selecione o link **Cancelar exclusão**.
3. Em **Perfil → Excluir conta**, confirme **Exclusão agendada** e a mesma data. A página também informa **Nada foi excluído ainda.**
4. Selecione **Cancelar exclusão**. Não é preciso código por e-mail nem confirmação de senha para impedir a destruição.
5. Aguarde **Exclusão cancelada — Sua conta não será excluída.**
6. Confirme que a seção da exclusão agendada desaparece. O aviso global deve desaparecer após atualizar o estado da conta. Recarregue uma vez se ele continuar temporariamente.
7. Abra um espaço de trabalho esperado e um arquivo conhecido para conferir se o acesso continua.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Referência de identificação do perfil para confirmar o e-mail da conta cuja exclusão agendada está sendo cancelada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o e-mail do perfil após entrar de novo para aplicar o cancelamento à conta desejada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o cancelamento preserva

A prévia da exclusão conta arquivos, inclusive os da lixeira, nos espaços de trabalho que seriam destruídos com a conta. Arquivos enviados a espaços de outras pessoas ficam fora dessa contagem e sobrevivem com uma identidade de conta excluída. Cancelar antes da rotina de limpeza mantém a conta e os dados que ainda existem como estão.

Agendar a exclusão também tenta cancelar a assinatura do Stripe imediatamente, para não cobrar durante a janela de recuperação. **Cancelar exclusão não retoma essa assinatura.** Após recuperar a conta, abra Cobrança e confira se precisa de uma nova assinatura ou outra capacidade paga.

Na data marcada, uma rotina de limpeza executada a cada hora pode iniciar a exclusão definitiva. Depois que a conta e os dados dos espaços de trabalho próprios sem outros membros forem removidos, o suporte não pode reconstruí-los com esta ação de cancelamento. Considere a data agendada exibida como prazo final. Não espere a última hora.

## Solução de problemas

**No deletion is scheduled for this account.** indica que o servidor não tem mais uma data pendente. Atualize o perfil e confirme o e-mail da conta conectada. A exclusão pode já ter sido cancelada ou concluída.

Se o botão informar outro erro e o aviso continuar, tente de novo em uma sessão comum ativa no navegador. Chaves de API não podem cancelar a exclusão da conta. Ao contatar o suporte, registre a data exata agendada e o texto do erro, sem incluir senhas, códigos de exclusão ou cookies de sessão.

## Resultado esperado

O aviso de exclusão e a data agendada desaparecem. A conta e os arquivos restantes na nuvem continuam acessíveis. Cobrança mostra corretamente se é preciso iniciar o serviço pago de novo.

## Guias relacionados

- [Atualizar configurações do perfil](/account/profile-settings)
- [Revisar sessões](/account/sessions)
