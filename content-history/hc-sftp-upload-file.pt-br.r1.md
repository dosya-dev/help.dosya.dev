---
{
  "articleId": "hc-sftp-upload-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Enviar um arquivo por SFTP",
  "summary": "Envie um arquivo pelo SFTP do dosya, aguarde CLOSE confirmar o envio, confira os bytes remotos e evite retomar envios ou enviar arquivos vazios, operações não compatíveis.",
  "category": "integrations",
  "articleSlug": "sftp-upload-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/config.ts, apps/ftp-server/src/memory-limit.ts, apps/ftp-server/dosya-sftp.service e packages/test-harness/tests/sftp.int.test.ts. Nenhum arquivo foi enviado em produção.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "enviar arquivo por SFTP",
    "operações do cliente SFTP",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e933a71af1b56ed4f037188922c17cf80eaac5e4a35c55b879fc97420ee372a"
}
---
O SFTP recebe blocos de gravação durante a transferência, mas só inicia o envio à nuvem do dosya quando o cliente fecha o identificador do arquivo. O comprovante decisivo é um CLOSE bem-sucedido, seguido da conferência do nome e do tamanho remotos esperados. A barra em 100% antes dessa resposta não é confirmação final.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas: escolher uma pasta dosya com permissão de gravação, conferir o limite ativo por arquivo, enviar com nome exclusivo do byte zero e aguardar o resultado final de CLOSE." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em quatro etapas: escolher uma pasta dosya com permissão de gravação, conferir o limite ativo por arquivo, enviar com nome exclusivo do byte zero e aguardar o resultado final de CLOSE. <a class="workflow-map-full" href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-upload-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Use uma chave com **Acesso total** para um cliente comum que precisa navegar e enviar. Uma chave com **Somente envio** pode enviar bytes, mas não baixar e muitas vezes não consegue fazer as listagens esperadas por um cliente gráfico. A função no espaço de trabalho deve permitir, separadamente, SFTP e envios de arquivos.

## Etapas

1. Conecte-se a `sftp.dosya.dev:2222`, abra o espaço de trabalho desejado e entre em uma pasta existente com permissão de gravação. Confirme o caminho de destino antes de escolher o arquivo local.
2. Selecione uma origem não vazia dentro do teto ativo por arquivo do SFTP. O serviço implantado define 352 MiB. Política de tamanho do espaço de trabalho, limites de chave ou função, cota e regras de extensão podem reduzir o limite efetivo.
3. Envie com nome exclusivo usando `put` ou a ação **Upload** do cliente. Não acrescente nem retome envios: a gravação começa sem recuperar os bytes iniciais existentes e os modos de leitura e gravação/acréscimo sem suporte são recusados.
4. Mantenha a sessão aberta após terminar a contagem de bytes. Aguarde o resultado final de CLOSE, que ainda pode informar **Permission denied**, `close failed: API 429`, detalhes de política/cota ou **access to this workspace was revoked while the upload was in flight**.
5. Liste a pasta de novo e compare o tamanho remoto com a origem local. Abra **Arquivos** do dosya no mesmo espaço de trabalho e confira o nome e o local. O cache do diretório é invalidado após confirmar o envio.
6. Baixe o objeto enviado para outro caminho local e compare o SHA-256 quando a integridade importar. Remova o teste descartável por um meio de exclusão aprovado só após essa comparação.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral do SFTP dosya cuja etapa Transfer mostra o comando put usado para enviar um arquivo local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do SFTP dosya cuja etapa Transfer mostra o comando put usado para enviar um arquivo local. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Enviar para um nome existente passa o ID do arquivo à gravação com versões, alterando os bytes atuais e adicionando uma versão, em vez de criar uma cópia independente. Preserve o original ou use outro nome antes de substituí-lo. Atualmente, CLOSE com zero bytes não cria arquivo.

O gateway faz novas tentativas seguras após respostas de limite de requisições e para partes selecionadas de envios em várias partes. Não oferece retomada persistente de envios após a desconexão de uma sessão. Se o resultado do fechamento for ambíguo, confira o destino e o estado das versões antes de gravar de novo.

## Resultado esperado

O CLOSE final é bem-sucedido, e a listagem remota e a página de Arquivos do dosya mostram o nome, a pasta e o tamanho em bytes desejados. A cópia baixada para conferência corresponde à origem local. Qualquer substituição é reconhecida como nova versão atual.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Conectar por SFTP com uma chave restrita](/integrations/sftp-restricted-key)
