---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie pelo computador sem criar uma vinculação de pastas",
  "summary": "Escolha uma pasta do espaço de trabalho em Enviar no app para computador. Arraste arquivos ou selecione-os e confira a conclusão, sem criar uma relação contínua com a pasta local.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Página Enviar atual do app nativo macOS verificada com API/D1/R2 locais isolados em 2026-10-12. Amostra de texto de 31 bytes enviada à raiz escolhida do espaço de trabalho chegou a Concluído. Seleção de pasta, nova tentativa, pausa, cancelamento, limite de envio em várias partes e cancelamento ao trocar de espaço foram conferidos no código. Windows/Linux e produção não foram testados. Visual e texto repetido conferidos com as instruções existentes e tema da captura de tela deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Sem mudanças no comportamento do produto ou imagens.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "envio pelo computador",
    "envio avulso",
    "arrastar e soltar",
    "enviar sem sincronizar",
    "app para computador",
    "escolher pasta"
  ],
  "sourceRevision": 3,
  "sourceHash": "1f9ba51fcbab7cd55902f3e65d8ef2019fc8e70645701b348d2df6273d7af555"
}
---
Abra **Enviar** na barra lateral do app para computador para enviar arquivos selecionados uma vez, sem vincular uma pasta local. Escolha o destino antes de adicionar arquivos. Espere cada linha chegar a **Concluído** e confira a cópia na nuvem em Arquivos.

## Envio avulso e sincronização

Um envio avulso envia o arquivo selecionado para a pasta escolhida do espaço de trabalho. Edições posteriores no original local não são monitoradas nem enviadas automaticamente.

Uma vinculação de pastas cria uma relação contínua entre uma pasta local e outra na nuvem. Seu modo pode propagar edições posteriores e, em alguns modos, exclusões. Use o envio avulso para uma entrega ocasional. Use Sincronização quando quiser deliberadamente um comportamento contínuo.

## Antes de começar

- Selecione o espaço de trabalho correto na barra lateral.
- Decida qual pasta na nuvem receberá o arquivo. O padrão é **Raiz (nível superior)**.
- Mantenha o app aberto e o computador fora do repouso durante a transferência.
- Confira o armazenamento do espaço de trabalho e sua permissão de envio.
- Use primeiro uma amostra pequena e inofensiva se o destino ou a conta forem novos.

## Etapas: escolha o destino

1. Selecione **Enviar** na barra lateral ou **Enviar arquivos** no Painel.
2. Em **Opções de envio**, selecione **Pasta**.
3. Escolha **Raiz (nível superior)** ou uma pasta listada e selecione **Escolher pasta**. Também pode criar uma pasta na página Enviar.
4. Confira o nome do destino exibido perto do título da página antes de adicionar arquivos.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Página Upload no computador com área para soltar arquivos e Root top level selecionado em Upload options." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Escolha o destino em <strong>Upload options</strong> primeiro. O exemplo usa <strong>Root (top level)</strong>. A área para soltar arquivos aceita arrastar e soltar ou um seletor de arquivos. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Envie os arquivos

1. Arraste arquivos do gerenciador para **Drop files here to upload** ou selecione a área para soltar arquivos e procure os arquivos no computador.
2. Acompanhe cada item da fila. Até três itens podem estar em transferência ao mesmo tempo.
3. Use a pausa da fila para suspender temporariamente o início de trabalhos pendentes. Cancelar devolve itens ativos ao estado pendente e pausa a fila.
4. Se um item mostrar erro, corrija a causa e use **Repetir** ou **Reenviar todas as falhas**.
5. Espere o cabeçalho mostrar **Concluído** e cada linha pretendida ter uma marca de conclusão.
6. Abra **Arquivos**, vá ao destino escolhido e abra ou baixe sua amostra para conferir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="Fila Upload no computador marcada Complete com one-off-project-note.txt em 100 por cento." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Complete</strong>, a marca de conclusão e 100% mostram que este item terminou. Confira o destino selecionado em Files antes de limpar a linha. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## O que acontece durante a transferência

Arquivos maiores que 50 MiB (50 × 1.024 × 1.024 bytes) usam o envio em várias partes retomável do app para computador. Menores usam uma única requisição de envio. O serviço continua aplicando os limites atuais de envio e do espaço de trabalho.

O destino é registrado quando o arquivo entra na fila. Mudar o seletor de pasta depois não muda o destino dos itens já enfileirados. Escolha o novo destino antes de adicionar os próximos arquivos.

Trocar de espaço de trabalho enquanto há itens cancela a fila, sem enviá-los silenciosamente ao espaço de trabalho anterior. Selecione o novo espaço de trabalho e adicione os arquivos novamente após conferir o destino.

## Resultado esperado

Cada linha pretendida chega a **Concluído** e o arquivo aparece na pasta escolhida do espaço de trabalho. Nenhuma vinculação de pastas é criada. Alterações posteriores no original local não atualizam automaticamente a cópia enviada à nuvem.

## Limites e cuidados

- A página envia arquivos, sem criar uma relação contínua nem espelhar uma árvore de pastas.
- Sair da página interrompe requisições ativas. Espere a conclusão antes de navegar para outra.
- A pausa afeta esta fila de envio e é separada dos controles de pausa de Sincronização.
- Remover uma linha pendente ou com falha a remove da fila atual. Não exclui um arquivo cujo envio à nuvem já terminou.
- **Limpar concluídos** só limpa da tela as linhas concluídas.
- Os envios usam o local de armazenamento configurado do espaço de trabalho. A página Enviar escolhe a pasta, não a região.

## Solução de problemas

**O arquivo foi para a pasta errada.** Confira o destino selecionado quando ele entrou na fila. Mova o arquivo concluído na nuvem em Arquivos e escolha o destino pretendido antes de adicionar outro arquivo.

**A fila pausou.** Selecione Retomar na fila. Se o app ou o computador estava sem conexão, reconecte primeiro.

**Um item falhou.** Leia o erro, confira a conexão, o armazenamento e a permissão e use Repetir. Se a falha voltar, teste um arquivo pequeno e inofensivo na raiz do espaço de trabalho.

**A fila sumiu após trocar de espaço de trabalho.** É intencional: impede envios pendentes para um espaço de trabalho que não está mais ativo. Adicione-os novamente no novo espaço de trabalho.

**Aparece Concluído, mas não encontro o arquivo.** Confira o espaço de trabalho e a pasta selecionados ao adicionar o arquivo à fila, atualize Arquivos e busque o nome exato. Não crie uma vinculação de pastas para compensar um destino desconhecido.

## Perguntas frequentes

### O envio avulso sincroniza edições posteriores?

Não. Reenvie o arquivo alterado para criar uma nova versão na nuvem ou use uma vinculação de pastas configurada de propósito.

### Posso enviar sem abrir a página Sincronização?

Sim. Use **Enviar** na barra lateral ou **Enviar arquivos** no Painel.

### Posso mudar o destino após colocar os arquivos na fila?

A nova seleção vale para arquivos adicionados depois. Cada item da fila mantém o espaço de trabalho e a pasta registrados ao adicioná-lo.

## Guias relacionados

- [Envie arquivos e pastas](/uploading/files-and-folders)
- [Configure a sincronização no computador](/desktop/sync-folder)
- [Pause, retome ou pare a sincronização](/desktop/pause-resume-sync)
- [Corrija um envio com falha](/troubleshooting/failed-upload)
