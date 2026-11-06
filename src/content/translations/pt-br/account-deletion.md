---
{
  "articleId": "hc-account-deletion",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir sua conta dosya",
  "summary": "Confira o que a exclusão da conta remove, resolva impedimentos nos espaços de trabalho, agende com um código por e-mail ou cancele durante o prazo de espera.",
  "category": "account",
  "articleSlug": "delete-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados os fluxos de prévia, confirmação, prazo de espera e cancelamento da exclusão da conta no app web atual e na API locais em 2026-10-12. A captura de tela usa dados representativos isolados de uma conta.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "excluir conta",
    "encerrar conta",
    "exclusão da conta",
    "código de exclusão",
    "cancelar exclusão",
    "espaço de trabalho próprio"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab1fbb24ad2969ff9f957736ee59f32bf64155d3705c173c0e3fc2e97a2a7882"
}
---
Excluir sua conta remove permanentemente a conta e seus dados após um prazo de espera. O dosya mostra um resumo antes de enviar o código de confirmação, para você copiar os dados e resolver primeiro as questões de propriedade dos espaços de trabalho.

## Antes de começar

- Baixe os arquivos, registros de cobrança e dados da conta que precisar guardar.
- Confira cada espaço de trabalho de que você é proprietário. Se houver outros membros, a exclusão fica bloqueada até você mudar o proprietário ou remover esses membros.
- Se quiser apenas encerrar um plano pago ou sair de um espaço de trabalho, use os controles de cobrança ou de membros desse espaço.
- Mantenha o acesso ao e-mail da conta. O dosya envia para ele um código de confirmação de seis dígitos.
- Não comece enquanto houver envios, transferências ou downloads importantes em andamento.

## Passos: revisar e agendar a exclusão da conta

1. Entre no dosya e abra **Perfil**.
2. Selecione **Excluir conta**.
3. Revise o resumo da exclusão: número de espaços de trabalho de que você é proprietário, arquivos, prazo de espera e impedimentos.
4. Se o dosya indicar um espaço de trabalho que impede a exclusão, abra-o e mude o proprietário ou remova os membros restantes. Volte à página de exclusão e atualize o resumo.
5. Selecione a opção para solicitar o código de confirmação.
6. Abra a mensagem enviada ao e-mail da conta e digite o código de seis dígitos. O código expira. Solicite outro se ele não for mais aceito.
7. Confirme a solicitação de exclusão. O dosya agenda a exclusão e encerra sua sessão.

<figure class="help-screenshot"><a href="/screenshots/account-delete-review-2026-10-12.webp"><img src="/screenshots/account-delete-review-2026-10-12.webp" alt="Página Delete account do dosya com espaços de trabalho próprios, arquivos, prazo de espera e impedimentos à exclusão antes da confirmação." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Leia todo o resumo da exclusão antes de solicitar o código por e-mail. Os valores exibidos são dados representativos isolados. <a href="/screenshots/account-delete-review-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O dosya confirma o agendamento da exclusão, mostra a data definitiva e encerra sua sessão. O prazo de espera atual aparece no seu próprio resumo de exclusão. Não o calcule com base neste guia.

Você pode entrar de novo antes desse prazo e cancelar a exclusão agendada. Após o cancelamento bem-sucedido, a conta continua ativa e você pode usá-la normalmente.

## Limites e consequências

- A ação se aplica à conta inteira. Ela vai além de cancelar uma assinatura ou sair de um espaço de trabalho.
- Não é possível agendar a exclusão enquanto um espaço de trabalho seu ainda tiver outros membros.
- Tudo que o resumo da exclusão abrange é destruído ao fim da contagem regressiva. Trate esse prazo como definitivo.
- O código de confirmação só comprova o acesso ao e-mail. Ele não contorna impedimentos dos espaços de trabalho.
- Se usar o Vault, faça as cópias locais necessárias enquanto ainda puder desbloquear os arquivos criptografados.

## Solução de problemas

**A página diz que um espaço de trabalho impede a exclusão.** Abra o espaço indicado. Mude o proprietário para outro membro adequado se o espaço precisar continuar, ou remova os outros membros se ele for ser excluído com a conta. Depois, recarregue o resumo.

**O código não chegou.** Confirme o e-mail exibido, confira as pastas de spam e os filtros, aguarde alguns minutos e solicite outro código. Use apenas o código válido mais recente.

**O código foi recusado.** Digite os seis dígitos, sem espaços antes ou depois. Solicite outro se o código expirou ou se você pediu um código mais recente.

**Você mudou de ideia.** Entre antes do prazo de exclusão exibido e use a ação de cancelamento. Se o prazo já passou, não é possível reverter a exclusão pelo fluxo de cancelamento.

**Você só precisa encerrar a cobrança.** Volte às configurações de cobrança do espaço de trabalho afetado. Não agende a exclusão da conta apenas para encerrar um plano.

## Guias relacionados

- [Atualizar as configurações do perfil](/account/profile-settings)
- [Redefinir sua senha](/account/reset-password)
- [Recuperar o acesso quando a verificação em duas etapas não está disponível](/account/two-factor-recovery)
