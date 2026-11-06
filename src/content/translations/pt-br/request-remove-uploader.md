---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "pt-br",
  "revision": 1,
  "title": "Impeça o uso de um convite para solicitação de arquivos",
  "summary": "Interrompa futuros e-mails de convite, entenda o que muda ao remover um destinatário e revogue a solicitação quando a URL de envio existente precisar parar de funcionar.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "remover remetente da solicitação",
    "controles do proprietário da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
Remover um endereço da solicitação de arquivos o tira de **Destinatários**, mas não invalida uma URL que a pessoa já tenha. Revogue toda a solicitação se o link acessível a quem o tiver precisar deixar de aceitar envios.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: encontre a linha do destinatário, remova o registro do convite, reconheça que a URL acessível a quem a tiver funciona e revogue a solicitação para encerrar o acesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova o registro do destinatário desejado. Depois, revogue toda a solicitação se a URL de envio antiga, acessível a quem a tiver, precisar deixar de aceitar arquivos. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Entre no app web, abra **Solicitações de arquivos** e escolha a solicitação a controlar. Você precisa de `view_all_shares` ou, se for o autor da solicitação, de `view_own_shares`. Membros restritos a pastas só gerenciam solicitações na subárvore permitida.
2. Escolha **Destinatários**, encontre o e-mail exato e veja se a linha mostra **Pendente** ou **Enviado**. Removê-la não remove arquivos já recebidos.
3. Use o botão vermelho de lixeira nessa linha. A linha do destinatário desaparece imediatamente. Não há confirmação, e a API retorna sucesso mesmo se outra sessão já tiver removido a linha.
4. Não considere isso uma revogação por destinatário. O token `?r=` enviado por e-mail deixa de identificar o endereço, mas o token base continua sendo uma URL de envio acessível a quem a tiver e pode aceitar envios anônimos.
5. Se o convite antigo precisar parar de funcionar, volte à linha da solicitação e escolha **Revogar**. Isso encerra toda a solicitação para todos os destinatários e futuros visitantes. A página pública passa a mostrar **This request was closed**.
6. Abra o convite antigo em uma janela privada. Um destinatário removido ainda pode acessar uma solicitação ativa. Uma solicitação revogada mostra o estado de encerramento. Crie outra solicitação para quem deve manter o acesso.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Visão geral de File requests com linhas de solicitações e o controle Recipients usado para gerenciar registros de convites." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abra **File requests** e use **Recipients** para os registros de convites. Use **Revoke** na solicitação para desativar a URL de envio acessível a quem a tiver. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Remover o destinatário só apaga o registro de acompanhamento do convite. Revogar encerra a solicitação para todos os remetentes, preserva os arquivos já entregues e não pode ser desfeito.

**A exclusão de um destinatário só emite `file_request_recipient_removed` se a linha existia.**
**A solicitação pública diz explicitamente que os arquivos já enviados ficam com o solicitante após a revogação.**

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação](/sharing/manage-file-request)
