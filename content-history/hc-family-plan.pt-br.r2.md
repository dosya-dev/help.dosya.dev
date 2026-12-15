---
{
  "articleId": "hc-family-plan",
  "locale": "pt-br",
  "revision": 2,
  "title": "Configurar e gerenciar um plano Família",
  "summary": "Compartilhe um armazenamento pago com a família, gerencie as cinco vagas incluídas e os convites, reserve espaço para uma pessoa, acompanhe o uso e entenda o que acontece quando alguém sai.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Código revisado em 2026-10-15: cartão atual do plano Família em Cobrança, rotas e testes da API de família, lógica do armazenamento compartilhado, bloqueio da finalização da compra e migrações 0401 e 0402. Nenhum convite, remoção, compra ou alteração de família em produção foi realizado. Seção de reservas verificada no código em 2026-12-13 com family-card.tsx, family-reservation-dialog.tsx, os textos family.*, reservation.ts e setFamilyReservation. Nenhuma reserva foi criada em produção.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "plano Família dosya",
    "armazenamento na nuvem para a família",
    "compartilhar armazenamento com familiares",
    "plano de armazenamento familiar",
    "convidar membro da família",
    "armazenamento compartilhado na nuvem",
    "reservar armazenamento familiar",
    "limite de armazenamento familiar"
  ],
  "sourceRevision": 2,
  "sourceHash": "1786ff10de5836db7bfb66ae967342ea4db9d5c84ed983f1e6f5ace36d09d474"
}
---
Todo plano pago do dosya permite compartilhar a cota de armazenamento e a cobrança com familiares. Quem paga recebe **cinco vagas incluídas** e não ocupa uma delas. É possível comprar vagas extras em Cobrança quando a assinatura permite, até o limite exibido na janela de compra.

Cada participante mantém sua própria conta dosya. O cartão Família explicita o limite de privacidade: **“Seus arquivos continuam privados; somente o armazenamento e a cobrança são compartilhados.”** Participar não dá acesso aos espaços de trabalho ou arquivos de outros familiares.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Fluxo de trabalho do plano Família: elegibilidade de quem paga, convite, uso compartilhado e remoção ou saída segura de membros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use Members para vagas e convites. Confira Usage antes de adicionar ou remover alguém do armazenamento compartilhado. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos: convidar e verificar um membro

1. Entre na conta que paga, abra **Cobrança** e encontre o cartão **Plano familiar**.
2. Abra **Membros** e confira a contagem de vagas usadas. Convites pendentes contam para o limite disponível.
3. Insira o e-mail da conta do destinatário e escolha **Convidar**. O convite expira em sete dias.
4. Peça ao destinatário que abra e aceite o convite conectado com o mesmo e-mail verificado.
5. Volte a **Membros** e confirme que a linha está ativa, em vez de **Convite enviado**. Use **Uso** para ver a contribuição de cada pessoa ao total compartilhado.
6. Confirme que ambas as contas mostram o mesmo armazenamento familiar compartilhado e que cada pessoa só vê o conteúdo permitido por suas próprias permissões nos espaços de trabalho.

## Controles de quem paga

Quem paga pode reenviar ou revogar um convite pendente ou remover um membro ativo. A vaga fica ocupada enquanto o convite estiver pendente. Se todas as vagas incluídas estiverem ocupadas, remova um membro ou revogue um convite não usado antes de adicionar outra pessoa.

Quando a assinatura permite, **Comprar mais vagas para a família** abre a janela de adicionais. O catálogo permite até dez vagas extras, e o cartão Família mostra vagas incluídas e extras separadamente. Se a assinatura terminar com a família acima da capacidade, ninguém sai automaticamente. Novos convites aguardam até a contagem voltar ao limite atual ou a capacidade ser restabelecida.

Remover um membro ativo devolve a conta dele ao Free. Os arquivos não são transferidos para quem paga nem excluídos durante a remoção. Confira **Uso** antes de agir para que a pessoa saiba se o total que armazena excede a cota do Free.

## Reservar armazenamento para uma pessoa

Por padrão, todos na família dividem um único armazenamento compartilhado, então uma pessoa pode ocupar espaço com que as outras contavam. Quem paga pode **reservar** armazenamento para um membro ativo. A reserva faz duas coisas ao mesmo tempo: o espaço fica guardado para essa pessoa e também passa a ser o limite dela. A janela diz isso diretamente: **“Este espaço fica reservado para [nome] e também é o limite dessa pessoa. Ninguém mais da família pode usá-lo.”**

1. Entre na conta de quem paga, abra **Cobrança** e encontre o cartão **Plano familiar**.
2. Ao lado de um membro ativo, escolha **Reservar**. Convites pendentes só podem receber reserva depois de aceitos.
3. Defina a quantidade em GB inteiros com os botões de menos e mais, ou digite o valor. A janela mostra quanto a pessoa usa agora e o máximo que você pode reservar para ela. **Máx.** preenche esse número.
4. Escolha **Reservar [tamanho]**. Depois disso, o botão ao lado do membro mostra o tamanho reservado no lugar de **Reservar**. Escolha esse botão para mudar a quantidade e depois escolha **Salvar [tamanho]**.

O máximo que você pode reservar para uma pessoa é o armazenamento do plano menos o que já está reservado para os demais. Se a quantidade não couber, a janela mostra **“Só há [tamanho] livres para reservar para [nome]. Reduza a reserva de outra pessoa para liberar mais.”** Reduzir uma reserva sempre funciona, mesmo quando as reservas passam do total do grupo familiar.

Se você reservar menos do que a pessoa já armazena, nada é excluído. Os envios dela param até que o uso fique abaixo da nova quantidade, e a janela avisa você antes de salvar.

O membro vê **Reservado para você por [quem paga]** e **“Este espaço é só seu. Os envios param em [tamanho].”** Quem não tem reserva divide o que sobra, mostrado como **Livre para todos**. O espaço reservado que ainda não foi usado aparece como **Reservado, sem uso**.

Para encerrar uma reserva, escolha **Remover reserva**. Os arquivos da pessoa continuam, e ela volta a dividir o espaço livre do grupo familiar. Reservas exigem um plano pago: se o plano de quem paga terminar, as reservas deixam de valer junto com o resto do plano familiar.

## Controles e consequências para membros

O membro vê o selo **Compartilhado com você** e pode escolher **Sair do plano familiar**. A confirmação explica que a conta volta ao Free com **5 GB**. Nada é excluído na saída, mas os envios pausam se a pessoa armazenar mais de 5 GB, até reduzir o uso ou escolher um plano pago.

Um membro não pode comprar um plano separado antes de sair. A finalização da compra retorna **“Leave the family plan before buying a plan of your own”** enquanto a conta ainda usa o armazenamento de quem paga.

Encerrar ou reembolsar a assinatura de quem paga também devolve os membros ativos às regras do Free. Confira [as consequências do reembolso](/account/request-refund) antes de reverter um pagamento recente da assinatura familiar.

## Resultado esperado

Quem paga vê a conta que aceitou o convite como ativa em Membros. Ambos veem o total compartilhado, e nenhuma conta ganha acesso aos arquivos privados da outra pessoa.

## Solução de problemas

**O convite informa que expirou.** O destinatário deve pedir a quem paga que o reenvie. O link renovado ganha um novo prazo de sete dias.

**O formulário diz que a pessoa já está em uma família.** Cada conta só pode participar de um grupo familiar. É preciso sair do atual antes de entrar em outro.

**Convidar está desativado.** Confira se todas as vagas estão ocupadas, se há convite pendente, se a família excede a capacidade ou se o plano pago de quem paga terminou.

**O uso parece maior que os arquivos de quem paga.** O número inclui os dados armazenados de quem paga e de todos os membros ativos do grupo familiar.

**Um membro não consegue enviar arquivos mesmo com espaço livre no grupo familiar.** Talvez tenha atingido a própria reserva. Quem paga pode aumentar ou remover a reserva pelo tamanho reservado mostrado ao lado desse membro.

**O cartão Família diz “As reservas somam mais que o seu plano.”** O armazenamento do plano ficou abaixo do total reservado, por exemplo depois de uma mudança de plano. Reduza as reservas até que caibam no plano, para que todos possam enviar arquivos.

## Guias relacionados

- [Escolher um plano para seu armazenamento](/account/choose-plan)
- [Aumentar o plano ou adicionar armazenamento](/account/upgrade-storage)
- [Entender as cotas do plano Free](/account/free-plan-allowances)
- [Pedir reembolso e entender o que muda](/account/request-refund)

