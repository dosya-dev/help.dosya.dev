---
{
  "articleId": "hc-edit-text",
  "locale": "pt-br",
  "revision": 1,
  "title": "Edite um arquivo de texto no navegador",
  "summary": "Edite arquivos de texto compatíveis de até 2 MiB no navegador do dosya, salve todo o conteúdo como nova versão e resolva falhas ao salvar com segurança online.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts e apps/api/src/lib/upload/init-gates.ts. O comportamento em produção não foi testado de novo. Conferência pontual do código em 2026-10-23: apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e fluxo de início de envio. Distingue o editor de texto simples/Markdown em página inteira da sobreposição do visualizador, incluindo carregamento do conteúdo atual, controles de salvamento, rascunhos e verificações de conflito no dispositivo. Data da revisão original do artigo completo mantida. A produção não foi consultada.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "editar arquivo de texto",
    "editor no navegador",
    "salvar texto",
    "armazenamento em nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
O visualizador no navegador permite editar arquivos de texto reconhecidos de até 2 MiB. Salvar envia todo o conteúdo do editor como nova versão do mesmo arquivo do dosya. Não há salvamento automático de cada tecla digitada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de edição de texto no navegador: abrir arquivo compatível, salvar e conferir a nova versão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Faça uma alteração controlada no editor em tela cheia, salve o documento inteiro e confirme a versão resultante antes de encerrar a tarefa. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Arquivos compatíveis e permissões

São reconhecidas extensões comuns de texto simples, código-fonte, configuração, marcação, dados, legendas, scripts de terminal e diferenças entre arquivos. Nomes sem extensão, como `README`, `LICENSE`, `Dockerfile` e `Makefile`, e arquivos comuns iniciados por ponto também são aceitos. Tipos MIME de texto reconhecidos também permitem a detecção. Há modos de sintaxe para TypeScript e JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust e Go. Nos demais casos, usa-se texto simples.

O controle **Editar** aparece se a detecção de texto funcionar, o tamanho armazenado for de até 2 MiB e o arquivo não tiver bloqueio completo. Para salvar, ainda é preciso passar pelas verificações de envio: participação no espaço de trabalho, permissão **Enviar arquivos**, restrição de pasta, destino ativo, política de bloqueio, políticas de tamanho e extensão, cota de armazenamento e transferências simultâneas. Assim, um arquivo em modo só visualização ou com outra restrição pode abrir no editor e falhar ao salvar.

## Passo a passo

1. Abra o arquivo em **Arquivos** no navegador. Confira o nome no cabeçalho antes de escolher **Editar**.
2. Para `.txt`, `.md` e `.markdown`, Arquivos abre o editor CodeMirror em página inteira com o conteúdo atual, mesmo que a prévia fosse de uma versão antiga. Outros textos legíveis reconhecidos abrem na sobreposição com a versão selecionada na prévia. Ambos quebram linhas longas. A página inteira segue o tema do app, e a sobreposição usa tema de código escuro.
3. Faça a alteração necessária. Use o comando normal de desfazer do editor para reverter algo digitado e não salvo.
4. Selecione **Salvar** na página inteira ou **Salvar versão** na sobreposição. O botão muda para **Salvando…** enquanto o dosya envia o texto completo. Ctrl+S ou Command+S também salva na página inteira. Se a verificação anterior ao envio detectar outra versão, examine o conflito antes de prosseguir.
5. Na página inteira, o salvamento bem-sucedido mostra **Salvo como nova versão**, atualiza o estado de salvamento e mantém o editor aberto. Na sobreposição, mostra **Salvo — Arquivo salvo como nova versão.**, fecha o editor sobreposto e atualiza o visualizador.
6. Reabra o arquivo, confira o trecho editado e use **Versões** se precisar comparar o conteúdo anterior.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Referência do visualizador de arquivos com Edit no cabeçalho e conferência da versão no painel de detalhes no fluxo de trabalho web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Esta referência mostra o editor sobreposto. Texto simples e Markdown agora abrem em uma página inteira separada. Use **Histórico de versões** nela ou volte a **Arquivos** para conferir a versão salva. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Salvamento e recuperação

Fechar não envia o conteúdo aberto no editor. Na página inteira, sair com alterações não salvas oferece **Continuar editando** ou **Descartar alterações**. Recarregar ou fechar a aba solicita o aviso do próprio navegador. Se o armazenamento do navegador estiver disponível, o editor guarda rascunhos locais e pode oferecer **Restaurar** ou **Descartar** em uma abertura posterior compatível. Isso não é salvamento automático na nuvem nem recuperação garantida. A sobreposição não tem confirmação específica de alterações não salvas nem recuperação por rascunho local. Copie textos importantes não salvos para outro lugar antes de fechá-la.

O editor em página inteira verifica se outra versão foi salva antes do envio e pode oferecer **Cancelar**, **Substituir** ou **Salvar como cópia**. **Substituir** acrescenta seu rascunho como nova versão atual. **Salvar como cópia** cria outro arquivo na mesma pasta e o abre. A sobreposição não verifica conflitos assim. Nenhuma requisição de salvamento inclui verificação atômica da versão esperada. Coordene edições simultâneas mesmo sem aviso.

Um erro ao carregar a página inteira permanece na tela com **Tentar novamente**. Na sobreposição, o erro fecha o editor e mostra **Editor indisponível — Não foi possível abrir o editor de texto.** Confira o acesso e a conexão antes de reabrir. Falhas ao salvar mostram **Não foi possível salvar o arquivo.** na página inteira ou **Não foi possível salvar** na sobreposição, com detalhes como **Não foi possível iniciar o envio** ou **Erro ao salvar**. Preserve o conteúdo aberto e resolva a causa: permissão, política, cota, bloqueio ou rede. Após uma resposta incerta, confira o conteúdo atual antes de concluir que nada foi salvo. Sessões de envio abandonadas são removidas pela limpeza de sessões inativas. A interface de salvamento não garante liberação imediata das vagas de transferência que elas ocupam.

Salvar não altera o objeto de armazenamento existente. A ação registra uma nova versão do mesmo arquivo. As versões anteriores seguem a retenção e os limites de versões do espaço de trabalho e podem ser restauradas enquanto disponíveis. Restaurar depois é uma alteração separada. Fechar sem salvar não cria versão.

## Resultado esperado

O conteúdo editado reabre com a mesma identidade de arquivo, e o histórico mostra uma versão recém-salva. Se o salvamento foi recusado antes de qualquer gravação, a versão armazenada anterior continua atual. Preserve o rascunho separadamente e confira o conteúdo atual se a resposta foi incerta.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Use o histórico de versões](/files/version-history)
