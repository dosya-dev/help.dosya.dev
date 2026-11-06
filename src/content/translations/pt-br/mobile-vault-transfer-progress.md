---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir transferências do Vault no celular",
  "summary": "Leia o progresso em bytes dos envios e downloads do Vault, repita envios com falha com segurança, resolva falhas específicas de download e entenda o bloqueio após cinco minutos.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/app/(tabs)/vault/file.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "progresso de transferências do Vault no celular",
    "Vault no app para celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
As transferências do Vault só existem na sessão desbloqueada. Cada linha mostra o nome do arquivo e os bytes gravados como `_done_ of _total_`. Linhas concluídas somem automaticamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Transferências do Vault no celular: manter o Espaço desbloqueado, repetir o envio com falha na mesma linha, conferir a entrada criptografada no destino e terminar antes do bloqueio de cinco minutos em segundo plano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Transferências do Vault no celular: mantenha o Espaço desbloqueado, repita o envio com falha na mesma linha, confira a entrada criptografada no destino e termine antes do bloqueio de cinco minutos em segundo plano. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Um envio com falha mostra **Não foi possível enviar _name_.** e mantém **Repetir** e **Dispensar**. Repetir usa a mesma linha e origem, sem deixar outra linha com falha que poderia enviar uma duplicata. Um download com falha mostra **Não foi possível baixar _name_.**, mas não guarda dados para repetir. Dispense-o, volte à pasta e abra o arquivo de novo.

## Etapas

1. Mantenha o Vault desbloqueado e fique no Espaço correspondente durante a transferência.
2. Leia o nome do arquivo e o contador de bytes na linha. Se o total for desconhecido, aparecem só os bytes concluídos.
3. Em **Não foi possível enviar _name_.**, corrija a conexão ou o vínculo ao espaço de trabalho e toque em **Repetir** na mesma linha.
4. Em **Não foi possível baixar _name_.**, toque em **Dispensar**, volte à pasta do Espaço e abra o arquivo de novo para iniciar outro download.
5. Quando o Vault remover a linha do envio concluído, atualize ou confira a pasta de destino e abra a nova entrada criptografada.
6. Termine ou abandone as transferências de forma deliberada antes de deixar o Vault em segundo plano por cinco minutos. O bloqueio automático interrompe downloads e apaga o cache descriptografado.

Os envios podem tentar vincular o Espaço ao espaço de trabalho mais uma vez após uma resposta 412. **Dispensar** só remove a linha de status. Tocá-lo durante um envio ativo não interrompe o envio. Dispensar um envio com falha também exclui a cópia em texto em claro do cache do seletor, eliminando a opção **Repetir**. Bloquear limpa todas as linhas de transferência, interrompe downloads para o cache e remove os arquivos descriptografados em cache da sessão.

## Resultado esperado

A linha de uma transferência bem-sucedida desaparece, e a entrada enviada está no destino ou o arquivo baixado é aberto a partir do cache da sessão. Um envio com falha mantém a opção de repetir. Para reiniciar um download com falha, dispense-o e reabra o arquivo.

## Guias relacionados

- [Configurar o Vault](/files/vault-setup)
- [Gerenciar membros do Vault](/files/vault-member-access)
