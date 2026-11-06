---
{
  "articleId": "hc-slow-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de lentidão em envios e downloads",
  "summary": "Compare uma transferência pequena, confira status e fila, reduza tarefas concorrentes e diferencie atraso de rede de falhas de política ou armazenamento.",
  "category": "troubleshooting",
  "articleSlug": "slow-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisados em 2026-10-12 estados de transferência no app web em inglês, controles de envio, status público, documentação de regiões e código web/API atuais. Capturas isoladas existentes mostram rótulos e progresso reais da fila. Código-fonte e documentação pública confirmaram local fixo de armazenamento do espaço de trabalho, roteamento pela borda mais próxima, envio em várias partes, simultaneidade e downloads por URL feitos no servidor. Não houve teste de largura de banda em produção nem velocidade garantida. Limitação de rede, caminhos VPN e incidentes variam por usuário e horário.",
  "related": [
    "hc-upload-states",
    "hc-large-upload",
    "hc-download-files",
    "hc-failed-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "envio lento",
    "download lento",
    "velocidade de transferência",
    "problema de rede",
    "incidente no serviço",
    "região do espaço de trabalho",
    "envio na fila",
    "largura de banda"
  ],
  "sourceRevision": 1,
  "sourceHash": "eaf7d3a697be39434bfe1c7cf772456c385324adda0e7e0b602508b1c510d7b5"
}
---
Identifique o estado e compare uma transferência pequena no mesmo dispositivo e conexão. Um envio **Na fila** aguarda. **Erro** é recusa ou falha. Um envio ativo com a contagem de bytes aumentando devagar tem problema de velocidade.

Confira o [status do serviço dosya](https://status.dosya.dev/) se várias ações ou dispositivos falharem juntos. Se estiver normal e só uma conexão for afetada, teste rede local, navegador e tráfego concorrente antes de mudar o fluxo de trabalho.

## Antes de começar

- Mantenha a origem do envio e qualquer download local incompleto.
- Registre nome, tamanho aproximado, início e fuso, espaço de trabalho, cliente e estado ou erro visível.
- Evite iniciar repetidamente a mesma transferência grande. Tentativas duplicadas disputam largura de banda e dificultam a análise.
- Confira [uso do armazenamento](/uploading/storage-usage), permissão da função e política de arquivo se houver recusa. Erro de cota ou permissão não é baixa taxa de transferência.
- Compare com um arquivo pequeno inofensivo. Não envie dados confidenciais só para testar velocidade.

## Etapas para identificar a lentidão

1. Para envios, abra **Envios**. Para downloads, abra o indicador de downloads do navegador.
2. Leia o estado individual. **Na fila** aguarda uma vaga. **Enviando** mostra progresso. **Erro** informa uma causa. **Interrompido** precisa de recuperação. **Cancelado** foi parado.
3. Observe bytes transferidos por um intervalo curto. Mudanças indicam transferência ativa, possivelmente lenta. A porcentagem pode parar enquanto uma parte termina ou o serviço finaliza o arquivo.
4. Compare um arquivo pequeno no mesmo espaço de trabalho e direção. Se funcionar, a conexão pode ser utilizável e o original mostrar o impacto da duração, do tamanho ou da quantidade de arquivos.
5. Compare envio e download separadamente. Conexões domésticas costumam ter menor capacidade de envio. Um download rápido não comprova que um envio grande deva ser tão rápido.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Página de envios Upload files do dosya com progresso ativo em bytes e exemplos dos estados Queued, Done, Error, Interrupted e Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Leia o estado antes de tratar a linha como lenta. <strong>Queued</strong> aguarda uma vaga. O arquivo compactado ativo informa porcentagem e bytes transferidos. São exemplos locais controlados. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas para diferenciar rede, cliente e serviço

1. Abra [status.dosya.dev](https://status.dosya.dev/) em outra aba. Um incidente correspondente entre usuários ou componentes aponta para o serviço. Uma página de status sem incidentes não comprova que toda rota local esteja normal.
2. Pause sincronização da nuvem, streaming, backups e transferências grandes não relacionados. Em envios web, reduza **Opções de envio → Envios simultâneos** para menos arquivos dividirem a conexão.
3. Mantenha o dispositivo ativo e a aba aberta. Use rede cabeada estável quando viável. Trocas de Wi-Fi, suspensão, reconexão de VPN e alternância entre rede móvel/Wi-Fi podem interromper requisições longas.
4. Teste sem VPN ou proxy só se a organização permitir. O caminho corporativo pode causar o problema, mas contornar um controle obrigatório não é teste adequado.
5. Tente outro navegador atual ou o fluxo de trabalho do app para computador/CLI com a mesma amostra inofensiva. Se o resultado acompanhar um cliente, aponta para ele. Se acompanhar a conexão, aponta para a rede.
6. Se a origem já tiver URL pública de download direto, considere a integração **Download remoto** do dosya. Ele busca de servidor a servidor e pode continuar sem passar o arquivo pelo seu dispositivo.

## Etapas para muitos arquivos pequenos

1. Confira se a tarefa lenta tem milhares de arquivos pequenos. Cada item exige listagem, verificação de política e transferência, mesmo com poucos bytes no total.
2. Se seu fluxo de trabalho permitir, compacte a pasta localmente e envie um arquivo compactado. Mantenha a pasta original até conferir o arquivo compactado e o destino.
3. Para sincronização recorrente ou automação, use o fluxo de trabalho adequado com app para computador, CLI, rclone, WebDAV ou S3. Ajuste simultaneidade com cuidado e respeite cotas da credencial.
4. Confira o conteúdo final. Maior velocidade não ajuda se compactar mudou metadados necessários ou inviabilizou a colaboração.

## Resultado esperado

Você consegue classificar: espera por vaga, transferência ativa limitada por largura de banda, interrupção, recusa por política/cota, problema de cliente/rede ou possível incidente no serviço. O teste pequeno controlado e as evidências de status dão ao suporte algo concreto para investigar.

Nenhum teste isolado garante velocidade. A taxa de transferência muda com dispositivo de origem, capacidade local de envio/download, rota, tráfego concorrente, número de arquivos, protocolo e resposta do destino.

## Limites e comportamento das regiões

- O local de armazenamento do espaço de trabalho é escolhido na criação e fica fixo. Selecionar ou criar outro espaço não move arquivos existentes.
- Envios e downloads passam pela borda Cloudflare mais próxima antes de chegar ao armazenamento do espaço de trabalho. O armazenamento dos dados e a rota de rede são coisas distintas.
- Criar um espaço de trabalho em outra região não move nem acelera uma transferência existente. Cria outro destino para novos arquivos.
- Enviar em várias partes reduz o custo de recuperação após uma queda de conexão. Não faz uma conexão de envio lenta exceder a largura de banda disponível.
- Credenciais gratuitas de API, WebDAV e S3 e links públicos de compartilhamento têm cotas documentadas de uso justo. Respostas que indicam limite de requisições ou de cota exigem renovação ou alguma ação em relação à política, e não um ajuste de velocidade. No uso comum do app web com login, investigue a própria mensagem.
- O dosya não promete prazo de conclusão para um arquivo ou conexão específicos.

## Solução de problemas

**Um envio continua Na fila.** Confira linhas ativas e **Envios simultâneos**. O espaço de trabalho pode impor limite menor de envios simultâneos. Um item aguardando ainda não consome largura de banda de envio.

**A transferência está ativa, mas quase não avança.** Pare tráfego concorrente, mantenha o dispositivo ativo, teste rede cabeada estável e compare uma amostra pequena. Registre bytes transferidos em intervalo medido, sem só descrever como “lento”.

**Todas as páginas e transferências falham.** Confira status do serviço e outra rede, se disponível. Registre componentes afetados e horário. Não repita ações destrutivas ou pagas durante um incidente.

**Só envios ficam lentos.** Meça a capacidade de envio da conexão e confira outros envios. Conexões domésticas costumam ter bem menos largura de banda para envio do que para download.

**Só um arquivo grande é afetado.** Confira armazenamento restante, tamanho máximo no espaço de trabalho, política de tipo e mensagem da linha. Veja [envios de arquivos grandes](/uploading/large-files) e [recuperação de envio com falha](/troubleshooting/failed-upload).

**Outra região parece mais rápida no teste.** Trate como outro espaço de trabalho e outro teste, sem presumir migração ou garantia. O espaço de trabalho e os arquivos originais ficam no local fixo. A variação normal da rota pode afetar uma medição.

## Perguntas frequentes

### Mudar a região do espaço de trabalho acelera um envio existente?

Não. O local do espaço de trabalho é fixo, e uma transferência existente não muda. Um novo espaço de trabalho é outro destino. O dosya já roteia pela borda mais próxima, independentemente do local de armazenamento dos dados.

### Como diferenciar problema de rede de incidente no serviço?

Compare status do serviço, outra conexão/dispositivo e uma transferência pequena. Incidente correspondente com vários usuários aponta para o serviço. Problema que acompanha uma rede ou cliente aponta para causa local. Preserve horário e estado exato para o suporte.

### Devo aumentar os envios simultâneos?

Só se a conexão tiver capacidade livre e o espaço de trabalho permitir. Menor simultaneidade costuma ser mais estável para um arquivo grande. Aumentar pode ajudar muitos arquivos pequenos, mas também deixar cada um mais lento.

## Guias relacionados

- [Entenda o progresso de envio e estados de transferência](/uploading/progress-and-states)
- [Envie arquivos grandes com armazenamento disponível](/uploading/large-files)
- [Baixe um ou vários arquivos](/uploading/download-files)
- [Resolva problemas de envio com falha](/troubleshooting/failed-upload)
- [Entenda uso do armazenamento e recusas por cota](/uploading/storage-usage)
