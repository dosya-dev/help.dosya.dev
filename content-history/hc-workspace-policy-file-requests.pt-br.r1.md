---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar controles de solicitações de arquivos na política do espaço de trabalho",
  "summary": "Controle a exposição das solicitações de arquivos com permissões de funções e limites por solicitação. Confira se os envios de convidados respeitam pasta, quantidade, tamanho, tipo e validade.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts e packages/test-harness/tests/file-requests.int.test.ts. Nenhuma solicitação em produção foi criada.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política de solicitações de arquivos do espaço de trabalho",
    "aplicação das políticas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
O dosya não tem uma opção para desativar todas as solicitações de arquivos do espaço de trabalho. Controle esse canal público de envio com permissões das funções, alcance do destino e limites de cada solicitação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: permissões da função, destino seguro no alcance permitido, proteções por solicitação de arquivos e teste de envio permitido seguido de revogação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aplique o acesso mínimo necessário e limites explícitos. Quantidades de arquivos negativas ou não inteiras são recusadas antes do teste da URL pública descartável. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Criar uma solicitação exige **Enviar arquivos**, pois a URL delega direitos de envio a convidados não autenticados.
- Listar solicitações usa **Ver os próprios links de compartilhamento** ou **Ver todos os links de compartilhamento**. A restrição a pastas também filtra os destinos visíveis.
- Use um destino descartável fora do Vault e de qualquer pasta com bloqueio completo.

## Etapas

1. Abra o editor de funções personalizadas e decida quais funções podem ter **Enviar arquivos** e consultar seus próprios registros compartilhados ou todos eles.
2. Salve a função com o acesso mínimo necessário e recarregue a sessão de um membro de teste com essa função.
3. Abra **Solicitações de arquivos** e crie uma solicitação descartável com destino a uma pasta ativa no alcance desse membro.
4. Defina um título claro e os controles necessários: validade, máximo de arquivos, tamanho máximo por arquivo, lista de extensões permitidas, senha e e-mails dos destinatários.
5. Abra a URL de convidado retornada em uma sessão privada e envie uma amostra permitida e outra feita para ultrapassar um limite escolhido.
6. Confira se só o envio permitido aparece no destino. Revogue depois a solicitação para que sua URL pública pare de aceitar arquivos.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência para revisar controles de solicitações de arquivos: políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para revisar controles de solicitações de arquivos: políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Limites aplicados

A senha precisa ter pelo menos oito caracteres. Valores negativos de validade ou tamanho e quantidades de arquivos negativas ou não inteiras são recusados. Até 100 e-mails válidos de destinatários são processados. Endereços reservados do serviço são recusados, em vez de ignorados sem aviso.

A solicitação não pode ter um destino inexistente, de outro espaço de trabalho, oculto, no Vault ou com bloqueio completo. O criador restrito a uma pasta só acessa sua subárvore. Envios de convidados também seguem regras de extensão, tamanho por arquivo, armazenamento, simultaneidade e bloqueio do espaço.

## Resultado esperado

O membro autorizado só pode criar e ver os registros de solicitações previstos. O arquivo válido do convidado chega à subárvore escolhida, a amostra inválida é recusada, e a revogação impede novos envios pela URL.

## Solução de problemas

**You don’t have upload permission in this workspace.** Conceda **Enviar arquivos** só se a função deva delegar envios a convidados.

**Destination folder not found** ou **folder_locked.** Escolha um destino visível e ativo fora do Vault e de bloqueios completos.

**O membro vê uma lista de solicitações vazia.** Ele não tem **Ver os próprios links de compartilhamento** nem **Ver todos os links de compartilhamento**, ou esses destinos ficam fora das pastas a que ele tem acesso.

## Guias relacionados

- [Defina políticas do espaço de trabalho](/workspaces/policies)
- [Escolha funções](/workspaces/roles)
