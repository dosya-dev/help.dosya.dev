---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "pt-br",
  "revision": 1,
  "title": "Registrar atividade suspeita na conta para o suporte",
  "summary": "Registre os dados disponíveis de horário, dispositivo, navegador, IP e localização da sessão para o suporte, sem divulgar senhas, códigos, cookies nem chaves.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx e apps/api/src/pages/api/me/sessions/index.ts em 2026-10-14. O recebimento de solicitações pelo suporte em produção não foi testado.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "indícios suspeitos na conta",
    "revisão de sessões e segurança da conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Use **Perfil → Sessões** para identificar um login desconhecido antes de contatar o suporte. A lista abrange toda a conta e exige uma sessão autenticada no navegador.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de Active sessions com revisão de dispositivo desconhecido, selo Current e Revoke all other sessions." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Registre primeiro os detalhes da sessão suspeita. Depois, use Revoke all other sessions e aguarde Sessions revoked. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Localize a linha suspeita em **Sessões ativas**. Anote os dados disponíveis de dispositivo, navegador, IP e localização, além do tempo relativo da atividade exibido na tela. Observe se outra linha tem o selo **Atual**.
2. Registre o fuso horário do dispositivo e a URL exata do dosya ou o identificador do espaço de trabalho ou arquivo envolvido. Descreva a ação observada, quando ocorreu pela primeira vez e quando ocorreu mais recentemente.
3. Salve o texto relevante de notificações ou erros sem alterá-lo. Inclua uma captura de tela com dados sensíveis ocultos se ela esclarecer qual linha ou recurso foi afetado.
4. Selecione **Encerrar todas as outras sessões** se não reconhecer uma ou mais sessões que não sejam a atual. O sucesso exibe **Sessões revogadas** e encerra essas sessões. A sessão atual permanece.
5. Envie as evidências pelo canal privado do suporte. Exclua senhas, códigos de verificação por e-mail, códigos de verificação em duas etapas, chaves de recuperação, chaves de API, cookies de sessão, senhas de compartilhamento e dados completos de cartões de pagamento.

A ação em lote bem-sucedida exclui as outras sessões do navegador, marca os outros tokens do app para celular como revogados e agenda a invalidação do cache deles. Ela não recupera trabalho que o dispositivo afetado não salvou. Se a linha suspeita for a sessão atual, proteja a conta usando outro dispositivo confiável e mude a senha: o controle em lote preserva intencionalmente a sessão usada para fazer a requisição.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Página Sessions com dispositivo, navegador, IP ou localização, horário da última atividade e status Current para reunir evidências." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>As linhas das sessões fornecem as evidências da conta a registrar. Deixe senhas, códigos, cookies e chaves de segurança fora do relato. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O suporte recebe uma sequência de eventos reproduzível, ligada a uma sessão e a um recurso específicos, sem divulgação de credenciais reutilizáveis. Após a revogação, permanecem a sessão atual do navegador, as credenciais de Files ou File Provider vinculadas ao solicitante nesse dispositivo e as sessões autenticadas depois.

Se Sessões mostrar **Nenhuma sessão** ou não carregar, recarregue com a sessão ainda ativa e anote o horário da falha. Se a ação em lote falhar, aparecerá **Erro ao revogar.** com a mensagem do servidor. Não presuma que as sessões dos outros dispositivos foram encerradas até aparecer **Sessões revogadas**.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Responder a atividades suspeitas](/account/suspicious-activity)
