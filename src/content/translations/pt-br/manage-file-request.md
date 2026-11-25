---
{
  "articleId": "hc-request-manage",
  "locale": "pt-br",
  "revision": 2,
  "title": "Edite ou encerre uma solicitação de arquivos",
  "summary": "Altere instruções, senha, prazo, destino ou limites de uma solicitação de arquivos. Revogue-a com segurança sem perder os arquivos já recebidos.",
  "category": "sharing",
  "articleSlug": "manage-file-request",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/web/src/pages/file-request-detail.tsx, apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/notifications/requests.ts e testes específicos de rotas de solicitação. Conferidos rótulos do proprietário, controles por função, campos editáveis, notificações de prazo, recusas de destino fora da subárvore/oculto/com bloqueio completo, contagem atual de arquivos incluindo vagas reservadas de envios em andamento e os efeitos distintos no contador da exclusão do proprietário para a lixeira e da retirada pública definitiva. Conferidas revogação terminal, título da página encerrada versus erro da API, desbloqueios pessoais de uma hora por conta, envios retidos e sessões em várias partes mantendo o destino registrado. As capturas existentes da edição e do estado revogado foram inspecionadas e continuam corretas.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-change-destination",
    "hc-request-recipients",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "editar configurações da solicitação de arquivos",
    "encerrar solicitação de envio de cliente",
    "revogar link da solicitação de arquivos",
    "mudar destino da solicitação de arquivos",
    "prorrogar validade da solicitação de arquivos",
    "parar envios de clientes"
  ],
  "sourceRevision": 2,
  "sourceHash": "8a061cbcd2e6923d86ab3f61f08779ae68c97ef5f64592dc992b1fff8166298c"
}
---
Abra **Solicitações de arquivos**, escolha a solicitação e use **Editar** para envios futuros ou **Revogar** para encerrar a URL pública de envio permanentemente. Os arquivos recebidos são arquivos comuns do espaço de trabalho. Nenhuma ação os move ou exclui.

## Antes de começar

- Confira o status ao lado da solicitação: **Ativa**, **Expirado** ou **Revogado**.
- Aguarde qualquer transferência que queira manter. Cada etapa do envio em várias partes confere a solicitação de novo. Revogar ou expirar pode interromper um envio grande inacabado.
- Anote o destino atual e o contador de arquivos enviados da solicitação no servidor. **Máx. arquivos** inclui entregas concluídas e vagas reservadas por envios em andamento. O número de linhas recebidas visíveis pode ser menor que a contagem aplicada.
- Membros com funções que têm permissão para gerenciar todos os compartilhamentos podem editar solicitações de colegas. Quem tem uma função limitada aos próprios compartilhamentos só gerencia as solicitações que criou. Um Leitor normalmente não vê nenhuma ação.
- Alterar o prazo, a senha, o destino ou as regras também exige **Enviar arquivos**, pois essas configurações delegam o direito de envio a visitantes externos. Um criador que depois perde essa permissão ainda pode alterar título ou mensagem, ou revogar sua solicitação.

## Etapas

### Edite a solicitação

1. Abra **Solicitações de arquivos**, selecione o título da solicitação e confira o espaço de trabalho de destino.
2. Selecione **Editar**. Uma solicitação revogada não tem a ação Editar.
3. Altere os campos para tentativas posteriores:
   - **Título (opcional)** e **Mensagem (opcional)** substituem as instruções públicas.
   - **Senha** aceita um novo valor de ao menos oito caracteres. Deixe o campo **Deixe em branco para manter** vazio para manter o segredo atual ou selecione **Remover senha** para remover a senha do link.
   - **Expira** oferece **Keep current**, **Nunca**, **1 dia**, **7 dias**, **30 dias** e **90 dias**, conforme o caso. Alterar o prazo notifica os destinatários registrados sobre a mudança. Outras edições não enviam essa notificação.
   - **Destino do envio** direciona envios recém-iniciados à pasta selecionada. Um envio em várias partes iniciado antes da edição mantém o destino original da sessão e pode terminar lá. Entregas anteriores concluídas também ficam onde chegaram.
   - A seção **Opções avançadas** contém **Extensões permitidas**, **Tamanho máximo de arquivo (MB)** e **Máx. arquivos**. Limpar um valor remove a restrição da solicitação, mas o plano da conta proprietária e o limite total de armazenamento do espaço de trabalho continuam valendo.
4. Selecione **Salvar alterações** e aguarde **Solicitação atualizada — Suas alterações foram salvas.**
5. Recarregue a URL pública numa janela privada. Confira as instruções visíveis e, quando couber, adicione à fila um arquivo inofensivo que cumpra as novas regras.

<figure class="help-screenshot">
  <a href="/screenshots/request-edit-controls-2026-10-12.webp">
    <img src="/screenshots/request-edit-controls-2026-10-12.webp" alt="Caixa Edit request para alterar instruções ao cliente, senha, prazo, destino do envio, extensões permitidas e limites de tamanho e quantidade de arquivos." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>A caixa <strong>Edit request</strong> do proprietário altera instruções e regras para tentativas posteriores do cliente. Deixar vazio o campo da senha existente mantém essa senha. <a href="/screenshots/request-edit-controls-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Encerre a URL de envio

1. Volte ao cabeçalho de detalhes da solicitação ativa e selecione **Revogar** ao lado de **Editar**.
2. Aguarde o selo mostrar **Revogado**. Destinatários registrados são notificados do encerramento. O e-mail pode terminar de ser entregue após o status mudar.
3. Cole a URL numa janela privada. A página deve mostrar **This request was closed** em vez dos controles de envio. A requisição de metadados retorna **This file request has been revoked**, que a página pública transforma nesse título para o visitante.
4. Confira a tabela de envios e a pasta de destino. Mantenha, mova, renomeie ou exclua arquivos recebidos separadamente conforme a retenção necessária. O **Excluir** do proprietário move o arquivo para **Excluídos** e não devolve uma vaga ao contador **Máx. arquivos** desta solicitação.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp">
    <img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Detalhes da solicitação de arquivos do proprietário com status permanente Revoked e arquivos já recebidos do cliente ainda listados." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Uma solicitação encerrada mantém seu registro de entregas dos arquivos recebidos, mas remove os controles de edição e revogação. O mesmo token público não pode ser reativado. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A solicitação editada recarrega com as instruções e regras salvas. Envios recém-iniciados usam o destino atual. Uma sessão em várias partes já iniciada ainda pode terminar na pasta registrada no início. A solicitação encerrada mostra **Revogado**, recusa toda nova tentativa de envio e mantém os arquivos já recebidos no espaço de trabalho disponíveis ao proprietário.

## Efeito de cada alteração

| Alteração | Efeito no uso posterior | Material existente |
| --- | --- | --- |
| Título ou mensagem | Novos carregamentos mostram as instruções revistas | Não renomeia arquivos ou pastas recebidos |
| Senha | Novos desbloqueios exigem a nova senha ou nenhuma senha após a remoção | Uma autorização de acesso já emitida pela senha pode valer por até 30 minutos |
| Validade | A rota pública abre ou fecha no novo horário | Não altera arquivos já armazenados |
| Destino | Envios recém-iniciados chegam à nova pasta | Arquivos concluídos e sessões em várias partes já iniciadas mantêm o destino registrado |
| Extensões permitidas ou tamanho | Verificações posteriores usam os valores revistos | Arquivos concluídos não são revalidados |
| Máx. arquivos | A capacidade restante usa o contador do servidor, incluindo envios concluídos e vagas reservadas em andamento | Reduzir não exclui entregas. A exclusão do proprietário para a lixeira não reduz o contador |
| Revogar | Cada etapa futura de envio é recusada imediatamente | Arquivos recebidos e registros do proprietário ficam |

Uma solicitação expirada ainda pode ser editada. Defina **Expira** como um prazo futuro predefinido ou **Nunca** para aceitar envios de novo. A interface web só mostra **Revogar** enquanto a solicitação estiver ativa. Reabrir uma solicitação expirada torna esse controle disponível.

## Bloqueios e visibilidade do destino

O destino deve estar ativo, na subárvore permitida ao membro com acesso restrito a pastas e visível a quem edita. Uma pasta oculta ou ausente é informada como **Folder not found in workspace**. Um **bloqueio completo** configurado no destino ou em uma pasta ancestral retorna `folder_locked` e bloqueia a alteração.

Desbloquear essa pasta para seu navegador não autoriza um canal de envio público. Autorizações pessoais de desbloqueio valem para a conta conectada e duram uma hora. São ignoradas de propósito ao criar, mover ou usar uma solicitação. Um proprietário autorizado precisa remover ou mudar o bloqueio configurado, ou escolher outro destino.

## Solução de problemas

**Editar ou Revogar não aparece.** Confira se a solicitação é sua ou se sua função gerencia todos os compartilhamentos. Solicitações revogadas não podem ser editadas. As expiradas mantêm **Editar**, mas o app web esconde **Revogar** até que a validade seja prorrogada.

**Salvar regras de acesso informa falta de permissão de envio.** Sua função ainda pode gerenciar o texto ou revogar, mas não ampliar o direito público de envio. Peça ajuda a um Proprietário ou Administrador com as permissões de função personalizada adequadas.

**A página pública mostra instruções antigas.** Recarregue a URL. Uma página já aberta pode mostrar texto em cache, mas cada chamada de envio ainda aplica as regras atuais do servidor.

**Não há vagas após reduzir Máx. arquivos.** O contador inclui entregas concluídas e vagas reservadas por envios ativos. Aumente o máximo, limpe o campo para remover esse limite ou crie outra solicitação. Excluir um arquivo recebido em **Arquivos** só o move para **Excluídos** e não restaura a vaga. Só a ação **Remove** do visitante público original reduz o contador. Essa retirada exclui definitivamente o arquivo, sem recuperação na lixeira do dosya.

**Arquivos agora aparecem em dois destinos.** É esperado após mover a solicitação. Use o registro de entregas para identificar os envios. Organize as pastas antigas e novas sem presumir que a edição migrou algo.

**Um cliente estava enviando quando a solicitação encerrou.** Não presuma que progresso parcial criou um arquivo utilizável. Confira o registro de entregas do proprietário e o destino. Se não houver comprovante de entrega concluída, crie outra solicitação quando o cliente precisar tentar de novo.

## Perguntas frequentes

### Uma solicitação revogada pode ser reaberta?

Não. A revogação é irreversível para esse token. Crie outra solicitação e envie a nova URL.

### Encerrar libera armazenamento do espaço de trabalho?

Não. O **Excluir** comum do proprietário move arquivos armazenados para **Excluídos**. Eles continuam usando a alocação do espaço de trabalho até serem removidos pelo fim da retenção ou por uma exclusão definitiva. O **Remove** público é diferente: exclui definitivamente a entrega e reduz o contador da solicitação imediatamente.

### Editar a senha criptografa envios anteriores?

Não. A senha controla a entrada na página pública da solicitação. Não criptografa retroativamente arquivos do espaço de trabalho.

## Guias relacionados

- [Crie uma solicitação de arquivos para cliente](/sharing/file-request)
- [Defina tipos, tamanhos e quantidades](/sharing/request-limits)
- [Mude o destino da solicitação](/sharing/request-change-destination)
- [Convide remetentes e acompanhe entregas](/sharing/request-recipients)
- [Resolva um envio rejeitado](/sharing/troubleshoot-file-request)
