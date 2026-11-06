---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "pt-br",
  "revision": 1,
  "title": "Diagnostique uma transferência parada no Vault",
  "summary": "Diagnostique envios e downloads do Vault que parecem parados, considere o processamento na memória e a sequência dos arquivos e tente de novo sem duplicar o que já deu certo.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx e packages/e2ee-client/src/file.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação restrita em 2026-10-23: fileDeps em apps/web/src/stores/e2ee.ts captura referências da sessão/Espaço para cada envio ou download assíncrono. Bloquear limpa as referências ativas do mecanismo e do armazenamento sem sinal de interrupção. Bloquear foi distinguido de cancelamento garantido da transferência. Data da revisão completa original mantida. Nenhuma ação no Vault em produção.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "transferência parada no Vault",
    "recuperação e diagnóstico do Vault",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
A interface atual do Vault tem um estado ocupado compartilhado, sem progresso por arquivo. Ela carrega cada arquivo selecionado para envio na memória do navegador, criptografa e envia os arquivos em sequência, atualiza a pasta e mostra um aviso temporário de sucesso ou falha.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas adaptado ao tema: aguardar o estado ocupado do Vault, conferir conexão e armazenamento, ler o erro exato e tentar um arquivo de novo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra o comportamento atual de transferências com um único estado ocupado, sem uma fila inexistente. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Mantenha a aba do Vault aberta enquanto a estrutura de carregamento aparece. Recarregar ou limpar dados do site pode interromper a operação, sem fila de retomada. Bloquear limpa a sessão ativa da interface, mas não garante cancelar a transferência: uma tarefa com estado de criptografia capturado ou uma requisição em andamento ainda pode terminar. Desbloqueie e atualize o destino antes de tentar de novo.
2. Num envio de vários arquivos, aguarde os anteriores terminarem antes de presumir que o último parou. `uploadFiles` processa um arquivo da lista por vez e só informa sucesso após atualizar a pasta.
3. Confira conexão do navegador, armazenamento do espaço de trabalho ativo, política de envio e vínculo do Espaço com um espaço de trabalho existente. Numa recusa por falta de escopo, o armazenamento web vincula o Espaço ao espaço de trabalho ativo e tenta mais uma vez.
4. Leia o erro vermelho do Vault e o aviso temporário. Falhas de envio usam **Erro ao enviar.** com ação **Denúncia**. Falhas de download usam **Erro ao baixar.**. As mensagens alternativas são `Could not upload file.` e `Could not download file.`
5. Atualize a pasta antes de tentar de novo. Uma operação anterior pode ter sido confirmada mesmo que a atualização final ou o aviso tenha falhado. Confira se o nome do arquivo já existe.
6. Tente de novo um arquivo pequeno ou um download por vez. O Vault divide o texto em claro em blocos de até 4 MiB, mas o armazenamento web ainda mantém o arquivo selecionado ou download reconstruído na memória.

**Recuperação de concorrência.** O cliente criptografado pode selar de novo e repetir a confirmação de um arquivo até cinco vezes quando a chave do espaço de trabalho é renovada. Um espaço de trabalho que muda sem parar pode acabar retornando erro em vez de esperar para sempre.

**Sem garantia em segundo plano.** O fluxo do Vault no navegador não promete continuar a transferência após fechar a aba ou o dispositivo entrar em suspensão. Para arquivos grandes, mantenha o navegador ativo e evite sobrecarregar a memória com muitas abas abertas ao mesmo tempo.

## Resultado esperado

O item da nova tentativa aparece uma vez na pasta criptografada atualizada ou produz um erro visível específico para relatar. Não dependa de uma porcentagem de progresso nem de uma fila de retomada que a interface atual do Vault não oferece.

## Guias relacionados

- [Recupere e reabra uma identidade do Vault](/files/vault-recovery)
- [Resolva problemas de desbloqueio por senha do Vault e chave de recuperação](/troubleshooting/vault-unlock)
