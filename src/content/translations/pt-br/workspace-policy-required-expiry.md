---
{
  "articleId": "hc-workspace-policy-required-expiry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exigir validade nos links de compartilhamento do espaço de trabalho",
  "summary": "Defina a validade máxima dos links de compartilhamento do espaço de trabalho, teste o limite com prazos maiores ou Nunca e diferencie esse limite da validade padrão.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-required-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Texto e comportamento conferidos em apps/web/src/pages/settings.tsx, components/share-modal.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, lib/share/expiry.ts, create.ts, update.ts e testes relacionados. A inspeção se limitou ao repositório e não alterou políticas em produção.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política de validade obrigatória do espaço de trabalho",
    "aplicação das políticas do espaço de trabalho",
    "política de validade de links de compartilhamento",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "403893c8b2768d366aa93ba1054e21e20b74387475fa97943ed0d61075fef702"
}
---
O dosya exige validade por meio de **Validade máxima de links de compartilhamento**. Com uma duração positiva nesse campo, novos links não podem ser permanentes. Uma data mais distante ou **Nunca** é reduzida ao máximo do espaço de trabalho sem aviso.

Esse limite difere de **Validade padrão de links de compartilhamento**. O padrão só preenche o valor inicial, que quem compartilha pode mudar. O máximo é o limite final aplicado pelo servidor.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp" alt="Sequência que define a validade máxima do espaço de trabalho e verifica se um novo link com Never é reduzido a esse limite." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha uma duração positiva em **Share link max expiry**, salve e confira a validade efetiva retornada para um link descartável. <a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Controles disponíveis

Em Configurações, os máximos disponíveis são: **Sem limite**, **1 dia**, **7 dias**, **30 dias**, **90 dias** e **1 ano**. **Sem limite** remove o máximo do espaço de trabalho. Não torna os links obrigatoriamente permanentes, pois a caixa de diálogo de compartilhamento ainda começa no valor padrão.

**Validade padrão de links de compartilhamento** oferece **7 dias (padrão)**, **1 dia**, **7 dias**, **30 dias**, **90 dias** e **1 ano**. Sem padrão no espaço de trabalho, a caixa de diálogo web começa em 7 dias. O padrão salvo deve ser inteiro, de 1 a 3.650 dias, sem ultrapassar o máximo do espaço de trabalho.

As funções padrão de proprietário e administrador permitem editar ambos. Uma função personalizada precisa de **Acessar configurações** e **Gerenciar configurações**. O máximo vale para links de arquivos, pastas e conjuntos e para os criados por e-mail pelo serviço comum de compartilhamento.

## Etapas

1. Ative o espaço de trabalho desejado e abra **Configurações → Segurança**.
2. Encontre **Validade máxima de links de compartilhamento**, com a descrição **Limitar a validade dos links de compartilhamento.**
3. Escolha a maior validade permitida pela política da organização e selecione Salvar ao lado.
4. Defina **Validade padrão de links de compartilhamento** sem ultrapassar o máximo. Use o padrão para orientar o compartilhamento comum, sem tratá-lo como o limite obrigatório.
5. Abra um arquivo não confidencial e crie um compartilhamento descartável. Em **Validade**, escolha de propósito **Nunca** ou uma data além do máximo.
6. Conclua o compartilhamento e confira a validade efetiva em Compartilhado ou nas análises do link. O servidor deve retornar uma data e hora não posterior a `creation time + maximum days`.
7. Edite o link descartável e tente outra validade acima do máximo. Uma edição da validade é reduzida pela mesma regra, sem mudar o token do link.
8. Selecione **Revogar** para o link de teste depois de registrar o resultado. Um link revogado não pode mais ser editado.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Configurações de Security do espaço de trabalho com Share link max expiry e Default share link expiry em linhas separadas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O máximo impõe um limite superior. O padrão ao lado só define a opção inicial na caixa de diálogo de compartilhamento. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Prazos e links existentes

O máximo é calculado no momento da criação do link ou da edição de sua validade. Um máximo de 7 dias equivale ao horário Unix atual mais 7 × 86.400 segundos. Uma validade com data deve ficar pelo menos 60 segundos no futuro e no máximo 3.650 dias a partir de agora.

Salvar outro máximo no espaço de trabalho não altera retroativamente os links que ninguém editou. Um link permanente ou de longa duração mantém a data e hora salvas até alguém editar sua validade, revogá-lo ou ele expirar por outro motivo. Audite os links atuais separadamente ao restringir a política.

Quem cria links no plano gratuito já tem um limite de uso justo de sete dias, mesmo com **Sem limite** no campo do espaço de trabalho. Quando a regra do plano gratuito e o máximo do espaço se aplicam, vale a data de validade mais próxima.

Os destinatários só podem usar o link até a validade final salva, não até o prazo excessivo que o criador tentou definir. Como a redução é feita sem aviso, confira a resposta de criação bem-sucedida. O sucesso, por si só, não prova que a data solicitada foi mantida.

## Solução de problemas

**You don't have permission: manage settings.** Obtenha acesso a Configurações e a permissão **Gerenciar configurações**, ou peça ao proprietário ou administrador que aplique o máximo.

**default share expiry cannot be longer than this workspace's share link cap of … days.** Reduza o padrão ao máximo ou abaixo dele, ou aumente o máximo primeiro.

**default share expiry days must be a whole number between 1 and 3650, or empty for no default.** Use uma opção da interface ou limpe o padrão. O máximo do espaço de trabalho continua independente.

**Expiry must be at least a minute in the future.** Escolha uma data personalizada mais distante. Diferenças entre os relógios do cliente e do servidor podem invalidar uma data e hora quase imediatas.

**Expiry cannot be more than 3650 days from now.** Escolha uma data anterior. Esse máximo absoluto de 10 anos vale mesmo se **Validade máxima de links de compartilhamento** indicar **Sem limite**.

**Um link criado antes ainda mostra Nunca.** O máximo não é retroativo. Edite a validade desse link para atender à política ou revogue-o e crie outro.

## Resultado esperado

Todo link novo do espaço de trabalho tem validade até o máximo configurado, inclusive se alguém tentar escolher **Nunca**. O padrão continua sendo uma preferência inicial visível. Os links antigos são revisados separadamente, sem presumir que mudaram.

## Guias relacionados

- [Defina políticas do espaço de trabalho](/workspaces/policies)
- [Escolha funções](/workspaces/roles)
