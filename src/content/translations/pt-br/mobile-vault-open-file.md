---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abrir um arquivo do Vault no celular",
  "summary": "Abra e descriptografe um arquivo do Vault no celular, veja quais formatos têm prévia na tela e resolva com segurança falhas de Espaço, rede ou integridade.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts e apps/mobile/src/files/download.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "abrir arquivo do Vault no celular",
    "Vault no app para celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Abrir um arquivo do Vault é descriptografá-lo localmente. O celular obtém URLs de curta duração para blocos criptografados, confere cada bloco pelo identificador SHA-256, autentica cada bloco com XChaCha20-Poly1305 e grava texto em claro no cache privado do Vault no app.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Arquivo do Vault no celular: linha na pasta criptografada, download de blocos, descriptografia local e prévia." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O visualizador não passa URLs dos dados criptografados ao sistema operacional. O dosya descriptografa o arquivo antes de exibi-lo. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Desbloqueie o **Vault**, abra o Espaço correto e navegue até a pasta do arquivo.
- A conta ainda deve ser membro do Espaço e ter uma concessão de acesso válida à chave dele. As funções comuns do espaço de trabalho não controlam separadamente as leituras no Vault.
- Tenha armazenamento livre no dispositivo para uma cópia descriptografada. Os downloads do Vault não têm uma cota separada de 1 GiB de cache do app. Os limites práticos são o espaço livre no dispositivo e o tamanho real do arquivo.
- Imagens e vídeos têm prévia na tela. Outros tipos mostram o nome e o tamanho conhecido, com as ações **Salvar** e **Compartilhar** após a descriptografia.

## Etapas

1. Toque na linha do arquivo na pasta do Espaço. A tela primeiro garante que o Espaço solicitado esteja aberto.
2. Mantenha a tela ativa enquanto a barra de transferência mostra os bytes baixados. Os dados criptografados vêm em blocos definidos pelo conteúdo, de até 4 MiB de texto em claro por bloco.
3. Aguarde a **Prévia**. Imagens e vídeos abrem nas respectivas áreas de prévia. Um tipo incompatível abre um cartão de documento em vez de simular uma prévia.
4. Use **Salvar aqui** só para uma cópia durável em texto em claro fora do Vault. Imagens e vídeos vão para Photos ou Gallery. No Android, arquivos de até 64 MiB que não são mídia vão ao seletor de pastas. Só documentos maiores no Android ou arquivos que não são mídia no iOS abrem o painel de compartilhamento do sistema. A ação **Compartilhar** ao lado sempre passa o arquivo descriptografado do cache a outro app por esse painel.
5. Ao terminar, volte pelo controle no canto superior esquerdo. Use **Bloquear** na visão geral do Vault para apagar imediatamente o cache descriptografado da sessão.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault com o controle Lock para encerrar a sessão após ver um arquivo criptografado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bloquear cancela os downloads ativos do Vault e remove o cache em texto em claro criado para visualização. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O arquivo selecionado é aberto a partir de um caminho local do cache descriptografado. O objeto na nuvem continua criptografado. Só visualizá-lo não exporta, compartilha, renomeia, edita nem exclui o arquivo. Outra abertura na mesma sessão desbloqueada pode reutilizar o cache.

## Solução de problemas

**Aparece “Não foi possível abrir o Espaço.”** A tela não conseguiu abrir o Espaço solicitado antes de pedir os dados. Reabra o Espaço pelo **Vault** e confirme que sua participação não foi revogada.

**Aparece “Não foi possível baixar filename.”** A falha ocorreu na transferência criptografada, na descriptografia do manifesto, na conferência dos blocos, na gravação no dispositivo ou por falta de espaço disponível. Requisições de blocos com falhas de rede ou 5xx são repetidas após 500 ms, 1,5 segundo e 4 segundos. Respostas 4xx não são repetidas. Corrija a conexão ou o armazenamento, volte à pasta e abra o arquivo de novo.

**Aparece “Arquivo não aberto.”** Não foi gerado um caminho local utilizável. Volte em vez de esperar no indicador de carregamento. Se necessário, desbloqueie de novo e tente abrir pela lista da pasta.

**O Vault bloqueou com o arquivo aberto.** Após cinco minutos em segundo plano, bloqueio explícito, saída ou troca de conta, o app volta ao **Vault**, interrompe downloads em andamento e apaga o texto em claro do cache. Ao desbloquear e reabrir o arquivo, os blocos criptografados são baixados novamente.

**O arquivo mostra só nome e tamanho.** Isso ocorre em formatos sem área de imagem ou vídeo. Use **Salvar** para exportar ao destino da plataforma descrito acima ou **Compartilhar** para passá-lo a um app compatível. Ambas as ações levam texto em claro para fora do Vault.

## Guias relacionados

- [Configurar o Vault](/files/vault-setup)
- [Gerenciar membros do Vault](/files/vault-member-access)
