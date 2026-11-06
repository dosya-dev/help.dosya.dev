---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "pt-br",
  "revision": 1,
  "title": "Substitua um item rejeitado na solicitação de arquivos",
  "summary": "Remova um item rejeitado na verificação prévia, adicione outro dentro das regras para envio automático e tente novamente após falhas sem reenviar arquivos recebidos.",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts. Correção pontual do envio automático conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante de entrega), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "substituir item rejeitado da solicitação",
    "fluxo de trabalho do remetente da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
Uma linha rejeitada nunca foi enviada. Leia o motivo exato, remova-a e adicione um arquivo corrigido. Só use **Retry** se o arquivo passou na verificação prévia, mas falhou durante a transferência.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: leia a rejeição, remova a linha não enviada, adicione um arquivo corrigido e só repita uma falha de transferência." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha a recuperação conforme o estado no registro: substitua um arquivo rejeitado localmente ou repita uma linha cuja transferência já começou. <a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Leia o texto vermelho abaixo do item. A verificação prévia pode mostrar **This file is empty**, **There is no slot left on this request**, texto de extensão ausente ou proibida e a comparação exata de tamanho por arquivo.
2. Se a linha foi rejeitada antes do envio, use seu ícone de remoção. Itens rejeitados não ocupam vaga nem enviam bytes. Removê-los não exclui nada do dosya.
3. Prepare outro arquivo corrigindo a causa indicada: adicione uma extensão aceita, exporte um conteúdo não vazio, reduza o tamanho individual ou peça ao remetente que aumente o limite de uma solicitação cheia.
4. Confira o novo arquivo antes de usar o seletor de arquivos ou pastas, arrastar e soltar, colar ou usar fotos/câmera no celular para adicioná-lo. O envio de um arquivo aceito começa automaticamente. Não há botão Upload separado. Confirme que a linha não mostra mais **cannot be sent** e acompanhe o progresso.
5. Aguarde a marca de sucesso e o comprovante de entrega do novo arquivo. Arquivos já concluídos ficam acima do divisor datado e não voltam à fila ativa.
6. Ao retornar, se a linha falhou após o início da transferência e o resultado é incerto, confira o comprovante de entrega e as entregas anteriores antes de escolher **Retry**. Na mesma página carregada, novas tentativas de arquivos grandes reutilizam a sessão, mas repetem cada parte de 10 MiB desde a parte 1. O servidor confirma partes já registradas sem outro envio ao object storage. **Discard _filename_** tenta abortar a sessão e liberar a vaga. Nem a remoção local nem a resposta de aborto garantem recuperação imediata da vaga. Veja no guia de envio os casos de sessão concluída e acesso expirado.

## Resultado esperado

O item local inválido nunca sai do navegador. O arquivo corrigido é enviado uma vez, e os arquivos anteriores enviados com sucesso ficam no registro de recebidos.

Uma resposta 403 pausa as linhas restantes e abre **Your access timed out**. Digite novamente a senha da solicitação para continuar.
Uma falha de conexão pode mostrar **The connection dropped. Nothing was saved.** em uma requisição de arquivo pequeno. Essa mensagem do cliente não prova que o servidor não gravou nada antes de perder a resposta. Confira as entregas ao retornar e peça ao remetente que verifique o destino antes de repetir um envio de resultado incerto.

## Guias relacionados

- [Envie arquivos a uma solicitação](/sharing/request-upload)
- [Resolva problemas de uma solicitação](/sharing/troubleshoot-file-request)
