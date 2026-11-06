---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirme o espaço de trabalho ativo no celular",
  "summary": "Confirme o espaço de trabalho ativo, sua função, o acesso às pastas, o armazenamento e o destino do backup no celular antes de abrir, compartilhar, mover ou enviar arquivos.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx e apps/mobile/src/files/workspaceStore.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "confirmar espaço de trabalho de arquivos no celular",
    "detalhes de operações com arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
O seletor de espaço de trabalho é o controle com nome e função no topo de **Arquivos**, **Backup** e **Configurações**. Ele define o espaço de trabalho usado pela maioria das listagens e ações no celular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para confirmar o espaço de trabalho: botão no cabeçalho, detalhes do seletor, marca de seleção, tela de troca de dois segundos e conferência em Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de confirmação: abra o seletor no cabeçalho, compare função, acesso às pastas, armazenamento e indicadores de backup. Selecione o espaço de trabalho, aguarde a troca e confira Files. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A seleção ativa fica salva no dispositivo e é restaurada ao reabrir o app. Se o espaço de trabalho salvo não existir mais, o dosya seleciona o primeiro disponível após terminar de carregar a seleção armazenada.

## Etapas

1. Leia o nome do espaço de trabalho no cabeçalho antes de abrir um arquivo ou iniciar uma ação destrutiva.
2. Leia sua função na segunda linha. Um membro restrito a uma pasta também vê ali o nome da pasta permitida.
3. Toque no nome do espaço de trabalho para abrir **Seus espaços**.
4. Compare nome, armazenamento livre, escudo de backup e indicador **Fazendo backup** de cada espaço de trabalho, quando presentes.
5. Selecione o espaço de trabalho desejado e aguarde a tela de troca de dois segundos enquanto as consultas se atualizam.
6. Volte a **Arquivos** e confira as pastas esperadas na raiz ou o estado vazio antes de enviar, mover, compartilhar ou excluir.

### O que os indicadores significam

Uma marca de seleção indica o espaço de trabalho exibido. Um escudo indica que ele está configurado como destino de backup. Isso não significa que todas as operações atuais com arquivos usem esse espaço de trabalho. **Fazendo backup** indica o espaço de trabalho usado pelo backup em execução.

A linha da função pode mostrar Proprietário, Administrador ou outra função configurada. Quando o acesso se restringe a uma pasta raiz, o dosya acrescenta o nome dela. É esperado que arquivos fora desse alcance não apareçam. Não é possível acessá-los mudando de pasta dentro do app.

### Ações que podem ter contexto próprio

Um arquivo aberto pela busca ou por um link direto pode pertencer a outro espaço de trabalho. O gerenciador de downloads registra o ID do espaço de trabalho do próprio arquivo, quando disponível, para manter o rótulo correto de uma transferência em andamento após a troca. Para novas navegações, buscas, envios, backup de contatos, marcadores no mapa e conferência de duplicados, considere o espaço de trabalho do cabeçalho como referência.

Ao criar um espaço de trabalho nesse seletor, o app muda imediatamente para ele. A criação rápida não oferece escolha de região de armazenamento. O servidor escolhe a região mais próxima.

## Resultado esperado

O cabeçalho mostra o espaço de trabalho e a função desejados. Após a tela de troca desaparecer, a lista de arquivos corresponde a esse contexto. As ações seguintes desse espaço usam a seleção, a menos que uma rota específica de arquivo já leve seu próprio ID de espaço de trabalho.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Baixe um arquivo pelo celular](/files/mobile-download-file)
