---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "pt-br",
  "revision": 1,
  "title": "Acompanhar o progresso do backup do celular na nuvem",
  "summary": "Entenda os estados protegido, pendente, com falha, na fila, em varredura, em envio e pausado do dosya. Confira uma cópia recente na nuvem antes de remover o original do celular.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual em 2026-10-14: cálculo de cobertura no celular, anel de progresso, estados do mecanismo, linhas de Atividade ao vivo, trabalhos em segundo plano, contagem de falhas, histórico e conferência do espaço de trabalho. Texto visual e repetido revisado com as instruções existentes deste guia e o tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto nem imagem foi alterado.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "progresso do backup no celular",
    "estado do backup de fotos na nuvem",
    "progresso do envio de fotos",
    "backup pendente",
    "backup pausado",
    "backup do dosya no celular"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Uma foto só está protegida após o envio terminar e ser possível abrir a cópia na nuvem. A aba **Backup** do dosya separa a cobertura da biblioteca da transferência atual: o anel mostra quanto do escopo selecionado está protegido, as contagens detalham o que falta resolver e **Atividade** mostra o que a execução atual ou anterior fez.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Fluxo para acompanhar o backup na nuvem: leia X of Y protected. O total é a biblioteca acessível após os filtros do dosya, não necessariamente todas as fotos do celular. Quando a execução ficar ociosa, abra Files no mesmo espaço de trabalho e abra a foto recente de teste." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: leia o anel de cobertura, confira as contagens e Activity e abra uma cópia recente na nuvem. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confirme o espaço de trabalho no topo da aba Backup.
- Confira **Conteúdo do backup** para saber quais pastas do aparelho, tipos de mídia, datas e tamanhos entram no total coberto.
- Tenha uma foto recente e não confidencial para usar como item de conferência.
- Use conexão e alimentação permitidas por **Ajustes do backup**.

## Passos: ler o progresso do backup

1. Abra **Backup**.
2. Leia o centro do anel de cobertura:
   - **Verificando…** indica que o dosya está descobrindo itens elegíveis da biblioteca.
   - **Backup ativo** indica um ou mais envios ativos.
   - **Pausado, aguardando Wi-Fi**, **waiting for charger** ou **offline** indica uma espera temporária.
   - **Resfriando…** retoma automaticamente após o aparelho esfriar.
   - **Pausado** sem espera temporária indica uma falha salva que precisa de atenção e nova tentativa.
   - **Protegido** indica backup automático ativo e mecanismo ocioso.
3. Leia **X de Y protegidos**. O total é a biblioteca acessível após os filtros do dosya, não necessariamente todas as fotos do celular.
4. Compare **Com backup**, **Pendente** e **Falhou**. Toque na área **Falhou** se houver falhas ou itens ignorados por tamanho.
5. Role até **Atividade**. Durante a execução, mostra varredura, contagem na fila, porcentagem de envio por arquivo e até cinco erros atuais.
6. Confira no histórico o horário, espaço de trabalho, contagem de envios, itens já copiados e falhas de execuções anteriores.
7. Quando a execução ficar ociosa, abra **Arquivos** no mesmo espaço de trabalho e abra a foto recente de teste.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página móvel do dosya sobre backup automático de fotos em resolução máxima e seu progresso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a aba Backup para ver o estado atual das transferências e Files para conferir a cópia final na nuvem. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A contagem de protegidos sobe conforme os envios terminam, a de pendentes cai e o histórico de **Atividade** registra a execução concluída no espaço de trabalho desejado. A foto de teste abre pelo dosya após atualizar.

## Limites e detalhes importantes

- Itens excluídos por filtros de data, pasta, tipo de mídia ou tamanho ficam fora do total protegido.
- Itens com falha ou ignorados pelo limite de tamanho são tratados à parte. Assim, **Pendente** pode chegar a zero enquanto **Falhou** ou **too large** ainda precisa de conferência.
- Um trabalho do iPhone na fila em segundo plano pode continuar após a lista de envios do JavaScript ficar vazia. A tela mostra o aviso **Uploading in the background**.
- Não exclua o original do celular só porque a varredura terminou. Abra a cópia na nuvem primeiro.

## Solução de problemas

**O total é menor que a biblioteca do celular.** Confira o acesso limitado às fotos e todos os filtros de backup. O anel descreve o escopo selecionado.

**O progresso está pausado.** Leia a mensagem exata de espera ou aviso. Restabeleça Wi-Fi ou energia para uma espera temporária. Corrija armazenamento, participação no espaço ou permissão de envio numa pausa fatal. Depois, toque uma vez para tentar de novo.

**Um arquivo continua com falha.** Abra a tela de itens com falha, leia o erro e tente de novo após corrigir a causa. As novas tentativas automáticas param quando o limite é atingido.

**A contagem mudou após excluir mídias do celular.** A cobertura é recalculada pela biblioteca acessível atual. O histórico de envios pode manter registros de itens já removidos do aparelho.

## Guias relacionados

- [Configurar o backup no celular](/files/mobile-photo-backup)
- [Corrigir o backup em segundo plano](/troubleshooting/mobile-background-backup)
