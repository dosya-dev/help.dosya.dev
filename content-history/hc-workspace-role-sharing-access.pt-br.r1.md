---
{
  "articleId": "hc-workspace-role-sharing-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conceda permissões de compartilhamento em uma função personalizada",
  "summary": "Configure uma função personalizada para criar, ver, gerenciar e analisar links. Depois teste exatamente quais controles ficam disponíveis para o membro.",
  "category": "workspaces",
  "articleSlug": "workspace-role-sharing-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com evidências do repositório local em 2026-10-14: controles de compartilhamento em role-create, acesso às páginas Arquivos e Compartilhado, autorização por criador do link, testes de análise e revogação e avisos de alteração de função. Nenhum link ativo foi alterado.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "acesso ao compartilhamento por função no espaço de trabalho",
    "permissões de compartilhamento em funções personalizadas",
    "acesso às estatísticas de links de compartilhamento",
    "compartilhamento de arquivos em equipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "7b2110e18332c44c3dd9357c6fc5d372c53650b1e649fc5aa2d48d6832f4d9c8"
}
---
O acesso ao compartilhamento tem quatro opções. Assim, uma função pode criar links sem ver os de todos os colegas ou auditar links de todo o espaço de trabalho sem receber permissões administrativas de arquivos sem relação com a tarefa. Configure os controles em conjunto e teste com uma conta de membro.

<figure class="help-screenshot"><a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp" alt="Configuração de compartilhamento de uma função personalizada, relacionando quatro permissões às ações de Files, à página Shared, à gestão e às estatísticas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Combine as permissões de compartilhamento com o acesso à página Shared conforme a função precise criar links, gerenciar os próprios ou auditar os de todos. <a href="/screenshots/workspace-role-sharing-access-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha as permissões

Em **Criar função personalizada** ou **Editar função personalizada**, as opções relevantes são:

- **Criar links de compartilhamento** mostra as ações de compartilhamento e permite criar links públicos ou privados para arquivos e pastas acessíveis.
- **Ver os próprios links de compartilhamento** permite ao membro ver estatísticas dos links que criou e editar ou revogar esses links.
- **Ver todos os links de compartilhamento** mostra links criados por qualquer membro do espaço de trabalho e autoriza gerenciar e analisar links de outros criadores.
- **Acessar compartilhados** abre a página Compartilhado. Sem essa permissão, o acesso à página é negado mesmo com outra permissão de compartilhamento ativa.

O acesso a páginas e ações é independente. Um membro com **Acessar arquivos** e **Criar links de compartilhamento** pode usar **Compartilhar** em Arquivos mesmo com **Acessar compartilhados** desativada. Por outro lado, **Acessar compartilhados** sozinha não mostra linhas de links. A função também precisa de **Ver os próprios links de compartilhamento** ou **Ver todos os links de compartilhamento**.

Use **Ver os próprios links de compartilhamento** para criadores comuns. Adicione **Ver todos os links de compartilhamento** só para quem revisa links de toda a organização. Ocultar o destino pode remover seu link da visão do membro. Um bloqueio completo pode tornar a URL do destinatário indisponível. Ver todos os links não contorna esses controles.

## Etapas

1. Abra **Configurações do espaço**, encontre a função personalizada em **Funções existentes** e selecione **Editar**.
2. Role até o grupo **Compartilhamento** e ative **Criar links de compartilhamento**, **Ver os próprios links de compartilhamento** ou **Ver todos os links de compartilhamento** conforme as responsabilidades acima.
3. Em **Acesso às páginas**, ative **Acessar compartilhados** se o membro precisar do painel de links do espaço de trabalho.
4. Confira **Acessar arquivos** e **Baixar arquivos** separadamente. As opções de compartilhamento não concedem navegação nem download de arquivos automaticamente.
5. Selecione **Salvar alterações** e confirme **Função atualizada — A função e suas permissões foram salvas.**
6. Na sessão de um membro com essa função, recarregue o dosya e abra **Arquivos** e **Compartilhado**.
7. Crie um link descartável só se **Criar links de compartilhamento** deva ser permitida. Confira se a sessão pode ver as estatísticas, editar e revogar o link.
8. Se a intenção for permitir **Ver todos os links de compartilhamento**, confira um link de teste criado por outro membro. Caso contrário, confirme se esse link fica ausente ou tem o acesso negado.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Editor de permissões de funções personalizadas com grupos Sharing e Page access para conceder criação e visualização de links e acesso à página Shared." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>As permissões de Sharing controlam as operações de links. Access Shared controla a entrada na página que lista esses links. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras e efeitos administrativos

Editar uma função personalizada exige **Gerenciar funções**. Só é possível ativar permissões que quem edita já tem. Um salvamento recusado retorna **You can't grant permissions you don't hold yourself: ...**, identifica as linhas rejeitadas e não aplica essas concessões.

Alterar a definição da função personalizada afeta todos os membros que a têm. Se ao menos uma permissão mudar, eles recebem no app o aviso **Your permissions in _workspace_ changed**, que informa quem editou, a função e as permissões concedidas e removidas. Perder uma permissão de compartilhamento pode interromper o trabalho em andamento. Peça aos membros que recarreguem antes de validar os controles.

Outro responsável autorizado pode reverter a alteração da função, mas o acesso é controlado durante o intervalo. Revogar um link de compartilhamento no teste é irreversível: a mesma URL pública não pode ser restaurada. Crie um link descartável em vez de usar um link ativo enviado a destinatários.

## Resolva problemas no teste

- Se **Compartilhar** não aparecer, em geral **Criar links de compartilhamento** está desativada ou a própria página Arquivos está indisponível.
- Uma página **Compartilhado** vazia ou com acesso negado pode indicar **Acessar compartilhados** desativada ou a ausência das duas permissões de visualização.
- Ver estatísticas do próprio link exige **Ver os próprios links de compartilhamento** ou a permissão mais ampla **Ver todos os links de compartilhamento**.
- Editar, analisar ou revogar links de outro membro exige **Ver todos os links de compartilhamento**. Ser o criador e ter **Ver os próprios links de compartilhamento** só cobre os próprios registros.
- Se os controles antigos continuarem após salvar com sucesso, recarregue a sessão do membro e tente de novo após a atualização do cache de permissões.

## Resultado esperado

O membro de teste pode criar links, abrir Compartilhado, consultar estatísticas e gerenciar registros apenas no limite das quatro opções selecionadas. Links de outros membros ficam ocultos, salvo se houver permissão de visualização de todo o espaço de trabalho.

## Guias relacionados

- [Entenda as funções](/workspaces/roles)
- [Altere a função de um membro](/workspaces/workspace-change-role)
