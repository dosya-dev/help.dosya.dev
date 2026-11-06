---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo uma transferência SFTP interrompida",
  "summary": "Recupere uma transferência SFTP interrompida: retome só downloads inalterados, reinicie envios do byte zero e confira todos os bytes.",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/streaming-writer.ts, apps/ftp-server/src/sftp.stale-read.unit.test.ts, packages/test-harness/tests/sftp.int.test.ts e apps/help/src/content/articles/sftp-resume-transfer.md. Nenhuma transferência em produção foi interrompida. Correção pontual do código conferida em 2026-10-23 com base em apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts e apps/api/src/lib/kv-cache.ts. Diferenciados os prazos dos caches SFTP da propagação dos caches separados de autorização da API. Ressalvadas a latência configurável das listagens e a substituição de versões, quando aplicável. A data de revisão do artigo completo e as capturas existentes mantêm o escopo original. Nenhuma ação em produção.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "tentar de novo transferência SFTP interrompida",
    "detalhes de confiabilidade da conexão SFTP",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
No gateway SFTP atual, recuperar downloads é diferente de recuperar envios. Leituras aceitam deslocamentos, permitindo retomar o download de um arquivo remoto inalterado. Identificadores de gravação começam vazios e só são confirmados em CLOSE. O servidor não recarrega o início existente: Resume, Append, `reput` e `put -a` em envios podem gerar conteúdo sem os bytes iniciais e não devem ser usados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas: classificar a transferência interrompida, retomar só um download inalterado, reiniciar um envio incompleto e conferir o resultado de CLOSE e os bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em quatro etapas: classificar a transferência interrompida, retomar só um download inalterado, reiniciar um envio incompleto e conferir o resultado de CLOSE e os bytes. <a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Um envio interrompido que nunca chegou a um CLOSE bem-sucedido normalmente não deixa arquivo remoto confirmado. Se o cliente perdeu a resposta após a confirmação, um arquivo completo ou nova versão já pode existir. Confira no dosya antes de repetir para evitar substituição desnecessária.

## Etapas

1. Anote se a operação que falhou era envio ou download, os caminhos de origem e destino, a última mensagem do cliente e os tamanhos visíveis nos dois lados. Ainda não pressione um botão genérico **Resume**.
2. Para um download, confirme que o nome remoto, o tamanho em bytes e a versão não mudaram desde o início da cópia local parcial. Se algo mudou, exclua ou isole o arquivo local parcial e reinicie do byte zero.
3. Retome um download inalterado com o recurso de leitura por deslocamento do cliente. Compare o tamanho final e a soma de verificação local com os de uma origem confiável. A partir de 64 MiB, o dosya atende leituras grandes com um cache limitado de intervalos.
4. Para um envio, confira a pasta de destino em **Arquivos** do dosya e liste-a de novo por SFTP. Mantenha qualquer destino já completo. Caso contrário, reinicie o arquivo local inteiro do deslocamento zero com um nome temporário exclusivo.
5. Aguarde a resposta CLOSE final do envio reiniciado. Compare o nome e o tamanho na listagem remota e baixe a cópia para conferir a soma de verificação. Só depois de conferir, substitua ou remova outra cópia.
6. Se a nova tentativa retornar API 429, respeite o intervalo entre tentativas informado. Se CLOSE for ambíguo após erro de rede ou 5xx, confira o destino de novo antes de gravar. Preserve os dois arquivos se o conteúdo diferir.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral do SFTP dosya com o cartão Transfer mostrando put e get, as duas direções classificadas antes da recuperação." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do SFTP dosya com o cartão Transfer mostrando put e get, as duas direções classificadas antes da recuperação. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Um envio completo para um nome existente usa a gravação com versões do dosya e pode substituir os bytes atuais, mantendo uma versão anterior conforme as regras de retenção. Reiniciar com outro nome evita mudar os bytes atuais do arquivo existente antes de concluir a conferência. O gateway atual não confirma envios vazios.

O teto de envio implantado é 352 MiB. A política do espaço de trabalho, armazenamento restante ou limites de função ou credencial podem recusar arquivos menores. Falhas acima do teto ativo exigem outro meio de envio compatível, não truques de deslocamento.

## Resultado esperado

O download de um arquivo inalterado é retomado até formar um arquivo local completo e conferido, ou um envio é reiniciado do byte zero e resulta em exatamente uma cópia remota verificada. Nenhum início parcial é tratado como envio válido ao dosya.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Resolver problemas de SFTP](/troubleshooting/sftp)
