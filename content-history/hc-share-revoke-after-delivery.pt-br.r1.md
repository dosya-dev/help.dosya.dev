---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogue um link de compartilhamento após a entrega",
  "summary": "Confira os acessos de um link entregue, revogue em Compartilhado e entenda o encerramento definitivo do acesso e a preservação do registro de auditoria.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente no código em 2026-10-14 com apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx e apps/api/src/pages/api/shares/[id]/revoke.ts. Nenhuma URL foi revogada em produção. Conferência pontual em 2026-10-23 com apps/api/src/pages/api/shares/[id]/revoke.ts e apps/web/src/pages/share-analytics.tsx: o repositório confirma a revogação antes da resposta de sucesso, mas o cliente pode informar falha na requisição sem provar que a gravação não ocorreu. Diferenciadas recusa explícita e resposta incerta, com nova verificação da URL exata e do status. A data de revisão do artigo completo foi mantida. Nenhuma URL ativa foi revogada.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "revogar link de compartilhamento",
    "parar compartilhamento de arquivos",
    "desativar link entregue",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Revogue o link quando a entrega terminar, o público errado o receber ou o acesso precisar ser encerrado antes do vencimento. A revogação é definitiva. A mesma URL não pode ser restaurada, mas seu histórico de acessos continua disponível aos membros autorizados do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Sequência para encerrar um link entregue: conferir acessos, confirmar Revoke e ver a URL anterior retornar Gone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira primeiro as atividades e use a ação irreversível só no link cuja entrega precisa terminar. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Regras de permissão e escopo

O criador pode revogar seu link se a função incluir **Ver os próprios links de compartilhamento**. Quem tem uma função com **Ver todos os links de compartilhamento** pode encerrar o link de um colega. Ser membro do espaço de trabalho não basta. Um membro restrito a uma subárvore de pastas não pode gerenciar um item fora dela. Um item oculto pode resultar em **Share link not found**, sem revelar que existe.

A revogação está na lista **Compartilhado** e nas análises do link no app web, e na tela de detalhes do link no celular. Os dois diálogos de confirmação web usam **Revogar** ou **Revogar link**. No celular, aparece **Revogar este link?**.

## Etapas

1. Abra **Compartilhado**. Use **Meus**, os filtros de status e o nome do arquivo para localizar a URL entregue.
2. Selecione a linha para conferir as análises ao decidir se a entrega terminou. Confira **Registro de acessos**, **Aberturas** e **Downloads**. O registro mostra os eventos mais recentes primeiro.
3. Confira o nome do arquivo e o status do link. Não revogue outra entrega ativa com nome parecido.
4. Na lista web, use **Revogar link de compartilhamento** na linha. Nas análises, use **Revogar link**. Na tela de detalhes no celular, toque em **Revogar**.
5. Leia o aviso: todos com o link perdem acesso imediatamente e não é possível desfazer.
6. Confirme **Revogar**. Aguarde **Link revogado — O link de compartilhamento não funciona mais.** no app web ou **Revogado** no celular.
7. Abra a URL antiga numa janela sem login. O endpoint do destinatário agora retorna `410 Gone`. Criar outro link depois gera um endereço diferente.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Visão Shared do dosya com status ativo e revogado e controle de revogação por linha para um link entregue." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confira o status e o nome do item juntos antes de usar a ação destrutiva da linha. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Após a revogação

O destinatário perde acesso às pré-visualizações e aos downloads imediatamente, mesmo que ainda reste prazo ou haja downloads disponíveis no link. O registro de análises continua visível, o gráfico pode marcar a data da revogação e o registro de acessos é preservado. Por isso, revogue em vez de excluir as evidências após a entrega.

**Already revoked** com status 409 significa que outra sessão concluiu a ação primeiro. **You don't have permission to revoke this share link** indica que a função não tem o acesso necessário a links próprios ou de todos. **Associated resource not found** indica que o item necessário para autorizar a ação foi removido. Uma recusa explícita do servidor deixa o link inalterado por essa requisição. Se a resposta se perder ou for incerta, a revogação pode já ter ocorrido. Antes de tentar de novo, abra a URL exata em uma nova janela sem login e atualize o status em Compartilhado.

## Resultado esperado

O registro em Compartilhado mostra **Revogado**, a URL anterior retorna `410 Gone` e os registros antigos de acessos e downloads continuam disponíveis a membros que ainda têm permissão para ver as análises do link.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Adicione uma senha](/sharing/password-link)
