---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher com cuidado o destino da importação da nuvem",
  "summary": "Confirme o espaço de trabalho ativo e o destino na raiz indicado no seletor antes de importar. Depois, confira com segurança cada raiz selecionada em Arquivos do dosya.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx e apps/api/src/pages/api/cloud/imports/index.ts. Os destinos em produção não foram alterados.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "destino da importação da nuvem",
    "importar para a raiz do espaço de trabalho",
    "pasta da migração de armazenamento na nuvem",
    "espaço de trabalho ativo no dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
As páginas disponíveis de integração com Google Drive, OneDrive e Dropbox importam para a **raiz do espaço de trabalho ativo no dosya**. O seletor do provedor ainda não tem um controle para escolher a pasta de destino no dosya. O caminho de navegação percorre a conta do provedor, sem escolher uma pasta no dosya.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Conferência do destino com o espaço de trabalho ativo no dosya, seleções no provedor e rodapé do seletor confirmando a importação para a raiz do espaço." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha o destino trocando o espaço de trabalho ativo antes de abrir o seletor do provedor. Depois, leia no rodapé o destino na raiz. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

Você precisa ser membro do espaço de trabalho de destino, e sua função deve permitir enviar arquivos. A requisição de início retorna **Not a member of this workspace** se você não for membro e **No upload permission** se a função não permitir adicionar arquivos.

Organize ou renomeie as pastas não excluídas do destino que se mesclariam sem querer com as raízes selecionadas no provedor. O importador reutiliza uma pasta com o mesmo nome e a mesma pasta pai. Não cria uma cópia instantânea isolada da migração para cada tarefa.

## Etapas

1. Use o seletor de espaços de trabalho do dosya para escolher o destino antes de abrir a integração.
2. Abra **Integrações**, escolha Google Drive, OneDrive ou Dropbox e use **Importar** na conta conectada desejada.
3. Navegue na hierarquia de pastas do provedor de nuvem. Se houver várias contas conectadas, confira o e-mail no seletor antes de marcar algo.
4. Selecione os arquivos e as raízes de pastas necessários. Uma pasta marcada traz toda a subárvore, mesmo sem estar expandida no diálogo.
5. Antes de enviar, leia o rodapé. Ele deve dizer **Selecionados: N · importando para raiz do espaço**. O `N` conta as raízes marcadas, não o total final de arquivos.
6. Escolha **Importar**. O botão muda para **Iniciando...** durante o envio da requisição. Depois, o dosya mostra **Importação iniciada** com **De account@example.com** quando a conta é conhecida.
7. Após **Importação concluída**, volte a **Arquivos** e confira a raiz do espaço de trabalho. Arquivos selecionados diretamente ficam ali. Cada pasta marcada corresponde a uma pasta raiz com seu nome, mas uma pasta não excluída com esse nome pode ser reutilizada.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Seletor do Google Drive com itens de origem marcados e o rodapé que indica a raiz do espaço de trabalho no dosya como destino." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O caminho de navegação do provedor identifica o local de origem. O rodapé do seletor informa o destino atual no dosya. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Se precisar de uma subpasta como destino

Não deduza um caminho no dosya pelo caminho de navegação do provedor. A página de integração envia `workspace root` como destino, e este fluxo não oferece seletor de subpastas. Importe um conjunto controlado para o espaço de trabalho correto, confira a conclusão e mova os arquivos entregues e as pastas raiz em **Arquivos**, com suas permissões normais para mover.

Iniciar a tarefa registra seu espaço de trabalho e destino. Trocar depois o espaço de trabalho visível não redireciona a importação em andamento. Volte ao espaço de trabalho escolhido no início para acompanhar e conferir a importação.

## Solução de problemas

- **Não foi possível iniciar a importação** seguido de **No upload permission** exige mudar a função. Reconectar o provedor não muda as permissões no dosya.
- **Destination folder not found** se aplica a clientes que enviam um ID de pasta pela API de importação. As páginas atuais de integração dos provedores não enviam esse ID e usam a raiz.
- **Reconecte esta conta antes de importar.** indica que a autorização do provedor está desatualizada. Escolha **Reconectar**, conclua o processo no provedor e reabra o seletor.
- Um aviso de limite de requisições informa **retrying automatically in Ns**. Aguarde essa contagem regressiva em vez de criar tarefas duplicadas.

Mover depois o conteúdo importado é uma alteração separada na nuvem. Confira a árvore movida antes de excluir material duplicado na origem ou no destino. A importação em si lê o provedor, sem remover dados dele.

## Resultado esperado

A importação usa a raiz do espaço de trabalho que estava ativo ao enviar a seleção. A tela Arquivos do dosya mostra as seleções diretas na raiz e cada pasta selecionada do provedor sob uma pasta raiz local com seu nome. Uma raiz existente com o mesmo nome é reutilizada intencionalmente quando for o caso.

## Guias relacionados

- [Conectar uma conta da nuvem](/integrations/connect-cloud-account)
- [Navegar nos arquivos do provedor](/integrations/cloud-import-browse-provider)
