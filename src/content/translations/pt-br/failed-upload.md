---
{
  "articleId": "hc-failed-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de envio de arquivos",
  "summary": "Leia o erro do envio e tente de novo enquanto tiver o arquivo original. Após recarregar, use Retomar e confira a cópia concluída.",
  "category": "troubleshooting",
  "articleSlug": "failed-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "App web atual no Chrome verificado com API/D1/R2 isolados em 2026-10-11. Um PUT de envio real foi interrompido para gerar Network error. A conexão foi restabelecida e o envio repetido. Durante outro PUT retido, a página foi recarregada, um arquivo diferente foi recusado e Resume foi usado com o original. As duas amostras baixadas de 49 bytes corresponderam aos originais. Capturas locais reais mostram fila, Resume no painel e transferências concluídas. Recuperação em várias partes, todos os navegadores, recusas do espaço de trabalho e produção foram revisados no código, sem teste manual.",
  "related": [
    "hc-upload-files",
    "hc-file-request"
  ],
  "keywords": [
    "erro de envio",
    "envio travado",
    "tentar de novo",
    "retomar envio",
    "interrompido",
    "recarregar",
    "arquivo de origem",
    "conexão",
    "cota",
    "permissão"
  ],
  "sourceRevision": 1,
  "sourceHash": "4fb779a1532805e0d0b1638a36350938e35e742ca485deeecdd0ad221b7200f7"
}
---
Leia a mensagem do item com falha em **Envios → Fila de envios**. Corrija a causa indicada e selecione **Repetir** enquanto a aba ainda mantiver o arquivo original. Se o envio foi interrompido ao recarregar a página, use **Retomar** na lista pequena inferior direita e selecione o original de novo. Confira a cópia concluída no destino antes de remover o original.

## Antes de começar

- Mantenha o arquivo original disponível no dispositivo. Um item na fila ou uma barra de progresso não comprova cópia concluída na nuvem.
- Anote erro exato, horário aproximado, nome do arquivo e espaço de trabalho/pasta desejados. Se o erro aparecer cortado na fila, passe o ponteiro para ler a mensagem completa.
- Confira o espaço de trabalho e **Opções de envio → Pasta**. Um item já na fila mantém o destino original. Mudar a pasta afeta novos envios.
- Estas etapas são para envios comuns com login. [Solicitações de arquivos](/sharing/file-request) anônimas têm regras próprias de validade, tipo, tamanho e quantidade.
- Mantenha a aba aberta e o computador ativo ao testar uma nova tentativa. Não feche a página só para atualizar um progresso parado: isso pode exigir selecionar o arquivo de novo.

## Etapas para identificar envio com erro ou travado

1. **Abra Envios na barra lateral.** Encontre a linha em **Fila de envios**. Uma linha com erro informa a causa e mostra **Repetir**. A lista pequena inferior direita também mostra progresso e ações. Expanda pela seta se necessário.
2. **Diferencie Na fila, Erro e Interrompido.** Na fila pode indicar que outro envio usa as vagas de transferência. Um envio ativo mostra bytes ou porcentagem. Erro exige corrigir a causa. Interrompido na lista inferior direita indica que esta aba precisa do arquivo de origem de novo.
3. **Confira conexão e conta.** Restabeleça a conexão e entre na conta se o app pedir. Se todos os testes pequenos falharem, confira [status do serviço](https://status.dosya.dev). Um único erro não comprova indisponibilidade.
4. **Confira a recusa antes de repetir.** Em erro de permissão ou pasta, peça ao proprietário do espaço de trabalho para conferir permissão de envio e destino. Para armazenamento, tamanho ou tipo, corrija o limite indicado. Repetir não muda função nem capacidade de armazenamento.
5. **Evite tentativas duplicadas.** Mantenha a linha com falha até entender destino e resultado. Não adicione o mesmo arquivo grande repetidamente enquanto outra tentativa puder estar em andamento.

<figure class="help-screenshot">
  <a href="/screenshots/upload-error-retry-2026-10-11.webp">
    <img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página real Upload files com Network error para recovery-example.txt, ação Retry na Upload queue e Retry all failed." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>A amostra falhou com <strong>Network error</strong>. Leia a causa em <strong>Upload queue</strong> e use <strong>Retry</strong> da linha após restabelecer a conexão. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas para tentar de novo na aba atual

1. **Resolva a causa.** Restabeleça a conexão em caso de interrupção de rede. Se o espaço de trabalho recusou, corrija permissão ou política antes de tentar de novo.
2. **Selecione Repetir na linha.** Use **Repetir** ao lado do nome na Fila de envios ou a seta circular de repetição na lista inferior direita.
3. **Use Reenviar todas as falhas só quando adequado.** A ação repete itens com falha cujos arquivos de origem continuam nesta aba. Após recarregar, a ação em lote muda as linhas com falha mantidas para **Interrompido**, permitindo Retomar e selecionar os originais.
4. **Aguarde Concluído.** Confira o destino desejado com **Ver arquivo** ou **Abrir local de destino** na linha concluída. Abra sua cópia concluída e confirme que é a versão esperada.

Se Repetir estiver desativado na linha, esta aba não tem mais o arquivo de origem. A dica de ferramenta explica que você precisa adicioná-lo de novo. Use também **Reenviar todas as falhas** para mudar linhas com erro mantidas para Interrompido no painel e siga as etapas de Retomar abaixo. Um rótulo Repetir no menu de contexto não comprova que a origem continua disponível.

## Etapas para retomar após recarregar

1. **Encontre Interrompido na lista inferior direita.** Recarregar mantém entradas recentes da fila, mas perde os objetos File que representam os arquivos na memória do navegador. A página Fila de envios pode mostrar uma linha neutra. A lista inferior direita oferece **Retomar**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Página de envio após recarregar, com resume-example.txt marcado Interrupted e botão Resume na lista inferior direita." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Encontre <strong>Interrupted → Resume</strong> na <strong>lista de envios inferior direita</strong>. A fila principal não oferece o mesmo seletor de arquivo de origem. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

2. **Selecione Retomar.** No seletor de arquivos do sistema, escolha o original no dispositivo.
3. **Confira divergências antes de continuar.** O arquivo selecionado precisa ter o mesmo nome e tamanho da entrada da fila. Se diferir, o app informa **O arquivo não corresponde: o nome ou o tamanho é diferente.** Selecione o original correto. Não renomeie outro arquivo para passar na verificação.
4. **Aguarde o envio terminar.** Um envio pequeno em requisição única recomeça a transferência. Um envio em várias partes com sessão salva válida pode reutilizar partes registradas no servidor. Retomar não garante que toda sessão interrompida continue válida.
5. **Confira a cópia concluída.** Encontre **Concluído** e use Ver arquivo ou Abrir local de destino. Em trabalhos importantes, compare a cópia no destino com o original antes de remover a origem.

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Dois envios de arquivos de amostra concluídos na Upload queue real, com Done e ações View file e Go to location." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>As duas transferências de amostra mostram <strong>Done</strong>. <strong>View file</strong> e <strong>Go to location</strong> ajudam a conferir o resultado no destino desejado. <a href="/screenshots/upload-recovered-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

Um envio que permite nova tentativa termina após a causa ser corrigida ou informa um erro mais específico. Um envio interrompido pode continuar após selecionar o original, se a sessão e o destino ainda forem válidos. O arquivo concluído aparece no espaço de trabalho e na pasta corretos.

Para concluir, confira o destino real. Progresso em 100%, uma entrada na fila ou uma mensagem de erro dispensada não comprovam que o arquivo e a versão corretos estejam disponíveis ali.

## Limites e ações que exigem cuidado

- **Retomar confere nome e tamanho, não identidade.** Outro arquivo com mesmo nome e tamanho pode passar. Escolha o original real e evite um arquivo editado durante a recuperação.
- Entradas recentes ficam neste navegador. O armazenamento do navegador pode ser indisponível ou apagado e só as mais recentes são mantidas. Sair da conta limpa o estado de envio. Outro navegador não retoma a partir desta lista.
- **Limpar concluídos** na fila e **Limpar** no painel também dispensam entradas com falha ou canceladas. Não corrigem a causa nem comprovam sucesso. Guarde a mensagem até registrar o necessário.
- **Cancelar** encerra a transferência. É diferente de uma entrada Interrompido recuperável. Se cancelou de propósito e ainda precisa do arquivo, inicie outro envio.
- Uma sessão salva de envio em várias partes pode vencer ou ser recusada depois. Não conte com a recuperação após mudança na origem, perda de permissões ou desaparecimento do destino.
- Envio comum é separado do fluxo de trabalho do Vault com criptografia no dispositivo. Esses controles de recuperação de fila não convertem o arquivo em conteúdo do Vault.

## Solução de problemas

**Repetir retorna o mesmo erro.** A causa pode persistir. Confira mensagem, espaço de trabalho, pasta, função e política de armazenamento/arquivo. Clicar repetidamente não remove uma recusa.

**O progresso parece parado.** Confira bytes, conexão e vagas de transferência ativas. Um item na fila pode aguardar outro envio. Mantenha a aba aberta. Após resolver restrições, teste um arquivo pequeno inofensivo no mesmo destino.

**Retomar não aparece.** Expanda a lista inferior direita. Se a linha antiga mostrar Erro após recarregar, use Reenviar todas as falhas para liberar a seleção da origem. Se o item foi limpo, cancelado ou é de uma conta anterior, confira se há cópia concluída no destino e adicione o original por Envios.

**O arquivo tem nome e tamanho correspondentes, mas o conteúdo mudou.** Não use essa verificação como prova. Prefira um original inalterado disponível. Se não puder identificá-lo, preserve as versões disponíveis e peça ajuda privada antes de confiar em recuperação parcial.

**Uma solicitação de arquivos recusa o mesmo arquivo.** Confira as regras da solicitação e fale com o proprietário. Envios com login no espaço de trabalho e solicitações para destinatários têm restrições diferentes.

**Uma amostra pequena funciona, mas o original falha.** Informe a diferença, erro exato, tamanho/tipo aproximados, versões do navegador/sistema, horário e destino. Comece pelo [suporte privado](https://app.dosya.dev/support) ou [fale com o suporte](https://dosya.dev/contact/) se não puder entrar. Não inclua senhas, chaves, links privados ou o arquivo original em perguntas públicas.

## Perguntas frequentes

### Recarregar continua o envio automaticamente?

Não. Recarregar elimina o arquivo de origem da memória do navegador. Um item ativo fica Interrompido e exige Retomar com o original.

### Preciso selecionar de novo todo arquivo com falha?

Não. Repetir funciona enquanto a aba mantiver o arquivo na memória (objeto File). Após recarregar, selecione-o de novo antes de iniciar outra transferência com essa origem.

### Limpar concluídos remove arquivos concluídos da nuvem?

Não. Dispensa entradas da fila. Remover arquivos da nuvem é outra ação em Arquivos.

### Posso excluir o original quando a barra chegar a 100%?

Mantenha-o até a fila informar conclusão e você conferir a cópia no destino e a versão esperada.

## Guias relacionados

- [Envie arquivos e pastas](/uploading/files-and-folders)
- [Receba arquivos de clientes por solicitação de arquivos](/sharing/file-request)
- [Entenda por que envios grandes falham](https://dosya.dev/blog/why-large-uploads-fail)
