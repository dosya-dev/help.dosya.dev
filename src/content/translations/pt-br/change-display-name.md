---
{
  "articleId": "hc-change-display-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Alterar o nome de exibição da conta",
  "summary": "Atualize o campo Nome completo em todos os espaços de trabalho, entenda o limite de 80 caracteres e confira o nome salvo sem alterar seu e-mail ou senha.",
  "category": "account",
  "articleSlug": "change-display-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com apps/web/src/pages/profile/identity.tsx, apps/api/src/pages/api/me/name.ts, packages/shared/src/validation/policy.ts e apps/api/src/pages/api/me/name.unit.test.ts. Nenhuma requisição chegou a serviços de produção ou a um provedor de identidade.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "alterar nome de exibição",
    "nome completo dosya",
    "nome do perfil da conta",
    "conta de armazenamento em nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a21f275c32bdebad7598a8fc022c1b4fcfdaea8caa1da5bf29edec9c4d3c56ef"
}
---
Seu nome de exibição no dosya é o **Nome completo** em **Perfil → Identidade**. Ele fica visível para colegas em todos os espaços de trabalho: ao salvar, o nome associado à conta muda onde quer que apareça. Isso não altera o e-mail, a senha de login nem a propriedade dos espaços de trabalho ou arquivos.

Nomes podem conter espaços, apóstrofos, hífens e caracteres Unicode. O dosya remove espaços nas extremidades e caracteres de formatação invisíveis, normaliza o texto salvo e permite até **80 caracteres**. Um valor vazio ou só com caracteres invisíveis retorna **Name is required**; acima do limite, retorna **Name is too long (max 80 chars)**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/change-display-name-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de Profile Identity para substituir Full name e salvar o nome de exibição de toda a conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Edite <strong>Full name</strong>, salve uma vez e confira o cabeçalho da conta sem alterar <strong>Email address</strong>. <a class="workflow-map-full" href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-light-href="/screenshots/change-display-name-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/change-display-name-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Identidade**. No layout compacto da web, abra **Perfil** e escolha **Identidade**.
2. Confira o e-mail abaixo do nome atual para editar a conta desejada.
3. Em **Nome completo**, insira o nome que seus colegas devem ver. O resultado normalizado deve ter até 80 caracteres.
4. Selecione **Salvar** ao lado do campo.
5. Aguarde a confirmação **Salvo — Seu nome foi atualizado.**
6. Recarregue **Identidade** e abra um espaço de trabalho onde outro membro possa ver o nome da sua conta.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Configurações de Identity com Full name da conta, controle Save e linha Email address inalterada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O campo <strong>Full name</strong> define o nome compartilhado da conta; a linha separada <strong>Email address</strong> continua sendo o endereço de acesso e cobrança. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda ao salvar

O valor atualizado é gravado na conta. Os registros de identidade em cache para autenticação no navegador e no celular são invalidados. Assim, a próxima leitura da identidade pode retornar o novo nome nos diferentes clientes. As sessões existentes continuam conectadas.

O nome pode aparecer nas listas de membros dos espaços de trabalho, convites, atividades de compartilhamento ou outras telas de colaboração. Como ele pertence à conta, você não pode definir um nome de exibição pessoal diferente para cada espaço de trabalho.

## Solução de problemas

Se nada acontecer ao selecionar **Salvar**, remova o conteúdo composto apenas de espaços em branco. Se um nome longo for rejeitado, reduza-o a 80 caracteres ou menos. Uma requisição que falhar exibe **Não foi possível atualizar** e a mensagem do servidor, ou **Não foi possível salvar a alteração.** quando não há motivo específico.

Se uma tela aberta ainda mostrar o nome antigo, atualize-a após a notificação de sucesso. Se o e-mail mudou ou um código de verificação foi solicitado, você está usando o controle separado de alteração de e-mail; cancele esse fluxo antes de continuar.

## Resultado esperado

O novo nome de exibição aparece ao atualizar a página e nas telas de colaboração da conta. O e-mail de login e as sessões ativas continuam iguais.

## Guias relacionados

- [Atualizar as configurações do perfil](/account/profile-settings)
- [Revisar sessões](/account/sessions)
