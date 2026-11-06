---
{
  "articleId": "hc-named-recipients",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe com destinatários específicos por email",
  "summary": "Envie um link privado a emails específicos, teste o código de uso único e entenda o que acontece quando alguém encaminha a URL.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferidos diálogo By email atual em inglês, etapa pública de código, visualizações Shared e análises, código web/API e testes específicos de destinatários em 2026-10-12. Capturas usam exemplos locais isolados e emails fictícios. A revisão confirmou um link restrito para até 50 emails distintos normalizados em minúsculas, respostas genéricas ao pedir código, validade de 15 minutos, cinco erros por código emitido, dez tentativas de requisição por intervalo de IP, cookies de acesso de destinatário, verificação opcional independente de senha e comportamento ao encaminhar. Nenhum email foi enviado em produção.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "link privado de compartilhamento",
    "destinatários específicos",
    "compartilhar por email",
    "código de uso único",
    "verificação de email",
    "link encaminhado",
    "restrição de destinatários"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
Use **Compartilhar → Por e-mail** e mantenha **Só essas pessoas podem abrir.** selecionado. O dosya cria um link restrito aos emails listados. Cada destinatário precisa digitar um email da lista e confirmar um código de seis dígitos antes de receber o arquivo.

Enviar uma URL pública comum por email não cria essa restrição. A caixa de seleção muda o acesso de público para restrito a destinatários específicos.

## Antes de começar

- Conclua o envio do arquivo e confirme sua permissão para criar links.
- Reúna os emails exatos. Um link restrito aceita até 50 endereços distintos.
- Teste com emails fictícios ou descartáveis. Não publique a URL final nem a lista.
- Decida se quer uma senha como segunda etapa independente. Um link restrito com senha exige as duas verificações.

## Etapas: envie um link privado

1. Abra a ação **Compartilhar** do arquivo.
2. Selecione **Por e-mail**.
3. Digite um email e pressione **Enter**, vírgula ou barra de espaço para adicioná-lo. Cole vários emails separados por vírgulas, ponto e vírgula, espaços ou quebras de linha.
4. Confira cada email adicionado. Endereços duplicados são ignorados após a conversão para minúsculas.
5. Mantenha **Só essas pessoas podem abrir.** selecionado. A explicação informa que os destinatários usam um código de uso único e que só encaminhar a URL não dá acesso a ninguém.
6. Escolha **Validade** e as opções avançadas desejadas. Adicione uma mensagem opcional se o destinatário precisar de contexto.
7. Escolha **Enviar**. Leia o resultado, especialmente se algumas entregas de email falharem.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="Diálogo Share do dosya na aba By email com dois emails fictícios e Only these people can open it selecionado." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Os emails adicionados definem quem pode verificar. Mantenha a restrição selecionada se encaminhar a URL não deve dar acesso. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

Se desmarcar a restrição, o dosya ainda envia email às pessoas listadas, mas o link é público. Quem receber a URL, inclusive encaminhada, pode abrir o link conforme as outras configurações.

## Verificação de destinatário

1. O destinatário abre a URL do email. A página diz **This file was shared privately**, sem revelar o arquivo.
2. Digita o mesmo email incluído na lista e escolhe **Send code**.
3. A página sempre responde de forma neutra, impedindo quem tem a URL de testar quais emails foram convidados.
4. O destinatário consulta a caixa de entrada, volta à mesma página e digita o código de seis dígitos em até 15 minutos.
5. Escolhe **Verify**. Um código válido gera uma concessão de acesso ao destinatário naquele navegador, e a página recarrega o compartilhamento.
6. Se também houver senha, essa etapa aparece após verificar o email.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="Página privada do dosya na etapa Check your email, com campo de seis dígitos e botão Verify." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A confirmação usa “If” de propósito ao falar do email convidado. Digite o código no mesmo navegador antes da validade de 15 minutos. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Limites de destinatários e links encaminhados

A URL encaminhada abre a mesma etapa privada. Quem não está na lista pode pedir um código, mas a página não revela se o email está na lista. Nenhum código utilizável é enviado a um email fora da lista. Ter só a URL é insuficiente.

Um convidado ainda pode compartilhar o material após obter acesso legítimo, inclusive baixar quando permitido ou capturar a tela. A restrição controla a entrada no link do dosya. Não é gestão de direitos digitais.

## Resultado esperado

Quem usa um email da lista conclui a verificação e abre o item. Quem usa um email não listado ou só recebeu a URL encaminhada não passa. **Compartilhado** identifica o link como restrito. As análises mostram emails convidados e verificados, sem ligar eventos individuais de acesso a um destinatário específico.

## Resolva problemas

**O destinatário não recebeu código.** Confirme o email exato, confira spam e filtros e espere um pouco antes de tentar de novo. A resposta neutra é igual para convidados e não convidados. Confira a lista do remetente, sem tratar a mensagem como prova de entrega.

**O código venceu.** Peça outro. Cada código vale por 15 minutos e substitui o código anterior ainda pendente para aquele destinatário.

**O código é recusado repetidamente.** Confira os seis dígitos e use a mensagem mais recente. Cinco erros esgotam o código. Peça outro, sem continuar tentando. Endpoints de pedido e verificação também limitam requisições por IP.

**Um link encaminhado abriu para outra pessoa.** Confira se **Só essas pessoas podem abrir.** foi desmarcado no envio ou se o navegador já tem acesso válido de um email convidado. Use uma nova janela privada para testar o primeiro acesso.

**O convidado verifica o email e depois vê pedido de senha.** O remetente ativou a restrição de destinatários e a senha. O convidado também precisa da senha compartilhada separadamente.

## Perguntas frequentes

### O que acontece se alguém encaminhar um link privado?

A outra pessoa ainda precisa verificar um email da lista. Só a URL não dá acesso.

### Por que o destinatário não recebe o código de verificação?

O email pode não corresponder à lista, a mensagem pode ser filtrada ou a entrega ter falhado. Confirme a lista nos detalhes do link do remetente. Depois de conferir a caixa de entrada, peça outro código.

### Enviar por email sempre torna o link privado?

Não. Mantenha **Só essas pessoas podem abrir.** selecionado. Ao desmarcar essa opção, você envia um link público àqueles emails.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Adicione uma senha a um link](/sharing/password-link)
- [Defina a validade e confira o vencimento real](/sharing/link-expiry)
- [Leia a atividade de acesso e download](/sharing/link-activity)
