---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve um comprovante de entrega da solicitação de arquivos",
  "summary": "Salve o carimbo de recebimento na página com nomes dos arquivos, total de bytes, horário local e referência da solicitação antes de mudar de navegador ou perder o histórico de visitante.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Correção pontual do envio automático conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante de entrega), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "salvar comprovante de entrega da solicitação",
    "fluxo de trabalho do remetente da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "878430259e7c4f6c807cfe5136995d8c4a6beb2899803bb0013aa07bb0f1ac37"
}
---
O dosya mostra um comprovante de entrega na página após ao menos um arquivo ser enviado com sucesso. Não faz o download de um arquivo de comprovante. Salve o registro visível antes de sair se precisar de prova independente.

## Etapas

1. Mantenha a aba aberta enquanto alguma linha mostrar porcentagem ativa e progresso de bytes transmitidos. O envio dos arquivos adicionados e aceitos começa automaticamente. Não há botão Upload final. Espere cada arquivo desejado exibir a marca de sucesso e o registro de recebimento. Depois, confira o carimbo. Ao sair durante a transferência, você pode perder o que ainda não chegou. O navegador pode avisar antes de sair.
2. Confirme que cada arquivo desejado aparece em **Earlier today** ou outro divisor datado com **Received**. Linhas com falha, pausadas ou rejeitadas não provam entrega.
3. Leia o carimbo do comprovante de entrega abaixo do registro. Ele identifica quem tem os arquivos, soma a quantidade e os bytes bem-sucedidos, mostra a data e a hora locais do recebimento e os primeiros 12 caracteres do token como **reference**.
4. Compare a quantidade e os bytes do comprovante de entrega com as linhas recebidas. Um lote misto pode anunciar contagens de recebidos e falhas. Só salve evidências após tratar cada falha.
5. Use captura de tela ou o comando do navegador de imprimir em arquivo para guardar o carimbo visível e a lista de nomes. Não inclua a senha da solicitação, um código por e-mail nem a URL privada completa em um chamado.
6. Ao retornar, use o mesmo navegador ou a URL de destinatário recebida por e-mail. A identidade do destinatário funciona entre dispositivos. O histórico anônimo depende de um cookie por solicitação que dura até 30 dias.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Comprovante de entrega da solicitação pública com carimbo verde de sucesso, bytes recebidos, horário local e referência curta." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura inspecionada mostra o carimbo correspondente de entrega bem-sucedida. Não mostra os controles atuais de início automático nem prova que todas as outras linhas tiveram sucesso. Guarde também a lista de nomes recebidos se precisar do registro completo. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A evidência salva contém os nomes dos arquivos aceitos, o total de bytes, o horário do comprovante de entrega e a referência curta da solicitação. Não afirma que itens rejeitados ou com falha chegaram.

**O comprovante de entrega combina estado da página e registro de envios anteriores do servidor. Não é um certificado enviado por e-mail ou disponível para baixar.**
**Remover um envio anterior exclui o arquivo definitivamente e devolve uma vaga da solicitação.**

## Guias relacionados

- [Envie arquivos a uma solicitação](/sharing/request-upload)
- [Resolva problemas de uma solicitação](/sharing/troubleshoot-file-request)
