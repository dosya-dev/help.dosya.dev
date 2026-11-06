---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve um arquivo do Vault localmente pelo computador",
  "summary": "Desbloqueie o Vault, baixe e descriptografe um arquivo num destino local confiável. Depois, proteja a cópia em texto em claro que fica no disco, fora do Vault.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-15 com apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts e apps/desktop/src/main/vault-save.ts. Nenhum arquivo do Vault em produção foi descriptografado.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "salvar Vault localmente no computador",
    "Vault no app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Salvar pelo Vault descriptografa o objeto selecionado no aparelho e grava uma cópia local em texto em claro. Esse resultado deixa de ter a proteção da criptografia do Vault. Escolha com cuidado o destino e a retenção.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para salvar arquivo do Vault: desbloquear, escolher Download, aprovar Save decrypted file, conferir e proteger o resultado em texto em claro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Baixe e descriptografe um item do Vault, mantendo a cópia local resultante, sem criptografia, sob seu controle. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra o **Vault** e use **Desbloquear Vault** com a senha do Vault ou **Desbloquear com chave de recuperação**. Confira o nome e o tamanho do item antes de começar. O salvamento no computador permite até quatro destinos simultâneos ou pendentes. Outra tentativa pode retornar **Há downloads demais em andamento**.

## Etapas

1. Desbloqueie o Vault e selecione o item criptografado que você conhece no espaço de trabalho ativo do Vault.
2. Use o controle **Baixar** do item. Ele abre a caixa de diálogo do sistema operacional intitulada **Salvar arquivo decifrado**.
3. Escolha um destino confiável, confira o nome de saída ajustado para ser seguro e confirme. Cancelar aqui impede o início da descriptografia.
4. Aguarde enquanto o conteúdo do Vault é descriptografado em blocos de 4 MiB de texto em claro e transmitido ao destino no computador.
5. Confira o aviso temporário **Salvo** e o comprovante de salvamento **Salvo em {path}**. Abra o arquivo e compare com o conteúdo esperado.
6. Mova, criptografe ou exclua a cópia em texto em claro conforme a política local quando não precisar mais dela.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Referência de “Salvar um arquivo do Vault localmente pelo computador”: visão geral do Vault no dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Salvar um arquivo do Vault localmente pelo computador”: visão geral do Vault no dosya. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um novo arquivo de saída recebe o modo `0600`, exclusivo do proprietário, onde a plataforma permite. Substituir um arquivo existente mantém as permissões anteriores dele. Em caso de falha de gravação ou de descriptografia, o app mostra **Erro ao baixar.**, aborta o destino de gravação e remove a saída parcial em texto em claro.

Salvar não exclui nem altera o item criptografado no Vault. Não há limite total de tamanho de arquivo neste fluxo, mas cada bloco IPC tem um limite de 64 MiB.

## Resultado esperado

O item selecionado continua criptografado no Vault, e há uma cópia legível em texto em claro no caminho local aprovado. O comprovante de salvamento com status Salvo identifica exatamente onde essa cópia foi gravada.

Trate o resultado local como dados sensíveis comuns. As chaves de recuperação e a criptografia do Vault deixam de protegê-lo após a descriptografia bem-sucedida.

## Guias relacionados

- [Entenda o Vault](/files/vault-overview)
- [Recupere o Vault](/files/vault-recovery)
