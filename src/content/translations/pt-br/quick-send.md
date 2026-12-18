---
{
  "articleId": "hc-quick-send",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um arquivo sem conta com o Quick Send",
  "summary": "Use o Quick Send em dosya.dev/send para enviar um arquivo de até 1 GB, copiar um link que funciona por seis horas e saber quando um link de compartilhamento da sua conta é a melhor opção.",
  "category": "sharing",
  "articleSlug": "quick-send",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em src/pages/send/index.astro, src/pages/send/[code].astro, src/components/send/{SendWidget,SendLimitsTable}.astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids}.ts, apps/api/src/pages/api/send/init.ts, apps/api/src/pages/api/send/[code]/{complete,download,meta}.ts e apps/api/migrations/0563_quick_send.sql. Envios, a verificação contra robôs e o limite diário não foram testados em produção.",
  "related": [
    "hc-quick-send-link",
    "hc-create-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-lan-transfer"
  ],
  "keywords": [
    "quick send",
    "enviar arquivo sem conta",
    "enviar arquivo grande grátis",
    "enviar arquivo anônimo",
    "link temporário para arquivo",
    "dosya.dev/send",
    "link para arquivo sem cadastro"
  ],
  "sourceRevision": 1,
  "sourceHash": "f02faf3215025afe047171a3d0470acbaaaa7f2d17be39aa241ecda3a14e07d2"
}
---
O Quick Send é uma página do dosya.dev que transforma um arquivo num link de download, sem conta e sem endereço de e-mail de nenhum dos lados. O link dura seis horas a partir do fim do envio, e depois excluímos o arquivo. Ele serve para uma entrega avulsa, como um vídeo para uma revisão rápida ou um instalador para um amigo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-help-workflow-2026-12-18.webp" alt="Quatro painéis: escolher um arquivo em dosya.dev/send, a porcentagem do envio, o link pronto com Copy link e o horário em que o link deixa de funcionar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Um arquivo, um link, seis horas. Guarde sua própria cópia, porque um arquivo expirado não pode ser recuperado. <a class="workflow-map-full" href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Os limites

- **Tamanho do arquivo:** um arquivo por link, de até 1 GB. Para enviar uma pasta ou vários arquivos, compacte-os num zip antes e envie o zip.
- **Duração do link:** seis horas, contadas a partir do momento em que o envio termina. Esse prazo não pode ser alterado.
- **Envios:** cinco arquivos por dia por conexão. Uma conexão compartilhada, como a rede de um escritório ou a saída de uma VPN, divide essa contagem.
- **Downloads:** quantos o destinatário quiser enquanto o link estiver ativo.

O Quick Send funciona da mesma forma com ou sem login no dosya. O arquivo não entra em nenhum espaço de trabalho e não usa o seu armazenamento.

## Etapas

1. Abra [dosya.dev/send](https://dosya.dev/send/) em qualquer navegador, no computador ou no celular.
2. Selecione **Choose a file** ou solte o arquivo na caixa.
3. Aguarde enquanto aparece **One moment…**. Uma verificação rápida contra robôs roda nesse momento, geralmente sem nenhum desafio.
4. Acompanhe a porcentagem em **Sending your file…** e mantenha a aba aberta até o fim.
5. Quando aparecer **Your link is ready**, selecione **Copy link** e cole o link numa conversa, num e-mail ou numa mensagem de texto.
6. Leia a linha abaixo do botão, que informa quando o link deixa de funcionar, e avise o destinatário.

Para enviar outra coisa, selecione **Send another file**.

## Se o envio parar

A página diz qual é o problema. **That file is too big** significa que o arquivo passa de 1 GB. **You have sent 5 files today** mostra o horário em que você poderá enviar de novo. **We could not check you are a person** pede que você recarregue a página e tente de novo. **The upload stopped** geralmente indica que a conexão caiu: selecione **Try again**. Se você fechar a aba durante o envio, ele não pode ser retomado, então comece de novo.

## Quando um link de compartilhamento da sua conta é melhor

O Quick Send tem uma única configuração, e isso é proposital. Se você precisa de senha, de uma data de validade própria, de limite de downloads, de um registro de quem abriu o arquivo ou de um arquivo maior que 1 GB, envie-o para o seu espaço de trabalho do dosya e crie um link de compartilhamento ali. Uma conta gratuita inclui 5 GB de armazenamento. Veja [Criar um link seguro para compartilhar arquivos](/sharing/create-link).

## Resultado esperado

Você tem um link no formato dosya.dev/send/ seguido de um código de 12 caracteres. Ao abri-lo, aparecem o nome do arquivo, o tamanho, o tempo restante e o botão **Download**. Depois de seis horas, o mesmo link mostra **This link no longer works**.

## Guias relacionados

- [Abra um link do Quick Send ou corrija um que não funciona](/sharing/quick-send-link)
- [Criar um link seguro para compartilhar arquivos](/sharing/create-link)
- [Defina a validade do link e confira quando ele vence](/sharing/link-expiry)
- [Proteja um link de compartilhamento de arquivos com senha](/sharing/password-link)
- [Enviar arquivos entre dispositivos na mesma rede](/sharing/lan-transfer)
