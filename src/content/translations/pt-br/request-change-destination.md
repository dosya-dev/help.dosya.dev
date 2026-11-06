---
{
  "articleId": "hc-request-change-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mude a pasta de destino de uma solicitação de arquivos",
  "summary": "Direcione futuros envios da solicitação para outra pasta do espaço de trabalho sem mover arquivos existentes. Confira regras de escopo, bloqueio, permissão e visibilidade.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido com apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts e apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "mudar destino da solicitação",
    "controles do proprietário da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
Alterar **Destino do envio** redireciona arquivos aceitos após salvar. O dosya não move entregas já armazenadas. Uma solicitação pode ter arquivos antigos na pasta anterior e mais novos na nova pasta.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="Mapa da mudança de destino com formulário de edição da solicitação, seleção de pasta, ação de salvar e conferência de envio futuro." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mude o destino de entregas futuras e confira com um envio inofensivo, mantendo os arquivos anteriores no local original. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Disponibilidade e permissões

O seletor de destino fica no app web. No computador e no celular, é possível editar o título e a mensagem da solicitação, mas as telas não oferecem controle de destino.

Quem edita precisa poder gerenciar a solicitação e ter a permissão **Enviar arquivos**. **View all shares** permite gerenciar todas. **View own shares** só permite gerenciar quando o membro conectado criou a solicitação. Proprietários e Administradores normalmente acessam todas. Membros normalmente gerenciam as próprias, e Leitores não gerenciam solicitações. Não há verificação separada de plano pago no endpoint de atualização do destino.

Um membro limitado a pastas só pode selecionar uma pasta ativa e visível na subárvore permitida. Escolher a raiz do espaço de trabalho leva à pasta de acesso restrito desse membro, sem escapar do limite de escopo.

## Etapas

1. No app web, abra **Solicitações de arquivos** e ache a solicitação correta pelo título, pelo status e pela data de criação.
2. Escolha **Editar** e abra **Destino do envio**.
3. Selecione a nova pasta. Escolha **Raiz (nível superior do espaço de trabalho)** só se as entregas futuras realmente pertencerem à raiz. Para um membro limitado, a raiz efetiva é sua pasta de acesso restrito.
4. Confira se a pasta está ativa, visível à sua função e sem bloqueio completo. Não a exclua nem bloqueie enquanto a solicitação estiver aberta.
5. Selecione **Salvar alterações**. Ao salvar com sucesso na web, aparece **Solicitação atualizada** e depois **Suas alterações foram salvas.**
6. Envie um arquivo de teste pequeno, sem dados sensíveis, pelo link existente. Encontre-o na nova pasta antes de pedir aos destinatários que continuem.
7. Confira a pasta anterior separadamente para achar entregas antigas. Mova esses arquivos manualmente só se suas regras de retenção e acesso permitirem.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Visão geral para escolher a solicitação ativa exata antes de redirecionar os próximos envios aceitos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confira bem a linha da solicitação antes de editar. O mesmo link público continua funcionando após mudar a pasta de recebimento. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como as pastas ficam após salvar

Não mudam a URL pública, as URLs dos destinatários, o título, a mensagem, a senha, a validade, a regra de extensão e os limites de tamanho e quantidade de arquivos. O dosya não envia e-mail aos destinatários sobre a mudança de destino. Quem envia normalmente vê o espaço de trabalho e as instruções da solicitação, em vez do caminho interno de pastas do proprietário.

Quando a opção **Criar uma pasta para cada pessoa que enviar arquivos** estava ativada, as futuras pastas por remetente são criadas abaixo do novo destino. A edição não as mescla com pastas por remetente no local anterior.

Envios concluídos continuam ligados aos arquivos existentes no espaço de trabalho. A visão do proprietário pode listar arquivos com locais de armazenamento diferentes. É possível reverter o destino para arquivos futuros selecionando a pasta anterior, mas isso nunca desfaz um envio já concluído.

## Resultado esperado

A solicitação mantém o endereço público existente e aceita o próximo arquivo válido na nova pasta. Entregas antigas ficam onde estão, e os destinatários não recebem aviso automático da mudança interna de roteamento.

## Solução de problemas

**O seletor não aparece.** Abra o dosya num navegador web. Os editores no computador e no celular oferecem **Editar título e mensagem**, sem seleção de pasta.

**Salvar retorna “You don't have upload permission in this workspace.”** Peça a permissão **Enviar arquivos** a um administrador do espaço de trabalho ou peça a um gestor autorizado que faça a alteração. Só a permissão de gerenciar compartilhamentos não basta para editar o destino.

**O dosya informa “Folder not found in workspace.”** A pasta pode ter sido removida, pertencer a outro espaço de trabalho, estar oculta à sua função ou fora da subárvore permitida. Selecione uma pasta visível dentro do escopo.

**A API retorna `folder_locked`.** Um bloqueio completo de pasta impede conteúdo novo. Desbloqueie a pasta ou direcione a solicitação a um destino desbloqueado antes de outro destinatário enviar.

**Um envio novo continua no local antigo.** Reabra **Editar solicitação** para conferir o destino salvo e verifique se o envio terminou após a mudança. Tudo o que foi aceito antes de salvar fica na pasta anterior por definição.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
