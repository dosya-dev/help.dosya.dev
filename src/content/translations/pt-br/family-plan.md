---
{
  "articleId": "hc-family-plan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar e gerenciar um plano Família",
  "summary": "Compartilhe o armazenamento de um plano pago com familiares, gerencie as cinco vagas incluídas e os convites, confira o uso e entenda o que acontece quando alguém sai.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-15: cartão atual do plano Família em Cobrança, rotas e testes da API de família, lógica do armazenamento compartilhado, bloqueio da finalização da compra e migrações 0401 e 0402. Nenhum convite, remoção, compra ou alteração de família em produção foi realizado.",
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
    "armazenamento compartilhado na nuvem"
  ],
  "sourceRevision": 1,
  "sourceHash": "87e4bdb765bcd76af044142f763f165aca8ac3b0625a8985c9629a1b05713cdf"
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

## Guias relacionados

- [Escolher um plano para seu armazenamento](/account/choose-plan)
- [Aumentar o plano ou adicionar armazenamento](/account/upgrade-storage)
- [Entender as cotas do plano Free](/account/free-plan-allowances)
- [Pedir reembolso e entender o que muda](/account/request-refund)

