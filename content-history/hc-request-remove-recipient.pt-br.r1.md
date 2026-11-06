---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "pt-br",
  "revision": 1,
  "title": "Remova um destinatário de uma solicitação de arquivos",
  "summary": "Remova um destinatário da solicitação de arquivos com segurança, entenda por que o link público pode continuar funcionando e preserve os arquivos que o endereço já enviou.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado com base em apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts e apps/api/src/lib/repo/repo-d1/requests.ts. O comportamento em produção não foi testado.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "remover destinatário de solicitação",
    "operações de solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
Remover um e-mail exclui seu registro de destinatário e invalida o token de identidade individual. Não encerra a solicitação de arquivos, não apaga os envios concluídos dessa pessoa nem torna privada a URL pública base da solicitação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Mapa de remoção claro e escuro: confira o endereço, entenda o comportamento do link, exclua a linha e verifique os arquivos mantidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira a consequência para o acesso antes de excluir a linha do destinatário, sobretudo se a mesma solicitação pública ainda aceitar envios anônimos. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Decida se basta remover o destinatário

Remova o destinatário para tirar o endereço do acompanhamento de convites ou impedir que seu token individual identifique envios. O convite antigo ainda contém a URL pública base e pode abrir enquanto a solicitação estiver ativa. Sem um token de destinatário reconhecido, o visitante pode enviar anonimamente se atender aos requisitos de senha e às regras atuais de arquivos.

Revogue a solicitação para impedir qualquer novo envio. Para mantê-la disponível a outras pessoas e acrescentar um segredo compartilhado, defina ou mude a senha. Remover uma linha, por si só, não garante que a pessoa deixe de acessar um link público copiado em outro lugar.

Os apps web, para computador e para celular permitem remover destinatários. O app para celular mostra **Remover destinatário?** e explica que os arquivos já enviados por esse endereço são mantidos. Na web e no app para computador, o controle de lixeira remove a linha sem essa tela de confirmação. Confira antes o e-mail exato.

## Etapas

1. Abra a solicitação desejada e escolha **Destinatários**.
2. Confira o endereço de e-mail completo e veja se o estado é **Pendente** ou **Enviado**. Se houve envio, identifique os arquivos antes de remover a linha de acompanhamento.
3. Decida se a solicitação pública deve continuar ativa. Se ninguém deve adicionar arquivos, revogue-a em vez de depender da remoção do destinatário.
4. No celular, escolha remover e confirme **Remover destinatário?**. Na web ou no app para computador, selecione o controle de lixeira ao lado do endereço. A mudança é imediata.
5. Atualize o painel de destinatários e confirme que o e-mail sumiu.
6. Confira **Uploads** para garantir que os arquivos anteriores continuam disponíveis. O endpoint de remoção não os exclui.
7. Se for adequado, teste o convite individual antigo em uma janela privada. Ele não deve mais corresponder à identidade daquele destinatário, embora a solicitação base ativa ainda possa carregar.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Lista com e-mail, status pending ou uploaded e controle de exclusão na linha usado para remover um destinatário." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use o endereço e o estado neste painel para não remover a identidade errada. A remoção na web não inclui uma etapa de confirmação separada. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Permissões e efeitos permanentes

Você precisa de **View all shares** ou de **View own shares** em uma solicitação que criou, e ela deve estar no escopo de pastas. Proprietários e Administradores costumam gerenciar todas as solicitações. Membros costumam gerenciar as próprias. Leitores não têm nenhuma das duas permissões. O código que exclui destinatários não impõe uma restrição específica de plano.

A exclusão da linha do destinatário não pode ser desfeita. Adicionar o mesmo endereço cria outra linha com outro token individual. Não restaura o token antigo, a data e a hora de envio nem o estado de envio. O dosya não avisa o endereço removido.

Os arquivos já aceitos ficam no armazenamento do espaço de trabalho e mantêm seus registros de envio. Excluir um destinatário é diferente de excluir ou retirar um arquivo. Também não muda o título, a mensagem, o destino, a validade, a senha, a regra de extensões, o tamanho máximo nem a contagem de vagas restantes da solicitação.

## Resultado esperado

O endereço sai do acompanhamento de destinatários, e seu token antigo deixa de fornecer a identidade verificada do destinatário. Envios anteriores ficam no espaço de trabalho. A solicitação pública continua aceitando os envios permitidos até expirar ou ser revogada.

## Solução de problemas

**A pessoa removida ainda abre o link.** É esperado em uma solicitação pública ativa. Revogue-a para fechar o acesso de todos ou defina uma senha e compartilhe o novo segredo só com os remetentes desejados.

**A linha reaparece ou não é possível remover.** Recarregue a solicitação e confirme o espaço de trabalho ativo. Você precisa poder gerenciar os próprios compartilhamentos ou todos eles e acessar o escopo de pastas da solicitação.

**Você removeu o endereço errado.** Adicione o e-mail novamente. O novo registro recebe outra URL individual e começa com um novo status de destinatário. O token excluído não pode ser recuperado.

**Parece que faltam arquivos após a remoção.** Excluir destinatários não apaga arquivos. Confira **Uploads** na solicitação, a pasta de destino original, a visibilidade de itens ocultos e a lixeira. Um arquivo excluído separadamente pode estar na lixeira. A remoção do destinatário nunca o coloca lá.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Gerencie uma solicitação de arquivos](/sharing/manage-file-request)
