---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salvar um arquivo do Vault no celular",
  "summary": "Exporte um arquivo descriptografado do Vault para um destino confiável no celular, entenda as regras de plataforma e tamanho e remova as cópias em texto em claro ao terminar.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts e apps/mobile/src/files/saveToDevice.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "salvar arquivo do Vault no celular",
    "Vault no app para celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Salvar aqui** leva o arquivo para fora da proteção de privacidade do Vault: o dosya descriptografa o arquivo no cache da sessão e exporta texto em claro para um local controlado pelo celular ou outro app. Bloquear o Vault não apaga essa cópia exportada.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Exportação do Vault no celular: de um arquivo de Espaço criptografado a um destino confiável no dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira o destino antes de permitir que os dados descriptografados do Vault saiam do cache privado do dosya. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Desbloqueie o Vault e abra o arquivo em seu Espaço. Qualquer membro atual que consiga descriptografá-lo pode usar o controle de exportação no celular. A tabela de funções do espaço de trabalho comum não é consultada nessa ação.
- Confira se a política permite uma cópia sem criptografia no dispositivo. Photos, Files, Downloads, outros provedores e backups do dispositivo podem mantê-la de forma independente.
- Reserve espaço livre para o arquivo descriptografado no cache do Vault e para o arquivo final exportado.
- Entenda o limite: o Android só grava diretamente arquivos que não são mídia se o tamanho informado for de até 64 MiB. Documentos maiores usam o painel de compartilhamento por fluxo de dados.

## Etapas

1. Na pasta de um Espaço, abra o arquivo e aguarde o download e a descriptografia dos blocos sem erros.
2. Toque em **Salvar aqui** na barra inferior. Para documentos sem prévia, a tela também oferece **Salvar** após o arquivo local ficar pronto.
3. Conclua o **processo de escolha do destino** do sistema:
   - Para uma imagem ou um vídeo, o app pede permissão e salva o arquivo em Photos ou Gallery.
   - Um documento de até 64 MiB no Android pede uma pasta que permita gravação.
   - Um documento no iOS abre o painel de compartilhamento do sistema, com **Save to Files**.
   - Um documento no Android com mais de 64 MiB abre o painel de compartilhamento por fluxo de dados. Escolha ali o destino final.
4. Confira o aviso: **Salvo na sua galeria**, **Salvo no seu celular**, **Escolha onde salvar** ou **É grande demais para salvar diretamente. Escolha onde colocá-lo.**
5. Abra e confira o arquivo exportado. Exclua-o do destino externo quando não precisar mais do texto em claro.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault com a ação Lock após exportar e conferir uma cópia descriptografada no celular." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bloqueie o Vault após exportar para apagar o cache da sessão do dosya. Remova separadamente as cópias salvas fora do app. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O destino escolhido recebe um arquivo independente em texto em claro. A entrada criptografada permanece no Espaço do Vault, usa o mesmo armazenamento e continua disponível para outros membros. Nenhum bloqueio, revogação de participação ou exclusão posterior do Vault pode retirar uma cópia já exportada ao dispositivo.

## Solução de problemas

**Aparece “Não foi possível baixar filename.”** A exportação só começa após a descriptografia local terminar. Restabeleça a conexão e libere armazenamento, depois reabra o arquivo. O app repete requisições de blocos após falhas de rede e respostas 5xx três vezes, com esperas de 500 ms, 1,5 segundo e 4 segundos.

**O seletor fecha sem salvar o arquivo.** Cancelar é uma escolha e não exibe erro nessa tela. Inicie **Salvar aqui** de novo e conclua a solicitação do sistema operacional.

**O acesso à biblioteca de fotos está bloqueado.** A função de salvar gera a mensagem **O dosya precisa de permissão para adicionar fotos à sua galeria.** Esta tela do Vault trata o resultado `SaveCancelled` como o fechamento do seletor e volta sem aviso. Se nada for salvo e não aparecer erro, permita ao dosya adicionar fotos à biblioteca nas configurações do sistema e execute **Salvar aqui** de novo.

**Abre o painel de compartilhamento em vez do seletor de pastas no Android.** O item é um arquivo que não é mídia, com tamanho informado acima de 64 MiB. Assim, o dosya evita carregar na memória do JavaScript uma representação base64 cerca de um terço maior.

**Bloquear não removeu a cópia exportada.** Isso é esperado. Bloquear apaga `/vault` no cache do app dosya e interrompe as transferências atuais do Vault. Não controla Photos, Files, Downloads, cartões SD nem outro provedor.

## Guias relacionados

- [Configurar o Vault](/files/vault-setup)
- [Gerenciar membros do Vault](/files/vault-member-access)
