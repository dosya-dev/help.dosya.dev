---
{
  "articleId": "hc-account-data-export",
  "locale": "pt-br",
  "revision": 1,
  "title": "Solicitar a exportação dos dados da sua conta",
  "summary": "Solicite uma cópia verificada dos dados da conta, baixe o relatório e as partes ZIP em sete dias e respeite os limites de código, arquivos compactados, retenção e novas tentativas.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts e apps/api/src/lib/account/export/constants.ts em 2026-10-14. A interface de produção não foi testada.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "exportação dos dados da conta",
    "privacidade e acesso à conta",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Abra **Perfil → Privacidade → Obter uma cópia dos seus dados** em uma sessão ativa do navegador. Uma chave de API não pode consultar nem iniciar essa solicitação da conta.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Controles de Privacy com Request it, confirmação por código de seis dígitos, preparação da exportação e downloads de relatório e ZIP por sete dias." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A sequência de Privacy vai de Request it a Confirm, depois ao relatório, ao manifesto e aos arquivos compactados numerados, que expiram em sete dias. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Selecione **Solicitar**. O dosya registra uma solicitação de acesso com prazo de resposta de 30 dias e envia um código de confirmação de seis dígitos por e-mail.
2. Digite o código em **Enviamos um código por e-mail** e selecione **Confirmar**. Ele vale por 15 minutos. Só é possível reenviar a cada 60 segundos. Cinco erros invalidam o código.
3. Mantenha a página aberta enquanto aparecer **Seu código foi aceito e estamos preparando sua cópia**. Se a geração ficar parada por 15 minutos, será marcada como falha e **Tentar novamente** ficará disponível.
4. Baixe o relatório legível, o manifesto e todos os arquivos compactados ZIP numerados exibidos. Os downloads expiram sete dias após a criação.
5. Se solicitar de novo em até uma hora, o dosya devolve a cópia atual, sem percorrer os dados da conta novamente.

O relatório contém registros da conta e dos espaços de trabalho e dados estruturados em JSON/CSV. Os arquivos compactados incluem arquivos que você enviou, se houver permissão de download. O planejamento tem limite de 50.000 arquivos e divide o conteúdo em partes de 5.000 entradas ou 4 GiB, com até 10.000 registros recentes de atividade. Uma entrega incompleta permanece em aberto e informa o que ainda falta entregar.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Campos de identificação do perfil para confirmar a qual conta conectada pertencerá a solicitação de dados pessoais." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o e-mail do perfil antes de solicitar a cópia: a exportação concluída pertence à conta autenticada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O painel de privacidade registra a solicitação e o prazo. A resposta concluída disponibiliza o relatório e todas as partes dos arquivos compactados durante sua validade. Solicitar a cópia não altera arquivos, configurações nem sessões.

Se aparecer **That code is not correct**, tente o código atual antes da quinta tentativa incorreta. Para **That code has expired. Request a new one.**, use **Enviar um código** após a contagem regressiva. Preserve o registro exibido da solicitação quando a exportação expirar. O registro legal permanece, mesmo quando os links de download desaparecem.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Excluir uma conta](/account/delete-account)
