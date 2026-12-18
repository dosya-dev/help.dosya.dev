---
{
  "articleId": "hc-remote-download-start",
  "locale": "pt-br",
  "revision": 2,
  "title": "Iniciar um download por URL direta",
  "summary": "Inicie um download no servidor por uma URL HTTPS direta de arquivo, escolha a pasta no dosya e resolva recusas de permissão, tamanho, cota ou URL.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisão local do código-fonte em 2026-10-14 conforme apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts e apps/api/src/lib/ingest/register.ts. Nenhuma URL externa nem espaço de trabalho em produção foi acessado. Revisado em 2026-12-18 para os limites de download por URL baseados no plano, em apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "download por URL direta",
    "envio de arquivo pelo servidor",
    "armazenamento na nuvem buscar URL",
    "limites de download por URL no dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "3a8b4cd9b1a7cfdf7b289cfddeceed185d7f0f7173e3bcec9849f7ce5deafb5d"
}
---
O download por URL busca um arquivo HTTPS público nos servidores do dosya e o registra na pasta escolhida do espaço de trabalho. A transferência não usa a conexão do navegador. Você pode fechar a página após iniciar a tarefa.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Fluxo de início de download por URL com URL HTTPS direta de arquivo, destino Home ou pasta selecionada, botão Fetch file e linha de tarefa na fila." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Envie um objeto HTTPS que possa ser baixado diretamente para a pasta pretendida e confirme que o dosya cria uma tarefa no servidor, na fila. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos e limites

Sua função precisa dar permissão para adicionar arquivos ao destino. Membros restritos a uma pasta só podem buscar arquivos para a subárvore permitida. Cota de armazenamento do espaço de trabalho, limite por arquivo, extensões permitidas ou bloqueadas e regras de backup bloqueado se aplicam antes ou na conclusão.

A origem deve ser uma URL `https` com resolução pública que retorne bytes de arquivo e tamanho positivo. Páginas de compartilhamento do Google Drive ou Dropbox são HTML e são recusadas. Obtenha um endereço direto de download. O dosya segue até **5 redirecionamentos** e verifica cada destino pelas regras de proteção contra endereços privados.

Quantas tarefas você pode rodar depende do plano do proprietário do espaço de trabalho. No plano Free, e num plano pago com pagamento em atraso, até **3** tarefas de download por URL podem rodar ao mesmo tempo num espaço de trabalho, que pode iniciar **20** numa janela móvel de **24 horas**. Planos pagos, incluindo testes grátis, permitem **30** tarefas simultâneas por espaço de trabalho e não têm contagem diária por espaço de trabalho. Todo plano também conta as tarefas iniciadas em todos os espaços de trabalho de que uma conta é proprietária: até **1.000** numa janela móvel de 24 horas, salvo se tivermos combinado outro limite com você. Remover uma linha antiga não libera a vaga dela em nenhuma das contagens.

A faixa na parte de baixo do cartão do link mostra a contagem que vale para você, por exemplo **4 de 20 nas últimas 24 horas**. Um espaço de trabalho Free também vê ali o link **Mudar para um plano superior agora** enquanto estiver abaixo de 80% do limite. A partir de 80% do limite, a faixa acrescenta **Você está perto do seu limite diário.** Quando o limite se esgota, ela mostra **Limite diário atingido.** com **A próxima vaga é liberada em** e um horário, e **Baixar arquivo** fica desativado até lá. Enquanto houver downloads em andamento, o painel de progresso no item **Integrações** da barra lateral mostra a mesma contagem.

Origens com suporte a intervalos e ETag forte podem chegar a **1 TB**. Origens sem retomada têm limite de **10 GiB**. Uma política com limite menor no espaço de trabalho pode recusar ambos os casos.

## Etapas

1. Mude para o espaço de trabalho de destino e abra **Integrações → Remote Downloads**.
2. Cole a URL direta no campo que mostra `https://example.com/big-file.zip`.
3. Deixe o botão de pasta em **Início** para a raiz do espaço ou selecione-o para abrir **Baixar na pasta**. Escolha uma pasta fora da lixeira e pressione **Selecionar**.
4. Selecione **Baixar arquivo**. O dosya verifica primeiro a URL, o tamanho informado, o tipo de conteúdo, o suporte a intervalos, a cota e a política do espaço.
5. Aguarde **Download iniciado**. A mensagem informa: **O dosya está baixando o arquivo para você. Você pode fechar esta página.** Uma nova linha aparece com status **queued**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Página Remote Downloads do dosya com campo de URL, seletor de destino Home, controle Fetch file e tabela de tarefas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A página inicial reúne envio de URL, escolha de destino e primeiro status na fila numa visualização específica do espaço de trabalho. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resolver uma recusa ao iniciar

- **Não foi possível iniciar o download – You don't have permission to add files** exige mudar a função ou o destino.
- **That looks like a web page, not a file – paste a direct link to the file itself** indica que a origem retornou HTML.
- **The server didn't report a file size, so this link can't be fetched** indica que o dosya não pôde determinar o tamanho positivo exigido do arquivo.
- **This address isn't allowed** indica que o destino de rede é privado, de loopback ou não permitido por outro motivo.
- **This file is too large to fetch** indica que a estratégia de transferência excedeu o limite de 1 TB com retomada ou 10 GiB em fluxo.
- **Only 3 downloads can run at once - wait for one to finish** é o limite simultâneo do plano Free. Num plano pago, a mensagem diz 30. **Daily limit of 20 remote downloads reached** é a contagem por espaço de trabalho do plano Free e só deixa de se aplicar quando inícios anteriores saem da janela móvel de um dia. **Daily limit of 1,000 remote downloads per account reached** é a contagem por conta, que vale em todos os planos.
- **Folder not found in this workspace** indica que o destino selecionado está desatualizado, na lixeira ou em outro espaço de trabalho.

O nome salvo vem de `Content-Disposition`, quando disponível, ou da URL final. Ele é normalizado para um só segmento de caminho com até 200 caracteres. Se já houver um arquivo ativo com esse nome, o novo ganha um sufixo, como `report (2).pdf`. O existente não é substituído.

## Resultado esperado

O aviso temporário inicial aparece. A linha mais recente mostra o nome normalizado, status `queued`, zero bytes transferidos e o destino escolhido registrado no espaço de trabalho. Nenhum arquivo aparece em **Arquivos** até o servidor chegar a **Concluído** e registrar o objeto concluído.

## Guias relacionados

- [Baixar uma URL remota](/integrations/remote-download)
- [Entender os limites de armazenamento](/uploading/storage-usage)
