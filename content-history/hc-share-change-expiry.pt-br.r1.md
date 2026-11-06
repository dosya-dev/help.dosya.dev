---
{
  "articleId": "hc-share-change-expiry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Aumente ou reduza a validade de um link de compartilhamento",
  "summary": "Edite a validade de um link ativo ou vencido, ainda não revogado, no app do dosya para celular. A URL permanece, com limites do espaço de trabalho e do plano grátis.",
  "category": "sharing",
  "articleSlug": "share-change-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente no código em 2026-10-14 com apps/mobile/app/shares/[id].tsx, apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/update.ts e apps/api/src/lib/share/apply-update.ts. Em produção, nenhum link foi editado.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "mudar validade de compartilhamento",
    "vencimento de link de compartilhamento",
    "estender compartilhamento de arquivo",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "9468b51c4908d81891851b2f47ac276d9934008ebee22bfea1a16af8c93125e1"
}
---
O app nativo do dosya permite alterar a validade de qualquer link não revogado no próprio registro, inclusive se já venceu. Salvar outra validade mantém o token e a URL entregues aos destinatários e aplica o novo prazo imediatamente. A página Compartilhado do app web mostra a validade, mas não oferece essa tela de edição.

<figure class="help-screenshot"><a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp" alt="Fluxo de edição da validade na tela de detalhes do link no app dosya para celular, de Edit à nova data e Save changes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mude a validade no registro atual para que toda cópia da URL já enviada siga o prazo salvo. <a href="/screenshots/share-change-expiry-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Quem pode editar o link

Abra **Shared**, escolha **By me** e selecione o link no app para iPhone ou Android. O criador precisa da permissão **Ver os próprios links de compartilhamento**. **Ver todos os links de compartilhamento** permite a um membro autorizado editar o link de outro criador. O item precisa continuar no escopo de acesso do membro no espaço de trabalho. Links revogados não têm a ação **Editar** e retornam **This link has been revoked and can no longer be changed** se um cliente antigo ainda enviar a requisição.

As opções são **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Escolher data** e **Nunca**. Uma data personalizada precisa estar entre um minuto e 3.650 dias após o salvamento. A política de validade máxima do espaço de trabalho reduz silenciosamente uma escolha maior, inclusive **Nunca**. Se o criador usa o plano grátis, o prazo editado também fica limitado a sete dias após a edição.

## Etapas

1. No app para celular, abra **Shared** e selecione o link cujo prazo quer mudar.
2. Confira o nome do arquivo e o valor atual de **Expira** nos detalhes do link.
3. Toque em **Editar**. Em **Editar este link**, use o seletor **Expira**.
4. Escolha a opção desejada. Para uma data exata, selecione **Escolher data**, escolha a data no calendário e confira a linha **Works through ...**.
5. Confira avisos causados por outros controles alterados. Mudar só a validade não remove a senha, não muda os destinatários específicos nem altera o modo de só visualização.
6. Toque em **Salvar alterações**. Se der certo, aparece **Link atualizado** e a tela de edição fecha.
7. Reabra os detalhes e leia o prazo resultante. Use o valor salvo. Não presuma que escolher **Nunca** ou uma data distante permite ultrapassar o limite do plano ou do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Visão geral de links com colunas de status e validade para localizar um link não revogado antes de editá-lo no celular." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral distingue links ativos, próximos do vencimento, vencidos e revogados. Links vencidos continuam editáveis. A revogação é definitiva. <a href="/screenshots/share-links-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que muda para os destinatários

Estender um prazo ativo mantém o mesmo endereço funcionando por mais tempo. Estender um link vencido, não revogado, para depois do horário atual reativa a mesma URL, sem criar uma URL substituta. Reduzir o prazo pode encerrar o acesso de todos com a URL assim que o novo horário passar. **Nunca** só remove a data se as regras do espaço de trabalho e do plano permitirem. A edição não reenvia email nem avisa os destinatários externos. Informe você mesmo uma mudança relevante no prazo.

Se deixar o calendário incompleto, o app mostra **Escolha uma data de expiração para o link.** Uma data passada ou próxima demais gera **Expiry must be at least a minute in the future**. Uma data distante demais retorna **Expiry cannot be more than 3650 days from now**. **Nada mudou ainda.** significa que **Salvar alterações** continua desativado.

## Resultado esperado

A tela de detalhes mostra a validade final salva. Toda cópia atual da URL de compartilhamento segue esse prazo. O endereço permanece igual e nenhum link novo é criado.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Adicione uma senha](/sharing/password-link)
