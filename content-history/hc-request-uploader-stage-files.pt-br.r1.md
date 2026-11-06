---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicione vários arquivos a uma solicitação",
  "summary": "Confira os arquivos antes de selecionar arquivos ou pastas, arrastar, colar ou usar a biblioteca de fotos ou a câmera. Depois, acompanhe a fila automática de envio de três arquivos.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Correção pontual do envio automático conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante de entrega), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "preparar arquivos para envio à solicitação",
    "fluxo de trabalho do remetente da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
O envio dos arquivos aceitos começa assim que você os adiciona. Não há botão Upload separado nem pausa garantida para revisão. Confira os arquivos de origem, o destino e as regras da solicitação antes de confirmar a seleção, arrastar uma pasta ou colar arquivos.

## Etapas

1. Abra a solicitação ativa e leia o destino, o remetente, a mensagem e as condições. Preencha **Your name (optional)** e **Your email (optional)** só se quiser usá-los no nome da pasta por remetente.
2. Confira os arquivos de origem e a árvore de pastas no dispositivo antes de adicionar. No computador, escolha **Browse files** ou **Choose a folder**, clique na área de soltar, arraste uma árvore de pastas para a página ou cole arquivos copiados. Dispositivos de toque mostram **Photo library**, **Take a photo** e **Browse files** em vez de arrastar e soltar. Cada adição pode iniciar imediatamente o envio de arquivos aceitos.
3. Acompanhe o registro após cada adição. Linhas ativas mostram porcentagem e bytes transmitidos. Selecionar ou arrastar pastas mantém diretórios relativos. A seleção é ignorada se nome, tamanho, horário de modificação e caminho coincidirem com uma linha na fila local. Essa verificação identifica seleções duplicadas, mas não compara os bytes do conteúdo.
4. Remova uma linha em espera ou rejeitada adicionada por engano com o controle ×. Uma linha ativa oferece **Cancel _filename_** e é removida após cancelar. Como o envio é automático, cancelar não garante que nenhum byte chegou ao dosya nem que desfez uma conclusão no servidor.
5. Leia cada linha **cannot be sent**. Corrija o problema indicado no arquivo de origem antes de adicionar outro, cujo envio também começa automaticamente. Linhas aceitas na fila contam nas vagas provisórias. Rejeitadas e com falha não reduzem o cálculo local de vagas restantes.
6. Mantenha a página aberta enquanto a fila automática roda. O dosya envia no máximo três arquivos ao mesmo tempo. Acima de 50 MiB, divide em partes de 10 MiB, com até três partes daquele arquivo em trânsito. Espere as marcas de sucesso e o comprovante de entrega antes de considerar os arquivos entregues.

## Resultado esperado

Linhas aceitas entram automaticamente na fila de transferência e mantêm a estrutura de pastas. Linhas rejeitadas na verificação prévia não enviam conteúdo. Remover uma linha em espera impede seu início local. Cancelar uma ativa não prova ausência de cópia no servidor. Confira as linhas recebidas e o comprovante de entrega antes de reenviar ou retirar uma entrega.

**Cancel all** cancela requisições ativas do navegador e remove linhas em espera. Só adicione de novo um arquivo cancelado após conferir que o servidor ainda não o recebeu. Abortar o envio em várias partes e liberar a vaga são tentativas sem garantia de sucesso. Veja no guia de envio os resultados incertos de conclusão e cancelamento.
**Com pastas por remetente ativas, o dosya escolhe a pasta pelo nome, e-mail do convidado resolvido pelo token `?r=` da URL acessível a quem a tiver, e-mail digitado, pasta raiz arrastada e, por fim, código de visitante.**

## Guias relacionados

- [Envie arquivos a uma solicitação](/sharing/request-upload)
- [Resolva problemas de uma solicitação](/sharing/troubleshoot-file-request)
