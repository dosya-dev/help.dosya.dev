---
{
  "articleId": "hc-request-close-collection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encerre uma solicitação de arquivos após receber os envios",
  "summary": "Confira as entregas recebidas e pendentes, revogue o link de envio da solicitação e verifique se novos envios param enquanto os arquivos já recebidos continuam disponíveis.",
  "category": "sharing",
  "articleSlug": "request-close-collection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Lista web atual de solicitações de arquivos, página de detalhes, ação Revogar, notificações de destinatários e API pública de envio conferidas com o código local e testes pertinentes em 2026-10-14. Revogar retorna a solicitação pública como indisponível, preservando arquivos recebidos. A captura de tela usa dados isolados de solicitação.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-review-uploads"
  ],
  "keywords": [
    "encerrar solicitação de arquivos",
    "parar envios de arquivos de clientes",
    "revogar link da solicitação de envio",
    "prazo de coleta de arquivos",
    "manter arquivos recebidos"
  ],
  "sourceRevision": 2,
  "sourceHash": "93635d9a5a1a44ce60c3261be47b73368ddaf8bd5e23cc12847a1cc4bb79c46b"
}
---
Encerre a solicitação quando receber tudo o que espera ou quando a URL não deva mais aceitar arquivos. No app web atual do dosya, a ação para encerrar é **Revogar**. Revogar interrompe novos envios imediatamente e mantém os arquivos já recebidos.

## Antes de começar

1. Abra **Compartilhado** e depois **Solicitações de arquivos**.
2. Confira o espaço de trabalho ativo e selecione a solicitação exata. Títulos parecidos podem apontar para pastas ou listas de destinatários diferentes.
3. Nos detalhes, confira o selo de status, a quantidade de arquivos e a validade.
4. Expanda **Recipients** se a solicitação foi enviada por e-mail. Compare as contagens **uploaded** e **pending** e procure quem ainda precisa enviar um arquivo.
5. Confira a lista de arquivos recebidos: nomes, tamanhos, dados do remetente e horários de recebimento. Baixe ou pré-visualize uma amostra inofensiva se precisar conferir o conteúdo.
6. Confirme que a pasta de destino ainda contém os arquivos recebidos. Revogar não os move para outra pasta.

Se a solicitação deve continuar aberta, mas precisa de outro prazo, senha, mensagem ou limite de envio, use **Editar**. Só use **Revogar** quando o canal público de envio precisar ser encerrado.

## Etapas: encerre a solicitação

1. Nos detalhes da solicitação ativa, selecione **Revogar**.
2. Aguarde a página recarregar e mostrar o status **Revogado**.
3. Confira se **Editar** e **Revogar** não estão mais disponíveis. A lista de arquivos continua acessível aos membros autorizados do espaço de trabalho.
4. Se houver destinatários específicos, espere que o dosya os notifique do encerramento. Contate diretamente os destinatários prioritários quando a confirmação da entrega for importante.
5. Abra a URL antiga numa janela privada. Ela deve informar que a solicitação foi revogada e não pode mostrar controles de envio.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp"><img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Página de detalhes da solicitação de arquivos do dosya com status Revoked e arquivos já recebidos ainda listados." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A visão do proprietário muda para <strong>Revoked</strong>. Arquivos já recebidos continuam disponíveis. A URL pública antiga deixa de aceitar novos envios. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A solicitação mostra **Revogado** no dosya. Abrir a URL pública retorna uma mensagem de revogação, e tentativas de envio por ela são rejeitadas. Arquivos recebidos antes da revogação ficam nos detalhes e na pasta de destino.

## Limites e detalhes importantes

- A URL deixa de aceitar envios únicos e retomáveis.
- Desbloquear com senha ou usar URLs de convite específicas do destinatário não reabre a solicitação.
- Arquivos já recebidos continuam sendo arquivos comuns do espaço de trabalho, sujeitos às permissões, aos bloqueios, à retenção e às regras de lixeira dele.
- Não é possível desfazer a revogação no app web atual. Crie outra solicitação para retomar a coleta e envie a nova URL.
- Uma solicitação expirada já está encerrada pelo prazo. A página atual não oferece **Revogar** após o fim da validade.

## Solução de problemas

**Revogar não aparece.** Confira o selo de status. Solicitações revogadas ou expiradas já estão encerradas. Em uma solicitação ativa, confirme se você a criou ou tem permissão para gerenciar solicitações de arquivos no espaço de trabalho.

**Um destinatário diz que a página antiga continua aberta.** Peça que atualize e tente um envio inofensivo. Uma página aberta antes da revogação não consegue concluir um novo envio após o servidor recusar a solicitação.

**Um arquivo chegou perto da hora da revogação.** Confira o horário de recebimento, o nome e o tamanho nos detalhes. Um envio concluído antes da revogação pode ficar. Uma transferência incompleta não pode ser retomada depois.

**Você encerrou a solicitação errada.** Revogar não é reversível. Mantenha os arquivos recebidos, crie uma substituta com destino e configurações corretos e envie a nova URL só aos destinatários pretendidos.

**Arquivos recebidos parecem ausentes.** Confira o espaço de trabalho e a solicitação ativos, limpe filtros de pesquisa e examine a pasta de destino. Contate o suporte por um canal privado com o ID da solicitação e datas e horários que não sejam sigilosos se a contagem e a lista da pasta divergirem.

## Guias relacionados

- [Crie uma solicitação de arquivos](/sharing/file-request)
- [Altere ou encerre uma solicitação](/sharing/manage-file-request)
- [Confira arquivos enviados a uma solicitação](/sharing/request-review-uploads)
