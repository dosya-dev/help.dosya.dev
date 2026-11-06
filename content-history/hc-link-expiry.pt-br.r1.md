---
{
  "articleId": "hc-link-expiry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Defina a validade do link e confira quando ele vence",
  "summary": "Escolha uma validade predefinida ou personalizada, entenda os limites do espaço de trabalho e do plano e confirme quando o link criado deixará de funcionar.",
  "category": "sharing",
  "articleSlug": "link-expiry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferidos diálogo Share atual em inglês, página pública de link vencido, visualizações Shared e análises, código web/API e testes específicos de validade em 2026-10-12. Capturas usam exemplos locais isolados da API atual e arquivo fictício. A revisão confirmou entradas predefinidas, personalizada e Never, mínimo de um minuto, teto de dez anos, validade padrão e máxima do espaço de trabalho, redução a sete dias no plano Free, resposta 410 de link vencido ao destinatário e manutenção do arquivo original. Nenhum link em produção foi deixado vencer na revisão.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-activity",
    "hc-revoke-link"
  ],
  "keywords": [
    "validade do link de compartilhamento",
    "validade personalizada",
    "link vencido",
    "vencimento real",
    "limite de compartilhamento do plano Free",
    "limite de validade do espaço de trabalho",
    "nunca vencer"
  ],
  "sourceRevision": 1,
  "sourceHash": "dafc7f986fb155c857e7bb725bc2a674d3172dc0f02ec7d25a88ff941f053712"
}
---
Escolha **Validade** ao criar o link e confira o resultado em **Compartilhado**. O valor escolhido é um pedido: o máximo do espaço de trabalho ou sete dias do plano Free pode reduzi-lo. Confie na data mostrada após criar.

O fim da validade impede novos acessos pela URL. Não exclui o arquivo original do espaço de trabalho nem remove uma cópia já baixada.

## Antes de começar

- Conclua o envio do arquivo e confirme sua permissão para criar links.
- Decida quando os destinatários devem perder a possibilidade de novos acessos. Considere o fuso horário e o horário de trabalho deles.
- Teste num navegador de destinatário limpo. Conteúdo já carregado na tela não prova que uma requisição posterior funcionará.
- Confira a política do espaço de trabalho com um proprietário se links sempre vencerem antes do esperado.

## Etapas: escolha a validade

1. Abra **Arquivos**, encontre o item e escolha **Compartilhar**.
2. Selecione **Por link** para uma URL comum ou fique em **Por e-mail** ao enviar para destinatários nomeados. Ambos usam **Validade**.
3. Escolha **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Data personalizada…** ou **Nunca**.
4. Em **Data personalizada…**, digite a data e a hora locais pelo menos um minuto à frente. O app converte para a data e hora exatas salvas no link.
5. Confira as configurações de senha, só visualização e limite de downloads separadamente. Depois gere ou envie o link.

<figure class="help-screenshot">
  <a href="/screenshots/share-custom-expiry-2026-10-12.webp"><img src="/screenshots/share-custom-expiry-2026-10-12.webp" alt="Diálogo Share do dosya para Launch review PDF fictício, com By link e Custom date selecionados em Expires in e entrada de data e hora visível." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Selecione Custom date quando uma opção predefinida não servir. O valor usa data e hora locais do navegador, mas o acesso do destinatário considera o instante salvo. <a href="/screenshots/share-custom-expiry-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Confira a validade real

1. Abra **Compartilhado** após criar o link.
2. Encontre o item e leia **Validade** e **Status**. Um prazo próximo aparece como **Expiring soon**.
3. Selecione o link para abrir os detalhes. **Controles do link** mostra o tempo restante ou **Nunca**.
4. Se a data for anterior à solicitada, mantenha o resultado mostrado. Não prometa uma data posterior aos destinatários.
5. Copie e teste a URL final só após conferir esse valor.

O app valida datas personalizadas até dez anos após a criação. O espaço de trabalho pode configurar um máximo menor. No Free, todo link novo é limitado a sete dias, mesmo ao escolher **30 dias**, **90 dias** ou **Nunca**. Vale o limite mais curto.

## Limites e comportamento no vencimento

A API compara a data e a hora de validade salvas com o horário atual. Após esse instante, as requisições retornam uma resposta de vencimento, e a página pública mostra **Link expired**. Quem ainda não salvou o arquivo não pode iniciar nova visualização ou download pelo link.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Página pública do dosya mostrando Link expired e explicando que o link não está mais disponível." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Uma URL vencida deixa de entregar o item compartilhado. O arquivo original permanece inalterado no espaço de trabalho. <a href="/screenshots/share-link-expired-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Como o valor é um instante exato, pessoas em fusos diferentes podem ver horários distintos para o mesmo momento. Escolha o prazo considerando o local do destinatário.

## Resultado esperado

O link funciona até a validade salva, sujeito às outras configurações de acesso. Depois, o destinatário vê **Link expired**, e o proprietário vê o link como vencido em **Compartilhado**. O arquivo, as versões, os comentários e outros links permanecem no espaço de trabalho.

## Resolva problemas

**A validade veio antes da data escolhida.** Confira o link criado em Compartilhado. O limite máximo do espaço de trabalho ou o limite de sete dias do plano Free pode reduzir silenciosamente um pedido maior, inclusive **Nunca**.

**A data personalizada é recusada.** Escolha uma data local válida pelo menos um minuto à frente. A API atual recusa datas mais de 3.650 dias após a criação.

**O destinatário diz que venceu antes do esperado.** Compare a validade real salva, o fuso do destinatário e a URL completa usada. Confirme que ele não abriu um link antigo do mesmo arquivo.

**A página diz revogado em vez de vencido.** Alguém com permissão encerrou o link manualmente. A revogação é um estado definitivo separado e pode ocorrer antes da validade programada.

**O destinatário ainda tem uma cópia.** A validade controla o atendimento futuro pelo dosya. Não recupera bytes já baixados nem uma captura de tela feita com o link ativo.

## Perguntas frequentes

### Por que a validade veio antes da data escolhida?

O máximo do espaço de trabalho ou sete dias do plano Free reduziu a duração pedida. Confira o resultado real em **Compartilhado**.

### Um link vencido exclui o arquivo original?

Não. Só aquela URL para de funcionar. O arquivo do espaço de trabalho e outros links permanecem até serem alterados ou excluídos separadamente.

### O que Nunca significa?

Pede que não haja vencimento programado. O máximo do espaço de trabalho ou a política do plano Free ainda pode definir uma data de vencimento, e o proprietário pode revogar a qualquer momento.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Compartilhe com destinatários nomeados por email](/sharing/named-recipients)
- [Leia atividades de acesso e download](/sharing/link-activity)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
