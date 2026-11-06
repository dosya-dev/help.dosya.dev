---
{
  "articleId": "hc-workspace-invite-links",
  "locale": "pt-br",
  "revision": 1,
  "title": "Usar links de convite do espaço de trabalho com segurança",
  "summary": "Crie um link reutilizável do espaço de trabalho com função, validade e limite de usos adequados. Depois, acompanhe ou revogue o link em Equipe.",
  "category": "workspaces",
  "articleSlug": "invite-links",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisadas as telas atuais de criação e gestão de links de convite de Equipe com base no app web local e na API em 2026-10-12. As capturas usam dados representativos isolados. A aceitação do link, as regras de domínio de e-mail e a entrega em produção foram verificadas pelo código atual e por testes automatizados, sem usar convite em produção.",
  "related": [
    "hc-invite-team",
    "hc-workspace-roles",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "link de convite do espaço de trabalho",
    "convite para equipe",
    "máximo de usos",
    "validade",
    "revogar convite",
    "entrar no espaço de trabalho"
  ],
  "sourceRevision": 1,
  "sourceHash": "8ec76a7fb2298c40eebaa56696ef41a47c04d2c34fae8a855da581243a711dfa"
}
---
Use um link de convite quando várias pessoas devem entrar no espaço de trabalho com a mesma função e não for preciso vincular cada convite a um e-mail. Qualquer pessoa com a URL pode tentar usá-la. Defina uma validade curta e um limite de usos realista antes de compartilhar.

Para uma pessoa específica, costuma ser mais fácil controlar um convite por e-mail. Veja o processo vinculado ao e-mail em [Convide pessoas para um espaço de trabalho](/workspaces/invite-team).

## Antes de começar

- Selecione o espaço de trabalho desejado e abra **Equipe**. Confira o nome do espaço abaixo do título da página.
- Você precisa da permissão **Convidar membros**. Se **Convidar para o espaço de trabalho** não aparecer, procure um proprietário ou membro cuja função tenha essa permissão.
- Decida a função que cada pessoa receberá ao usar o link. **Proprietário** nunca fica disponível: mudar o proprietário é uma ação separada.
- Defina quantas entradas bem-sucedidas espera e por quanto tempo o link deve valer.
- Trate a URL como credencial de acesso. Envie por um canal privado. Evite colocá-la em chamados, documentos públicos ou capturas de tela.

## Etapas: crie um link de convite

1. No app web, selecione **Equipe** na navegação do espaço de trabalho.
2. Selecione **Convidar para o espaço de trabalho** perto do canto superior direito.
3. Selecione a aba **Link de convite**.
4. Em **Função para novos membros**, escolha a função padrão ou personalizada dos novos membros. O seletor só mostra funções que você pode conceder.
5. Em **Máximo de usos**, escolha o menor número que atenda aos destinatários previstos. **Ilimitado** remove essa proteção.
6. Em **Expira**, escolha por quanto tempo a URL deve funcionar. A seleção inicial é de sete dias. **Nunca** cria um link sem prazo.
7. Selecione **Criar link de convite**.
8. Copie a URL gerada em **Compartilhar este link** e envie só às pessoas desejadas.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">
    <img src="/screenshots/workspace-invite-link-controls-2026-10-12.webp" alt="Janela Invite to workspace do dosya na aba Invite link, com controles de função, máximo de usos e validade." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Escolha a função primeiro. Depois, defina o máximo de usos e a validade antes de selecionar Create invite link. <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: acompanhe ou revogue um link

1. Volte a **Equipe** e role até **Links de convite**.
2. Confira função, número de usos e validade abaixo da URL.
3. Use o controle de copiar para enviar a mesma URL de novo. Criar outro link gera uma URL separada, com limites próprios.
4. Selecione **Revogar** se o link foi enviado ao lugar errado, já entraram pessoas suficientes ou a função deixou de ser adequada.
5. Confira **Membros** após cada destinatário esperado entrar. A linha do membro mostra a função recebida.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Página Team do dosya com membros, um convite por e-mail pendente e um link ativo com função, contagem de usos, validade e controles de copiar e revogar." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>A linha Invite links mostra quem pode entrar, quantas vezes o link foi usado e quando expira. Revogue quando não quiser permitir novas entradas. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A nova URL aparece em **Links de convite** com função, contagem de usos e validade. Uma pessoa elegível que a abre, entra na conta e aceita se torna membro com a função escolhida. A contagem de usos aumenta após uma entrada bem-sucedida.

Revogar o link impede novas entradas por essa URL. Não remove quem já entrou.

## Limites e segurança

- O link não está vinculado ao e-mail de um destinatário e pode ser encaminhado.
- O formulário web atual oferece opções prontas de usos e validade. A API recusa limites não positivos, fracionários ou grandes demais.
- Os limites de membros e as políticas de domínios de e-mail permitidos ainda valem na entrada.
- Quem criou o link não pode usá-lo para criar outra participação.
- Quem já é membro não ganha outra vaga pelo mesmo link.
- Você não pode criar um convite para uma função que conceda permissões que não possui.
- A revogação afeta o link, não membros existentes. Mude a função ou remova o membro separadamente.

## Solução de problemas

**Convidar para o espaço de trabalho não aparece.** Sua função não tem **Convidar membros**, ou o acesso a Equipe está indisponível. Peça ao proprietário para revisar sua função.

**A função necessária não aparece.** Você não pode conceder **Proprietário** nem uma função com permissões além das suas. Um proprietário pode criar ou revisar uma função personalizada adequada.

**O destinatário vê que o link expirou, foi revogado ou esgotou os usos.** Confira a linha em **Links de convite**. Se a pessoa ainda deve entrar, crie um link com limites bem definidos. Não escolha uma função com mais permissões para contornar o problema.

**O destinatário é elegível, mas não consegue entrar.** Confira o limite de membros, a política de domínios de e-mail permitidos e se já é membro. Peça a mensagem exata de erro, sem compartilhar a URL ativa do convite.

**O link foi publicado.** Revogue-o na hora. Confira **Membros** e as atividades do espaço de trabalho para identificar entradas inesperadas. Remova ou ajuste as contas que não devem ter acesso.

## Perguntas frequentes

### Posso editar um link de convite depois de criá-lo?

Não há controle de edição. Revogue o link antigo e crie outro com a função e os limites necessários.

### Mudar a função depois altera quem já entrou?

Não. A função do link vale no momento da entrada. Mude a função de um membro existente pela linha dele em **Equipe**.

### Devo usar Nunca e Ilimitado em um link permanente da equipe?

Só se você tiver um processo definido para proteger e revisar essa URL. Uma validade curta e um limite de usos reduzem o impacto de um encaminhamento acidental.

## Guias relacionados

- [Convide pessoas para um espaço de trabalho](/workspaces/invite-team)
- [Escolha funções padrão e personalizadas](/workspaces/roles)
- [Remova um membro, saia ou exclua um espaço de trabalho](/workspaces/member-removal)
