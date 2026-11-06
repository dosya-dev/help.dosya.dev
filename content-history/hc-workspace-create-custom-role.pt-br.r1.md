---
{
  "articleId": "hc-workspace-create-custom-role",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma função personalizada no espaço de trabalho",
  "summary": "Crie uma função personalizada com permissões precisas, condições de acesso e limites de uso. Depois confirme se ela está disponível para atribuição no espaço de trabalho.",
  "category": "workspaces",
  "articleSlug": "workspace-create-custom-role",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código local em 2026-10-14: editor de funções personalizadas, registro de permissões, APIs de criação e edição de funções, limites de concessão, validadores e testes de integração de funções. Nenhuma função foi criada em produção.",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "criar função personalizada no espaço de trabalho",
    "permissões de funções personalizadas",
    "condições de acesso ao espaço de trabalho",
    "funções no armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f8c6b874040d41c4d8ea7924ca8b436a99f948a5974df466014ecd194f65d3eb"
}
---
Uma função personalizada combina permissões do espaço de trabalho com restrições opcionais de rede, horário e uso. Crie uma quando as funções predefinidas de proprietário, administrador, membro e leitor forem amplas ou limitadas demais para a tarefa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" alt="Criação de função personalizada no espaço de trabalho: nome, permissões, condições de acesso, limites de uso e conferência antes da atribuição." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina só as permissões necessárias, adicione os limites de operação e salve a função antes de atribuí-la a alguém. <a class="workflow-map-full" href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-create-custom-role-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos e limites

Quem cria precisa ser membro do espaço de trabalho e ter **Gerenciar funções**. Só pode ativar permissões que já tem. As linhas de permissões que você não tem ficam desativadas com **Você não tem esta permissão, então não pode concedê-la.** Se uma requisição desatualizada ou manipulada contornar a interface, o servidor informa as chaves não permitidas.

Escolha um nome de função com 1 a 50 caracteres. Uma nova função começa com todas as permissões desativadas e é criada como função personalizada específica daquele espaço de trabalho. Salvá-la não a atribui a nenhum membro atual ou convidado.

O editor agrupa 36 controles em **Arquivos**, **Pastas**, **Compartilhamento**, **Equipe**, **Identidade do espaço de trabalho**, **Limites do espaço de trabalho**, **Geral do espaço de trabalho**, **Gerenciamento de arquivos**, **Acesso às páginas** e **Acesso aos protocolos**. Uma ação e a página que a oferece podem ter permissões separadas. Por exemplo, **Criar links de compartilhamento** e **Acessar compartilhados** atendem partes diferentes do fluxo de trabalho.

## Etapas

1. Abra **Equipe** e selecione **Criar função personalizada** em **Guia de funções**, ou abra **Configurações do espaço** e a seção de funções.
2. Em **Identidade da função**, preencha **Nome da função** com um nome específico, como `External reviewer`.
3. Em **Permissões**, ative só as ações e páginas necessárias para a tarefa. Confira com atenção controles destrutivos como **Excluir qualquer arquivo**, **Gerenciar funções**, **Bloquear arquivos e pastas** e **Ocultar arquivos e pastas**.
4. Se precisar de restrições de rede, adicione valores CIDR separados por vírgulas em **Faixas de IP permitidas**. Requisições REST e de sincronização avaliam o endereço da requisição. WebDAV e S3 aplicam a condição nos gateways. SFTP recusa acesso à função com lista de IPs permitidos, pois seu gateway não verifica o endereço original do membro.
5. Se desejar, ative **Restringir aos horários de atividade** e escolha fuso horário, dias da semana e horários de início e fim.
6. Em **Limites de uso**, deixe um campo vazio para não limitar a medida ou defina valores positivos em **Requisições por minuto**, **Saída de dados por dia (GB)**, **Tamanho máximo de arquivo (MB)** e **Máx. de transferências simultâneas**.
7. Selecione **Criar função** e aguarde **Função criada — Sua nova função está pronta para ser atribuída.**
8. Em **Funções existentes**, confirme se a nova linha tem a marca **personalizada** e se a contagem de permissões ativas corresponde à sua revisão.

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="Editor de funções personalizadas com identidade, permissões por categoria, condições de acesso opcionais e campos de limites de uso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O editor salva permissões e restrições em conjunto; campos de uso vazios indicam que a função não limita aquela medida. <a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como as restrições se combinam

As condições da função valem para todos os membros que a recebem. As restrições de cada chave de API se combinam com as da função. Nenhuma camada amplia a outra. Os quatro limites de uso abrangem todos os protocolos. A lista de IPs permitidos vale para REST, sincronização, WebDAV e S3 e impede o uso de SFTP com essa função, pois ele não verifica o endereço original do cliente.

Criar a definição não notifica ninguém, pois a função ainda não foi atribuída. Se um administrador editar depois as permissões de uma função personalizada em uso, todos os membros que a têm recebem uma notificação no app sobre o que ganharam e perderam. Alterações nas condições ou nos limites de uso não geram esse aviso de mudança de permissões atualmente.

## Resolva um erro na criação

- **Role name is required** indica que o nome está vazio após remover espaços das extremidades.
- **Role name too long (max 50)** exige um nome menor.
- **You don't have permission to manage roles** indica que sua função não tem **Gerenciar funções**.
- **You can't grant permissions you don't hold yourself: ...** lista as permissões acima do seu limite. Desative essas opções ou peça ao proprietário que crie a função.
- **Não foi possível acessar o servidor. Confira sua conexão e tente novamente.** Nada foi confirmado. Reconecte-se e envie de novo.

Só é possível excluir uma função personalizada depois de atribuir outra função a todos os membros e revogar todos os convites pendentes ou links de convite ativos que a usem. A exclusão remove a definição permanentemente. Faça a reatribuição antes da limpeza.

## Resultado esperado

A função personalizada aparece em **Funções existentes**, mostra a contagem de permissões prevista, mantém as condições de acesso e os limites numéricos e fica disponível nos seletores de função de membros e convites elegíveis.

## Guias relacionados

- [Entenda as funções](/workspaces/roles)
- [Altere a função de um membro](/workspaces/workspace-change-role)
