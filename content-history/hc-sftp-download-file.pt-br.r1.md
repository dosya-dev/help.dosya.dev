---
{
  "articleId": "hc-sftp-download-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um arquivo por SFTP",
  "summary": "Baixe um arquivo do dosya por SFTP, confira a contagem de bytes local ou a soma de verificação e entenda leituras por deslocamento, permissões e falhas de caminho desatualizado.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 contra apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts e packages/test-harness/tests/sftp.int.test.ts. Nenhum objeto de produção foi baixado.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP baixar arquivo",
    "operações de cliente SFTP",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
O SFTP do dosya aceita leituras comuns e por deslocamento. Arquivos menores que 64 MiB são lidos em memória. A partir de 64 MiB, são lidos com requisições de intervalos limitados, então um download grande pode demorar mais para começar ou ter outra velocidade. Não há teto de tamanho para download SFTP, mas limites de função, chave, saída de dados e simultaneidade ainda podem recusar a requisição.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: registrar caminho e tamanho remotos, baixar para um novo caminho local, comparar bytes e SHA-256 e retomar só um arquivo sem alterações." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: registrar caminho e tamanho remotos, baixar para um novo caminho local, comparar bytes e SHA-256 e retomar só um arquivo sem alterações. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Use uma chave de API **Somente leitura** ou **Acesso total** que inclua o protocolo SFTP e o espaço de trabalho pretendido. O usuário do login deve ser idêntico ao email do proprietário da chave, incluindo maiúsculas e minúsculas. Em `/`, escolha um nome ou slug de espaço listado antes de acessar suas pastas.

## Etapas

1. Conecte-se a `sftp.dosya.dev` na porta `2222`, execute `ls` e entre no espaço de trabalho que contém o arquivo. Registre o caminho remoto e o tamanho informado por `stat` ou pela listagem do cliente.
2. Escolha um novo destino local para não confundir uma cópia parcial antiga com esta execução. No OpenSSH, use `get "remote-name.ext" "./remote-name.ext"`. Um cliente gráfico pode usar **Download**.
3. Espere a transferência acabar sem resposta `read failed`, **Permission denied** ou **No such file**. Um caminho ausente é verificado mais uma vez se o cache de diretório tiver indicado que não existia.
4. Compare a contagem de bytes local com a listagem remota. Para verificar a integridade, calcule SHA-256 no arquivo baixado e compare o resultado com uma soma de verificação confiável ou com a soma de uma cópia da origem verificada separadamente.
5. Se a transferência parou, mas o arquivo remoto não mudou, retome num cliente que leia por deslocamento. Reinicie do zero se houver mudança no nome, no tamanho ou na versão atual do arquivo remoto durante a interrupção.
6. Abra o arquivo local concluído e liste de novo o diretório remoto. Guarde o log do cliente e a operação exata se um segundo download retornar bytes diferentes. O SFTP não tem shell nem comando de hash no servidor.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral SFTP do dosya cujo cartão Transfer mostra comandos put e get, incluindo a ação get usada para baixar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral SFTP do dosya cujo cartão Transfer mostra comandos put e get, incluindo a ação get usada para baixar. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Permission denied** pode indicar que a função no espaço de trabalho não tem acesso SFTP ou de download. **No such file** abrange caminho ausente ou oculto. Substituir um arquivo pode desatualizar um identificador em cache. O gateway atualiza o caminho uma vez se o objeto antigo retornar 404. Leituras que atingem o limite de requisições respeitam `Retry-After` por até três novas tentativas. Falhas transitórias de rede em GET ou 500/502/504 têm no máximo duas.

Um download bem-sucedido só cria uma cópia local. Não remove, compartilha nem altera o arquivo remoto do dosya. A exclusão local não afeta o armazenamento na nuvem, a menos que o cliente envie uma exclusão remota separada.

## Resultado esperado

Um arquivo local completo existe no destino escolhido, seu tamanho corresponde à listagem remota atual e toda comparação de soma de verificação usa os bytes realmente baixados. O original continua no mesmo espaço de trabalho e na mesma pasta do dosya.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Conectar por SFTP com uma chave restrita](/integrations/sftp-restricted-key)
