---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "pt-br",
  "revision": 1,
  "title": "Registrar detalhes úteis de uma falha no envio",
  "summary": "Antes de limpar a fila, registre o erro exato da linha, nome e tamanho do arquivo, destino, espaço de trabalho, horário, estado do navegador e resultado da repetição.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-15. O comportamento em produção não foi testado nesta revisão. Verificado com base em apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts e apps/web/src/stores/uploads.ts. Correção pontual do código-fonte conferida em 2026-10-23 com base em apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts e apps/web/src/pages/uploads.tsx. Foram corrigidas as unidades binárias do envio em várias partes e, quando aplicável, a distinção entre o destino original de uma linha mantida e as opções atuais para novas linhas. A data de revisão do artigo inteiro e as capturas mantêm seu escopo original. Nenhum envio em produção foi realizado.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "registrar detalhes de falha no envio",
    "detalhes de recuperação de envio",
    "ajuda do dosya",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
Uma linha de envio com falha mostra nome do arquivo original, tamanho formatado, **Erro** e a mensagem do servidor ou da rede sobre a causa da falha. A interface web não mostra ID de requisição nessas linhas. Não invente um nem copie cookies de sessão, chaves de API, URLs de envio ou conteúdo de arquivos para uma nota ao suporte.

Registre as evidências antes de escolher **Limpar concluídos**, **Limpar**, **Remover**, sair da conta ou recarregar. A fila pode manter até 50 linhas recentes, mas os objetos `File` do navegador não permanecem. Uma linha com falha preservada continua no estado **Erro** após recarregar, com a repetição desativada, até a recuperação em lote mudar as falhas sem bytes para **Interrompido**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Mapa de evidências de envio em quatro etapas: linha com falha mantida, mensagem vermelha exata, captura de tela sem dados sensíveis e sequência Retry all failed e Resume após recarregar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Preserve a linha com falha e o erro exato. Após recarregar, use <strong>Retry all failed</strong> para chegar a <strong>Interrupted</strong> antes de retomar a linha desejada. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Expanda a **Fila de envios** ou o painel de envios e mantenha a linha com falha visível. Ainda não use **Limpar concluídos**, **Limpar** ou **Remover**.
2. Copie a mensagem vermelha exata, com valores numéricos e pontuação, como **Erro de rede.**, uma recusa de extensão do espaço de trabalho ou uma mensagem de limite de armazenamento.
3. Registre nome do arquivo, tamanho exibido, espaço de trabalho e destino originais da linha, data e hora locais com fuso horário e se a falha ocorreu antes ou depois do início do progresso. O controle **Pasta** atual afeta novas linhas e pode não corresponder ao destino desta linha com falha.
4. Anote que a falha ocorreu na página web **Envios** do dosya, as versões do navegador e do sistema operacional e se houve recarregamento ou troca de conta após selecionar o arquivo.
5. Faça uma captura de tela só da linha com falha e do contexto do destino. Oculte dados sensíveis, como e-mails e nomes de arquivos vizinhos desnecessários para o suporte.
6. Se a linha ainda tiver os bytes, use **Repetir** uma vez e registre o resultado. Se Repetir estiver desativado após recarregar, registre isso antes de usar **Reenviar todas as falhas**. A ação muda toda linha no estado **Erro** sem bytes para **Interrompido** e pode recolocar na fila outras falhas que ainda tenham bytes.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página Upload files do dosya com recovery-example.txt, tamanho 49 B, Network error, estado Error e controles Retry na fila e no painel." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Esta tela de falha mostra as evidências úteis: arquivo, tamanho, texto exato <strong>Network error</strong>, destino e ação <strong>Retry</strong> disponível. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

As evidências identificam uma operação com falha sem revelar segredos: texto exato da linha, metadados de origem, destino, espaço de trabalho, fuso horário, ambiente do cliente e resultado da repetição controlada estão registrados.

Se Repetir estiver desativado com **Adicione o arquivo novamente para enviá-lo. Esta aba não tem mais o conteúdo dele.**, registre isso. Escolha **Reenviar todas as falhas** para mudar toda linha no estado Erro sem bytes para **Interrompido**. Use **Retomar** nessa linha e selecione o arquivo com o mesmo nome e tamanho. Não há controle individual de Erro para Interrompido. Para **O arquivo não corresponde: o nome ou o tamanho é diferente.**, preserve a linha original e localize o arquivo de origem exato usado antes. Remover uma linha exclui só o registro local da fila. Não exclui um arquivo armazenado com sucesso no dosya.

## Guias relacionados

- [Solução de problemas de envio](/troubleshooting/failed-upload)
- [Cancelar um envio com segurança](/uploading/cancel-upload)
