---
{
  "articleId": "hc-upload-recover-after-refresh",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recuperar um envio após atualizar a página",
  "summary": "Retome um envio interrompido no navegador selecionando o mesmo arquivo original. Verifique a cópia concluída na nuvem sem criar uma duplicata.",
  "category": "uploading",
  "articleSlug": "upload-recover-after-refresh",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão do código em 2026-10-14 com base em apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-persistence.test.ts, apps/web/src/lib/upload-runner.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts e testes locais específicos. As capturas mantêm amostras isoladas e correspondem aos controles atuais Interrompido e Concluído. Correção pontual do código-fonte conferida em 2026-10-23 com base em apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts e apps/web/src/pages/uploads.tsx. Foram corrigidas as unidades binárias do envio em várias partes e, quando aplicável, a distinção entre o destino original de uma linha mantida e as opções atuais para novas linhas. A data de revisão do artigo inteiro e as capturas mantêm seu escopo original. Nenhum envio em produção foi realizado.",
  "related": [
    "hc-failed-upload",
    "hc-upload-states",
    "hc-cancel-upload"
  ],
  "keywords": [
    "retomar envio após atualizar a página",
    "envio interrompido no navegador",
    "selecionar novamente arquivo de envio",
    "recuperação de envio de arquivo à nuvem",
    "fila de envios do dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "c6cc03e3256353d1da9a713bcd11b111eeb8124482a0594ecf9d2767a2be3fee"
}
---
Atualizar a página mantém os metadados recentes da fila no armazenamento local, mas a página não recupera automaticamente a permissão de ler o original. O dosya muda linhas **Uploading** ou **Na fila** para **Interrompido** e exige selecionar o original novamente. Linhas concluídas, com falha e canceladas mantêm seus estados finais.

A recuperação depende da forma de envio. Arquivos maiores que **50 MiB** usam envio em várias partes. O dosya consulta quais partes de **10 MiB** chegaram ao servidor e envia só as que faltam. Um arquivo menor, enviado em uma só requisição, recomeça do byte zero após ser selecionado novamente.

## Antes de começar

- Mantenha o arquivo original no local atual, sem renomear nem editar.
- Abra o dosya com a mesma conta e no mesmo espaço de trabalho usados para iniciar o envio.
- Confira se o arquivo já aparece como **Concluído** no painel de envios ou na **Fila de envios**. Confira também a pasta de destino em **Arquivos**. A recuperação pode detectar uma sessão concluída pelo servidor mesmo que a linha restaurada não tenha atalho direto para o arquivo.
- Se a pasta de destino foi excluída, bloqueada ou definida como só leitura, resolva o problema de acesso antes de retomar.

## Etapas: retomar o envio interrompido

1. Volte ao dosya após recarregar a página e expanda o painel de envios no canto inferior direito.
2. Encontre a linha no estado **Interrompido**. Confirme nome, tamanho e destino antes de selecionar qualquer coisa.
3. Selecione **Retomar** nessa linha. O dosya abre o seletor de arquivos do navegador porque a aba recarregada não recupera um arquivo local automaticamente.
4. Escolha o original. Nome e tamanho em bytes devem corresponder à linha interrompida. Se qualquer um diferir, o dosya recusa a seleção para impedir que outro arquivo substitua o original sem aviso.
5. Mantenha a página aberta enquanto a linha volta a **Na fila** e mostra progresso em bytes. Na recuperação em várias partes, o estado no servidor define quais números de parte faltam. Só a porcentagem salva não é definitiva.
6. Aguarde **Concluído**. Use **Abrir em Arquivos** se disponível. Caso contrário, vá a **Arquivos** e abra o destino registrado. Confirme que o item na nuvem tem nome e tamanho em bytes esperados.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Painel de envios do dosya com resume-example.txt como Interrupted e o controle Resume." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Após atualizar, expanda o painel de envios e use <strong>Resume</strong> na linha interrompida. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Página Upload do dosya com os dois arquivos de amostra concluídos após retomar o envio interrompido." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>A linha recuperada chega a <strong>Done</strong> e oferece os controles <strong>View file</strong> e <strong>Go to location</strong>. <a href="/screenshots/upload-recovered-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

O envio da linha interrompida é retomado após você selecionar o original correspondente e, ao final, muda para **Concluído**. Aparece exatamente um resultado desejado na nuvem, no destino original, com tamanho exibido igual ao do arquivo local.

## Limites e detalhes importantes

- Navegadores não deixam um site manter acesso irrestrito a um arquivo local após recarregar. É preciso selecionar o arquivo original novamente.
- O dosya mantém só as **50** transferências mais recentes nesse perfil do navegador. Limpar dados do site, usar sessão privada, trocar de navegador ou entrar com outra conta pode remover ou ocultar a linha de recuperação.
- **Repetir** só funciona em uma linha com falha enquanto a aba atual tiver o arquivo original. Após recarregar, uma linha **Erro** mantida fica com Repetir desativado. Abra **Envios → Fila de envios**, escolha **Reenviar todas as falhas** para mudá-la para **Interrompido**, selecione **Retomar** e escolha o original correspondente. Uma linha que estava no estado Na fila ou Uploading ao recarregar já aparece como Interrompido e permite usar Retomar diretamente.
- Uma diferença gera **Não foi possível retomar** com `That file does not match (name or size differs).` O dosya não compara hashes de dois arquivos de mesmo nome e tamanho antes de retomar. Escolha o original com cuidado.
- Não arraste o arquivo para a área principal de envio em lugar de **Retomar**. Isso inicia outro envio e pode gerar conflito de nome ou outra versão.
- Linhas concluídas são preservadas ao atualizar. Verifique **Concluído** antes de reiniciar uma transferência que já possa ter terminado.
- Retomar não anula as regras atuais. Armazenamento, acesso da função, destino excluído, desbloqueio de pasta expirado ou tipo de arquivo recém-bloqueado ainda podem impedir a transferência restante ou a conclusão.

## Solução de problemas

**Retomar diz que o arquivo não corresponde.** Selecione o original com o mesmo nome e tamanho exato em bytes. Se você o renomeou ou editou, remova a linha interrompida e inicie um novo envio para tratar explicitamente o arquivo alterado.

**A linha continua Interrompido após selecionar.** Confirme que escolheu um arquivo em vez de fechar o seletor. Abra **Retomar** novamente e observe a mensagem **Não foi possível retomar**. Ela indica diferença no nome ou tamanho.

**O envio volta a Erro.** Leia o erro abaixo do nome do arquivo. Confira armazenamento do espaço de trabalho, permissão de envio, pasta de destino e estabilidade da rede antes de repetir.

**O arquivo já existe na nuvem.** Abra o destino em Arquivos e compare nome, tamanho e versão atual. Se o envio desejado já terminou, remova a linha interrompida. Não a retome só para eliminar o aviso.

**Você não tem mais o arquivo original.** O navegador não pode concluir o envio sem esses bytes. Remova a linha interrompida e recupere o original no dispositivo de origem ou em outra cópia confiável.

**Retomar começa em zero por cento.** Isso é esperado se o arquivo usou uma só requisição ou se a sessão de envio em várias partes não puder mais ser recuperada. Mantenha o original sem alterações e deixe a nova transferência terminar.

**A linha sumiu após entrar na conta.** Os metadados do envio estão vinculados ao perfil do navegador e à conta que os salvou. Volte a esse navegador e entre nessa conta. Se a linha foi limpa ou saiu das 50 mais recentes, confira Arquivos antes de criar uma nova tentativa.

## Guias relacionados

- [Entender o progresso dos envios e os estados das transferências](/uploading/progress-and-states)
- [Resolver problemas de envio](/troubleshooting/failed-upload)
- [Cancelar um envio com segurança](/uploading/cancel-upload)
