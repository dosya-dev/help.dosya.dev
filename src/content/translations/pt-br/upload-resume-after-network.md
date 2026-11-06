---
{
  "articleId": "hc-upload-resume-after-network",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retomar um envio após uma interrupção de rede",
  "summary": "Recupere um envio à nuvem interrompido pela rede: repita na mesma aba ou selecione o arquivo original novamente após recarregar a página.",
  "category": "uploading",
  "articleSlug": "upload-resume-after-network",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.test.ts, apps/web/src/lib/upload-persistence.test.ts, apps/api/src/lib/upload/body-pipeline.ts e apps/api/src/pages/api/upload/[sessionId]/status.ts. Foram verificados o tratamento de erros de rede, a preservação de Erro após recarregar, a recuperação de linhas na fila/em envio como Interrompido, a mudança por Reenviar todas as falhas sem objeto File mantido, a validação exata de nome e tamanho em Retomar, o limite de 50 MiB para envio em várias partes, o reuso de partes de 10 MiB, o reinício em requisição única, as sessões concluídas sem atalhos de arquivo e os itens cancelados. A captura de tela existente da linha com falha foi examinada. Nenhum recurso visual mudou.",
  "related": [
    "hc-failed-upload",
    "hc-upload-recover-after-refresh",
    "hc-cancel-upload"
  ],
  "keywords": [
    "retomar envio após falha de rede",
    "repetir envio à nuvem com falha",
    "envio de arquivo interrompido pela rede",
    "fila de envios do dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "84323685f19f91a038267a3cb695ce4c6f14f4d94767fda2ff61de9da68c803c"
}
---
Uma transferência com falha pode mostrar **Erro de rede.** em uma linha **Erro**. Se a mesma aba ainda tiver o arquivo original, **Repetir** recoloca a linha na fila. Recarregar mantém a linha **Erro**, mas remove seus bytes. Escolha **Reenviar todas as falhas** para mudá-la para **Interrompido** e use **Retomar** para selecionar o original. Uma linha ainda **Na fila** ou **Uploading** ao recarregar vira **Interrompido** imediatamente.

## Antes de começar

- Mantenha o arquivo original com o mesmo nome e tamanho. Retomar recusa outra seleção com **O arquivo não corresponde: o nome ou o tamanho é diferente.**
- Confirme o espaço de trabalho e o destino da linha antes de continuar. Repetir não move o envio para a pasta aberta no momento.
- Restabeleça uma conexão estável antes de escolher uma ação. Repetir várias vezes não corrige uma rede indisponível.

## Etapas: retomar um envio após uma interrupção de rede

1. Abra **Envios** ou expanda a lista de envios no canto inferior direito.
2. Identifique a linha com falha pelo nome, tamanho, espaço de trabalho e destino. Registre o erro antes de mudar algo.
3. Restabeleça a conexão e abra uma página normalmente para confirmar que a condição **Erro de rede.** foi resolvida.
4. Se a aba ficou aberta e **Repetir** está ativo na linha **Erro**, selecione-o. O dosya limpa o erro anterior e devolve o mesmo item a **Na fila**.
5. Após recarregar, uma linha com falha continua **Erro**, com Repetir desativado. Confira todas as linhas com falha e escolha **Reenviar todas as falhas**. As linhas sem originais mantidos mudam para **Interrompido** e guardam o erro anterior como referência.
6. Escolha **Retomar** na linha **Interrompido** afetada, selecione o arquivo original sem alterações e confirme no seletor. Uma linha que estava Na fila ou Uploading ao recarregar pode começar nesta etapa, pois a recuperação já a marcou como Interrompido.
7. Acompanhe a volta da linha a **Na fila** ou **Uploading**. Aguarde **Concluído** e use **Ver arquivo** ou **Abrir local de destino** para conferir o resultado armazenado.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página Upload files do dosya com recovery-example.txt marcado Error após Network error e Retry disponível na linha com falha." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption><strong>Network error</strong> aparece abaixo do arquivo afetado. Restabeleça a conexão e escolha <strong>Retry</strong> nessa linha. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Primeiro, tente reenviar um item afetado. **Reenviar todas as falhas** só recoloca na fila linhas cujos arquivos ainda estão disponíveis nesta aba. Linhas recarregadas ficam como **Interrompido** para você selecionar os originais novamente.

## Resultado esperado

A linha original da fila chega a **Concluído**, e um arquivo aparece no destino original. Arquivos maiores que 50 MiB usam envio em várias partes de 10 MiB e podem reaproveitar partes que o servidor ainda registra como enviadas. Arquivos de até 50 MiB reiniciam sua requisição única do zero após serem selecionados novamente.

Se o servidor indicar que a sessão retomada já terminou, a linha muda para **Concluído** sem enviar novamente. A linha recuperada pode não ter atalho direto **Ver arquivo** ou **Abrir local de destino**. Abra **Arquivos** e confira manualmente o destino registrado.

## Limites e detalhes importantes

- Repetir continua o mesmo item da fila. Soltar o arquivo na área principal de envio cria outro item e pode gerar duplicata ou conflito de nome.
- Arquivos maiores que 50 MiB usam partes de 10 MiB e podem retomar a partir das partes ainda registradas no servidor. Retomar consulta o estado do servidor, sem confiar só na porcentagem salva no navegador.
- Arquivos de até 50 MiB usam uma requisição. Não têm partes reaproveitáveis. Retomar reinicia essa requisição do zero.
- Retomar só valida nome e tamanho na seleção. Mantenha o original sem alterações, pois outro arquivo pode ter os mesmos valores.
- Recarregar preserva no máximo os 50 registros mais recentes nesse navegador. Preserva metadados, não o conteúdo local do arquivo.
- O dosya avisa antes de fechar ou recarregar se houver linhas **Na fila** ou **Uploading**. Desligar o navegador ou dispositivo ainda pode interrompê-las.
- Uma tentativa parada de propósito, com estado **Cancelado**, não pode ser retomada. Confira Arquivos e inicie um novo envio se não houver cópia concluída.

## Solução de problemas

**Repetir está desativado após recarregar.** A linha com falha continua corretamente **Erro**, mas o navegador não tem mais os bytes do original. Escolha **Reenviar todas as falhas** para mudá-la para **Interrompido**. Selecione **Retomar** e escolha o arquivo original com o mesmo nome e tamanho.

**A linha já está Interrompido após recarregar.** Estava Na fila ou Uploading. Selecione **Retomar** diretamente. **Reenviar todas as falhas** só é necessário para mudar linhas Erro mantidas.

**Retomar diz que o arquivo não corresponde.** Selecione o arquivo com o nome original e o tamanho original em bytes. Se o arquivo foi editado ou substituído, mantenha a linha interrompida como referência e inicie intencionalmente um novo envio.

**A linha falha de novo imediatamente.** Copie a nova mensagem. Falhas de armazenamento, extensão, permissão, bloqueio de destino e limite do espaço de trabalho exigem corrigir a causa indicada antes de tentar o envio novamente.

**Há duas linhas para o mesmo arquivo.** Não continue repetindo ambas. Confira se alguma cópia chegou a Arquivos, cancele a tentativa ativa desnecessária e mantenha a linha com destino correto.

## Guias relacionados

- [Resolver problemas de envio](/troubleshooting/failed-upload)
- [Recuperar um envio após atualizar a página](/uploading/upload-recover-after-refresh)
- [Cancelar um envio](/uploading/cancel-upload)
