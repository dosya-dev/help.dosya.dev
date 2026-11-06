---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o impacto de excluir um espaço de trabalho",
  "summary": "Revise as contagens exatas e os impedimentos à exclusão do espaço de trabalho antes de pedir o código de e-mail válido por 15 minutos. Evite uma exclusão irreversível por engano.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com base em apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts e testes de exclusão. Nada foi excluído em produção.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "prévia da exclusão do espaço de trabalho",
    "painel e membros do espaço de trabalho",
    "excluir espaço de trabalho de armazenamento na nuvem",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
A prévia é a primeira das três etapas do processo de exclusão de espaços de trabalho do dosya e não exclui nada. Ela conta os dados em risco e mostra os impedimentos antes de enviar qualquer código de confirmação.

Só o proprietário pode abrir esse processo. Um administrador ou quem tem uma função personalizada não pode excluir o espaço, mesmo com permissões de configurações. Abrir a prévia e cancelar não muda nada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Prévia da exclusão do espaço de trabalho: contagens do impacto, impedimentos, etapa do código enviado por e-mail e confirmação do nome exato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Pare na revisão para conferir arquivos, armazenamento, pastas e pessoas. **Cancel** fecha a janela sem emitir código nem excluir conteúdo. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a prévia conta

- **Arquivos excluídos permanentemente** inclui arquivos ativos e ainda na lixeira.
- **Armazenamento liberado** é o total de bytes desses arquivos, exibido em uma unidade legível.
- **Pastas removidas** inclui a árvore de pastas removida pela exclusão em cascata.
- **Membros da equipe que perderão acesso** conta os outros membros, sem incluir o proprietário que abriu a janela.
- Links de compartilhamento, solicitações de arquivos, comentários e histórico de versões vinculados ao espaço de trabalho também são removidos.

A exclusão é impedida se houver outro membro ou se este for o último espaço de trabalho do proprietário. A prévia mostra **has_members** como orientação para remover membros ou mudar o proprietário. **last_workspace** exige criar outro espaço primeiro.

## Etapas

1. Mude para o espaço de trabalho exato que quer avaliar e abra **Configurações → Área de risco**.
2. Selecione **Excluir** ao lado de **Excluir espaço**. Não use **Sair do espaço** nem **Mudar proprietário** como substitutos: têm efeitos diferentes.
3. Aguarde **Contando o que seria excluído…** terminar. Se a prévia falhar, use o erro exibido e recarregue. Não prossiga com base na memória.
4. Compare nome do espaço, quantidade de arquivos, total de bytes, quantidade de pastas e de outros membros com seu inventário. A lixeira conta nesses totais.
5. Leia cada impedimento em vermelho. **Continuar** fica desativado até a prévia carregar e não haver impedimentos.
6. Se só quer revisar o impacto, selecione **Cancelar**. Nenhum código de e-mail é criado e o espaço continua disponível.
7. Se pretende excluir, antes exporte ou copie tudo que precisa preservar e confira os bytes no destino. Remova os outros membros. Se este for seu último espaço, crie outro de sua propriedade.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Página Team para identificar todos os outros membros que impedem a exclusão do espaço de trabalho pelo proprietário." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use Team para resolver o impedimento **other members** antes de voltar a Danger zone. Ao mudar o proprietário, o anterior deixa de poder excluir este espaço de trabalho. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se continuar após a prévia

1. **Continuar** pede um código de seis dígitos enviado ao e-mail da conta do proprietário. A mensagem identifica o espaço e repete as contagens de arquivos e membros e o tamanho.
2. **Validade e reenvio do código:** expira em 15 minutos. Um novo pedido exige esperar 60 segundos, tem limite de cinco pedidos de código de exclusão por hora e invalida qualquer código anterior ainda não usado.
3. Inserir os seis dígitos avança para a conferência do nome. O servidor só valida o código ao enviar **Excluir para sempre**.
4. Digite o nome exato do espaço. Uma divergência retorna **The workspace name you typed does not match.** e não gasta tentativa do código.
5. **Limite de tentativas:** cada envio de seis dígitos gasta uma tentativa antes da comparação. A quinta invalida o token e é recusada mesmo com o valor correto. Peça outro código depois.
6. **Excluir para sempre** inicia a remoção lógica. O espaço fica indisponível na hora. A limpeza dos objetos pode continuar em segundo plano. Nesse caso, a interface informa **Exclusão do espaço de trabalho iniciada**.

A ação é irreversível. Nem o proprietário nem o suporte do dosya.dev podem restaurar arquivos, pastas, lixeira, versões, compartilhamentos, solicitações de arquivos, comentários ou participações. Evidências de auditoria são mantidas à parte para preservar a integridade forense.

## Resolva impedimentos e erros

**This workspace still has other members.** Remova cada membro que não seja proprietário ou mude o proprietário e deixe o novo decidir. O servidor confere essa condição de novo imediatamente antes da exclusão.

**This is your only workspace. Create another one first.** Crie outro espaço de trabalho de sua propriedade. Ser membro do espaço de outra pessoa não atende a esse requisito.

**A code was just sent. Check your inbox, or wait a minute to request another.** Use a mensagem mais recente ou espere 60 segundos. Pedir códigos repetidamente invalida os anteriores.

**Your confirmation code has expired. Request a new one.** Volte à etapa de verificação e peça outro código após o intervalo de espera.

**Workspace ownership or membership changed. Review the workspace and try again.** A verificação atômica da exclusão detectou uma mudança simultânea. Feche a janela, recarregue a prévia e confira as contagens de novo.

**Failed to delete workspace. Please try again.** O lote de exclusão não foi concluído. Recarregue a conta: tentar de novo retorna a confirmação pendente ou concluída já existente, sem iniciar outra exclusão.

## Resultado esperado

Se só abrir a prévia, fechar a janela mantém intactos o espaço e todos os recursos contados. Se o proprietário concluir todas as etapas, o espaço deixa de ser acessível e seus dados não podem ser restaurados. A limpeza em segundo plano pode terminar após a aceitação da requisição.

## Guias relacionados

- [Funções no espaço de trabalho](/workspaces/roles)
- [Convide membros da equipe](/workspaces/invite-team)
