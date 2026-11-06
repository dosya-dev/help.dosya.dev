---
{
  "articleId": "hc-mobile-download-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um arquivo do dosya no celular",
  "summary": "Baixe um arquivo da nuvem pelo dosya no celular, acompanhe ou cancele transferências grandes e entenda permissões, limites de cache, novas tentativas e destinos.",
  "category": "files",
  "articleSlug": "mobile-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerActions.tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/saveToDevice.ts, apps/api/src/lib/files/download-grant-core.ts e packages/test-harness/tests/roles-enforcement.int.test.ts. O comportamento em produção não foi testado nesta atualização da documentação. Rótulo de erro conferido em 2026-10-23: apps/mobile/src/files/byteStore.ts:265,357 formata common.error.downloadFailedStatus como Download failed: 403 para HTTP 403. Nenhuma descrição do comportamento da transferência mudou.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "celular baixar arquivo",
    "ações com arquivos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cfccd8c9870543e6bb67c9c02402f0890119f3b29a0db26b291954509d61b93"
}
---
No celular, **Baixar** obtém a versão atual da nuvem para o cache local do dosya e passa essa cópia ao fluxo de salvamento do celular. A ação não remove nem muda o arquivo na nuvem de lugar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" alt="Visualizador de arquivos do dosya no celular, com estados de Download entre Preparing e Saved." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O visualizador mantém uma transferência por arquivo e oferece progresso, cancelamento e nova tentativa pela mesma ação. <a class="workflow-map-full" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Abra o arquivo desejado em **Arquivos** e confira o espaço de trabalho e a versão atual no visualizador.
- A disponibilidade de **Baixar** depende do bloqueio. **Só leitura** desativa a ação e mostra “O proprietário desativou downloads deste arquivo. Você pode visualizá-lo e compartilhar um link, mas não salvar uma cópia.” Um arquivo com **bloqueio completo** mantém a ação indisponível até que a senha gere um token de desbloqueio válido.
- A ação não verifica a função do espaço de trabalho antes do toque. Depois dele, a API de autorização de download exige acesso ao arquivo, participação no espaço e respeito à pasta de acesso restrito e, depois, `download_files`. A recusa por função mantém a mensagem exata **You don't have download permission**.
- Reserve espaço no celular para o arquivo e a cópia de destino. O cache de arquivos comuns tem limite de 1 GiB e remove os itens usados há mais tempo. A cópia exportada ocupa armazenamento à parte.

## Etapas

1. No visualizador, toque em **Baixar**. O rótulo passa por **Preparando**, **Baixando**, **Salvando** e **Salvo**.
2. Em arquivos de pelo menos 25 MiB, leia a linha de progresso com bytes transferidos, velocidade média e tempo restante estimado. Arquivos menores ainda mostram o indicador circular.
3. Toque na ação de download ativa para mostrar o painel de novo. Escolha **Cancelar** para parar uma transferência nativa em andamento.
4. Na fase de salvamento, conclua a solicitação do sistema:
   - Imagens e vídeos pedem permissão para adicionar à biblioteca e são salvos em Fotos ou Galeria.
   - No Android, outros arquivos de até 64 MiB, inclusive, abrem o seletor de pastas e são gravados na pasta escolhida.
   - No iOS, arquivos que não são mídia abrem o painel de compartilhamento do sistema. Escolha **Save to Files**.
   - No Android, arquivos que não são mídia com mais de 64 MiB também usam esse painel com transmissão em fluxo, em vez da gravação direta com buffer.
5. Abra o resultado em Fotos, Galeria, Arquivos, Downloads, cartão SD ou no provedor escolhido no painel. Compare nome e conteúdo com o item do dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de disponibilidade do dosya para iPhone e Android usados no fluxo de trabalho de download." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Android e iOS concluem o mesmo download da nuvem com controles nativos de destino diferentes. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O celular recebe uma cópia do arquivo em texto em claro no local externo escolhido. O dosya mantém o objeto original na nuvem, o histórico de versões, o estado de compartilhamento e o armazenamento do espaço de trabalho. O cache pode guardar a versão atual sem restrições para reabrir mais rápido, até a remoção por limite, a limpeza do cache ou a saída da conta.

## Solução de problemas

**Baixar está esmaecido.** O arquivo está em **Só leitura** ou tem **bloqueio completo** sem token de desbloqueio válido. A falta da permissão `download_files` não esmaece o controle no app. Pressioná-lo retorna **You don't have download permission**. Peça ao proprietário do espaço de trabalho ou a quem gerencia funções para alterar essa permissão.

**A linha mostra “Parado em … · toque para retomar”.** Toque em **Repetir**. A interface mantém a contagem de bytes recebidos, mas a continuação depende da tarefa nativa retomável e da URL do servidor. Confira o arquivo final, sem presumir que uma cópia parcial esteja completa.

**A API recusa antes de os bytes chegarem.** A requisição da URL mantém o texto do servidor, como **You don't have download permission**, **This file is locked. Enter the lock password to access it.** ou **Invalid or expired unlock token. Please re-enter the password.** Corrija a condição de função ou bloqueio indicada antes de tentar novamente.

**Você vê “Falha ao baixar: 403”.** A transferência nativa recebeu HTTP 403 após o dosya obter uma URL, por exemplo, porque a URL pré-assinada estava inválida ou vencida. Essa não é a mensagem de token ausente ou recusa por função. Atualize o arquivo para obter uma nova URL e reinicie o download.

**Nenhum destino aparece.** No Android, não selecionar pasta gera “Sem pasta escolhida.” Para fotos ou vídeos, negar acesso à biblioteca gera “O dosya precisa de permissão para adicionar fotos à sua galeria.” Conceda a permissão correspondente nas configurações do sistema ou escolha outro caminho compatível.

**A transferência informa Salvo, mas você não encontra o arquivo.** O resultado da galeria mostra **Salvo na sua galeria**. A gravação em pasta no Android mostra **Salvo no seu celular**. O envio ao painel de compartilhamento mostra **Escolha onde salvar**. Nesse último caso, ainda falta selecionar um destino no painel do sistema.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Permissões no celular](/account/mobile-permissions)
