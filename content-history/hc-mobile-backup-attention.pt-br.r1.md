---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir itens de backup no celular que precisam de atenção",
  "summary": "Entenda cada aviso do backup no celular, abra o controle de recuperação certo e reinicie falhas que atingiram o limite, sem ignorar arquivos grandes demais ou esperas.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx, incluindo testes específicos. Esta reescrita ainda não está em produção.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "avisos de backup no celular",
    "itens de backup com falha",
    "aviso de backup de fotos",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
A aba Backup separa avisos de configuração e regras das falhas de cada transferência. Leia a linha para escolher o caminho de recuperação. Nem toda linha indica erro ou aceita um toque.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Mapa de recuperação do backup: configuração, acesso às fotos, pastas incluídas, rede, pausa, falhas e limite de tamanho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Relacione o aviso à ação de recuperação nas configurações, permissões, rede ou itens com falha. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra a aba **Backup** e confirme o espaço de trabalho no cabeçalho. O título muda para **N itens antes do primeiro backup** na configuração inicial ou **N itens precisam de atenção** depois, se houver ao menos duas linhas.
2. Resolva primeiro as linhas de **configuração e acesso**:
   - **Concluir configuração do backup** volta à configuração inicial.
   - **Permitir acesso às fotos** pede permissão para a biblioteca.
   - **Acesso limitado às fotos** abre as configurações do aparelho para ampliar a seleção do sistema.
   - **Nenhuma pasta selecionada** abre **Pastas do aparelho**. Ative ao menos uma origem.
   - **Escolher o conteúdo do backup** pede que você confira a cobertura ampla de todas as pastas.
3. Use um aviso de exclusão do escopo para abrir **Pastas do aparelho** ou **Ajustes do backup**, conforme a causa: álbum, tipo de mídia, data mínima ou limite de tamanho.
4. Leia as linhas de conexão como estados, não como mídias com falha. **Você está offline** informa **O backup continua quando a conexão voltar.** **Aguardando Wi-Fi** leva às configurações porque o trabalho automático pausa em dados móveis. **Wi-Fi desativado** avisa que um backup manual agora usará dados móveis.
5. Em **Backup pausado**, corrija a causa indicada de armazenamento, participação no espaço ou permissão. Espere a execução ativa terminar e toque na linha para tentar de novo. Ela fica inativa de propósito enquanto o botão principal ainda serve para parar.
6. Toque na contagem **Falhou** para abrir **Itens com falha**. Um item aparece após o primeiro erro registrado. Com menos de 5 tentativas, pode entrar numa varredura automática posterior. A quinta falha suspende novas tentativas automáticas até **Repetir todos: N** zerar as tentativas.
7. Leia cada nome, tamanho em bytes e último erro. A tela carrega no máximo as 200 linhas mais recentes, mas mantém o total real. Se houver mais, mostra **Mostrando os 200 mais recentes de N.**
8. Escolha **Repetir 1 item** ou **Repetir todos: N**. Isso zera as tentativas de todas as linhas com erro nesse espaço de trabalho e inicia uma execução. **Repetindo N itens** confirma a ação. **Falha ao repetir: <message>** indica que o próprio reinício falhou.
9. Trate **Ignorados pelo limite** à parte. Pressione **Alterar limite de tamanho** para mudar decisões futuras de tamanho. O botão de nova tentativa não redefine as linhas barradas por tamanho.

Originais ilegíveis também podem aparecer no painel Backup. No iPhone, o texto indica problema de download do iCloud ou de acesso. No Android, indica acesso ao arquivo. O app tenta processá-los em uma execução posterior. Uma mídia do Android que ainda informa zero bytes após uma nova leitura feita 1,5 segundo depois consome uma tentativa e acaba em **Falhou**, sem enviar uma cópia vazia à nuvem.

Parar cancela o trabalho na fila e retira da fila os originais que aguardavam exclusão após backup. Um envio nativo em andamento ainda pode terminar no servidor. Na próxima execução, o dosya confere as impressões digitais no servidor antes de decidir se precisa enviar os bytes de novo.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opções de apps do dosya para iPhone e Android para abrir o painel Backup no celular e a lista de itens com falha." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Abra os controles de recuperação no app nativo que tem as permissões afetadas da biblioteca de fotos e de segundo plano. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma linha de regra ou permissão desaparece quando a condição corrigida é reavaliada. Uma transferência reiniciada sai de **Itens com falha** após o envio bem-sucedido. Se voltar, o erro mais recente fica visível para investigar ou usar **Relatar estas falhas**.

A mensagem da lista de falhas vazia é **Nada falhou. Todos os itens deste espaço terminaram ou estão na fila.** Ela não conta mídias excluídas de propósito pelos filtros atuais. A seção com limite de tamanho é acompanhada à parte.

Na versão local atual, aumentar o limite não recoloca na fila registros já marcados como `skipped_large`. Eles continuam visíveis no histórico. Para copiar um desses originais imediatamente, envie pela aba **Arquivos**, após conferir o limite de envio do espaço de trabalho e a permissão da sua função.

## Guias relacionados

- [Concluir a proteção de fotos na primeira execução](/files/mobile-photo-backup)
- [Editar as condições do backup no celular](/files/mobile-backup-settings)
