---
{
  "articleId": "hc-contact-support",
  "locale": "pt-br",
  "revision": 2,
  "title": "Contatar o suporte com informações úteis",
  "summary": "Abra um chamado privado com passos para reproduzir o problema, dados de diagnóstico e capturas de tela sem informações sensíveis. Assim, a equipe investiga sem receber segredos da conta.",
  "category": "troubleshooting",
  "articleSlug": "contact-support",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Página atual Get help em inglês verificada localmente em 2026-10-12 com conta e espaço de trabalho de exemplo isolados. A captura de tela confirmou a ação New ticket, a categoria técnica, os campos de assunto e descrição, o controle de anexar imagens e as abas Open e Closed. O código-fonte atual da web e da API confirmou a validação do tamanho de assunto e mensagem, até três imagens PNG, JPEG, WebP ou GIF por mensagem, de até 5 MiB (5.242.880 bytes) cada, e diagnósticos separados em Report a bug. Por decisão de teste, o chamado não foi enviado e nenhum registro de suporte foi criado em produção. O visual e os textos repetidos foram revisados conforme as instruções existentes e o tema da captura deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem foi alterado. O limite exato do anexo é MAX_BYTES = 5 * 1024 * 1024 (5.242.880 bytes), com a mensagem do formulário escrita como “under 5 MB”. Referência cruzada ao chat revisada no código em 2026-11-08: apps/web/src/pages/support.tsx e apps/api/src/lib/support-chat/gate.ts. Nenhuma mensagem foi enviada.",
  "related": [
    "hc-failed-upload",
    "hc-sessions",
    "hc-navigate-web-app",
    "hc-two-factor",
    "hc-live-chat-support"
  ],
  "keywords": [
    "contatar suporte",
    "chamado",
    "relatar erro",
    "informações de diagnóstico",
    "anexar captura de tela",
    "problema técnico",
    "informações seguras para o suporte"
  ],
  "sourceRevision": 4,
  "sourceHash": "d06abc1c60a6657b0874431524801ac87201a75b9f452785170326e7979fb234"
}
---
Use a página **Obter ajuda** do dosya, com a conta conectada, para perguntas privadas sobre conta, cobrança ou questões técnicas. Um chamado útil explica a tarefa, o resultado esperado, o que aconteceu e quando. Inclua contexto suficiente para reproduzir o problema, sem enviar senhas, códigos de verificação, chaves ou links privados.

Confira primeiro [status.dosya.dev](https://status.dosya.dev/) quando várias páginas falharem ao mesmo tempo. Um incidente conhecido pode explicar o comportamento e evitar que você repita uma ação arriscada.

Para contas pagas com chat habilitado, o [chat ao vivo](/troubleshooting/live-chat-support) também está disponível na web, no desktop e no celular. Use um chamado quando o chat não estiver disponível ou quando o caso exigir investigação mais longa.

## Antes de começar

- Entre na conta dosya afetada. O chamado fica vinculado a ela e pode incluir o contexto do espaço de trabalho ativo.
- Tente a ação mais uma vez apenas se for seguro repeti-la. Anote o erro exato, sem repetir um pagamento, convite, exclusão ou transferência grande.
- Anote a data, o horário aproximado e o fuso horário. Se o problema for intermitente, anote quando funcionou pela última vez.
- Oculte dados sensíveis nas capturas de tela antes de anexá-las. Esconda nomes de arquivos privados, e-mails, tokens de compartilhamento, códigos de recuperação, dados de pagamento e conteúdo sem relação com o problema.
- Nunca envie senha, código de verificação de seis dígitos ou de verificação em duas etapas, código de recuperação, cookie de sessão, chave de API, segredo WebDAV/S3, URL privada de compartilhamento ou número completo de cartão.

## Passos: abrir um chamado privado

1. No app web, abra o menu do perfil no canto superior direito e escolha **Obter ajuda**.
2. Selecione **Criar chamado**.
3. Escreva um assunto curto com a ação e o resultado, como “O envio é interrompido após a reconexão”. Evite um assunto como “Ajuda”, que não identifica o problema.
4. Escolha a categoria mais adequada. Use **Problema técnico** para algo que não funciona. Escolha conta, cobrança, sugestão de recurso ou outra categoria se ela corresponder melhor ao problema.
5. Na descrição, informe a tarefa, os passos exatos, o resultado esperado, o resultado real, o horário e fuso, a versão do app ou navegador e do sistema operacional e a mensagem de erro exibida.
6. Anexe apenas imagens com dados sensíveis ocultados que ajudem a localizar o controle ou erro.
7. Confira se a mensagem não contém segredos e selecione **Criar chamado** uma vez.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Janela “New support ticket” do dosya com assunto breve e detalhes de um problema técnico que permitem reproduzi-lo." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Um relato útil informa a tarefa, o comportamento esperado e real, o horário, o ambiente e o erro. A conta e os detalhes de exemplo são dados locais fictícios, e o chamado não foi enviado. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Use este modelo de descrição

Copie os títulos que se aplicam e substitua os exemplos:

```text
Task: Upload a 2 GB sample file to Onboarding samples.
Steps: Open Uploads, choose the file, disconnect Wi-Fi, then reconnect.
Expected: The upload resumes.
Actual: The item remains paused.
Time: 12 Oct 2026, 14:20 AEST.
Environment: Chrome 140 on macOS 15.
Error: Upload paused.
Frequency: Reproduced twice with this sample file.
Already tried: Reloaded once and confirmed enough workspace storage.
```

Sempre que possível, use um nome de arquivo de exemplo sem dados sensíveis. Se apenas um arquivo confidencial causar o problema, descreva primeiro seu tipo e tamanho aproximado. O suporte pode orientar você sobre a necessidade de uma transferência privada. Não use o controle de anexar capturas de tela para enviar o arquivo de origem.

## Detalhes úteis por tipo de problema

| Problema | Inclua | Não inclua |
| --- | --- | --- |
| Envio ou download | Tipo e tamanho aproximado do arquivo, destino, mudança de conexão, andamento da transferência e erro exato | Conteúdo confidencial, URLs de download assinadas e cookies de sessão |
| Link de compartilhamento | Se o problema ocorre na criação, abertura ou download, navegador, validade configurada e horário | Token do link privado ou senha do link na primeira mensagem |
| Sincronização no computador | Versão do app, sistema operacional, modo de sincronização, caminho relativo afetado e última sincronização bem-sucedida | Caminhos completos da pasta pessoal que revelem nomes, senhas ou arquivos de chaves |
| API, WebDAV ou S3 | Protocolo, método da requisição ou cliente, status HTTP, data e hora, identificador da requisição com dados sensíveis ocultados | Cabeçalhos de autorização, chaves de API, segredos de chaves de acesso ou corpos completos de requisições com dados privados |
| Acesso à conta | E-mail da conta, método de login, horário aproximado e erro exibido | Senhas, códigos de verificação, códigos de recuperação ou tokens do provedor de identidade |
| Cobrança | Plano, data da fatura ou só os quatro últimos dígitos, quando necessário, e erro exibido | Número completo do cartão, código de segurança ou credenciais bancárias |

## Limites de chamados e anexos

O assunto aceita até 200 caracteres e a descrição, até 10.000. Cada mensagem pode incluir até três imagens. Os tipos aceitos são PNG, JPEG, WebP e GIF, e cada imagem pode ter até 5 MiB (5.242.880 bytes).

Recorte ou comprima uma imagem grande demais, mantendo o rótulo do controle e o erro legíveis. O controle de anexar imagens não aceita gravações de tela nem documentos. Descreva a sequência em texto e, se necessário, aguarde o suporte pedir outro método de transferência.

Para um defeito do produto, **Relatar um erro** na página Obter ajuda abre um fluxo separado que pode coletar diagnósticos estruturados. Confira esses detalhes antes de enviar. Use **Criar chamado** quando precisar de uma conversa com o suporte ou de ajuda específica para a conta.

## Resultado esperado

O novo chamado aparece em **Aberto** com a categoria escolhida e sua primeira mensagem. Volte a Obter ajuda para ler respostas e adicionar as informações pedidas no mesmo chamado. Depois de resolver o problema, a conversa pode ir para **Encerrado**.

## Limites de segurança e privacidade

A equipe de suporte não precisa de segredos de autenticação para investigar. Uma resposta legítima não deve pedir sua senha, código de duas etapas, código de recuperação nem segredo completo de API. Se um registro de diagnóstico contiver cabeçalhos de autorização, cookies, URLs privadas, nomes de usuários locais ou caminhos de arquivos, remova esses valores antes de colar o registro.

Uma captura de tela anexada faz parte da conversa com o suporte, mas ainda pode expor informações à equipe que atende o chamado. Inclua a menor área relevante e use dados fictícios ou oculte os dados sensíveis ao reproduzir um problema visual.

## Solução de problemas

**Obter ajuda não abre.** Confirme se está conectado e recarregue o app web uma vez. Confira a página pública de status. Se o próprio acesso à conta não funcionar, use o caminho de suporte oferecido na tela de login ou verificação.

**Criar chamado continua desativado.** Preencha o assunto e a descrição, sem deixar nenhum vazio. Limite o assunto a 200 caracteres e a descrição a 10.000.

**Uma imagem foi recusada.** Anexe apenas PNG, JPEG, WebP ou GIF. Cada imagem deve ter no máximo 5 MiB (5.242.880 bytes), e a mensagem, no máximo três imagens.

**O problema envolve um link privado de compartilhamento ou uma chave de API.** Não cole o segredo. Descreva a ação, o horário e o identificador com dados sensíveis ocultados. Revogue imediatamente um valor já exposto e avise o suporte de que ele foi substituído.

**Já existe um chamado para o problema.** Responda nele para manter todo o histórico no mesmo lugar. Inclua novos horários ou resultados ao reproduzir o problema, em vez de abrir chamados duplicados.

**Um erro do navegador ou app não mostra detalhes.** Anote a página ou o recurso, o horário, a versão e a última ação bem-sucedida. Use Relatar um erro se os diagnósticos incluírem informações sobre a falha, ou pergunte ao suporte que registro adicional é seguro enviar.

## Perguntas frequentes

### Devo enviar minha senha por e-mail para o suporte reproduzir o problema?

Não. O suporte não precisa da sua senha nem de códigos temporários de autenticação.

### Posso anexar o arquivo que não consigo enviar?

O formulário aceita imagens, não arquivos de origem de qualquer tipo. Descreva o tipo e o tamanho e anexe uma captura de tela com dados sensíveis ocultados. Se o original for necessário, aguarde o suporte indicar um método privado de transferência aprovado.

### Devo abrir outro chamado para uma atualização?

Não. Adicione a atualização ao chamado existente em Aberto para manter a investigação e os horários no mesmo lugar.

### Quais informações de horário são úteis?

Informe a data, o horário local e o fuso. Isso permite ao suporte relacionar sua ação aos registros do serviço e de auditoria.

## Guias relacionados

- [Retomar um envio com falha ou interrompido](/troubleshooting/failed-upload)
- [Conferir sessões ativas](/account/sessions)
- [Navegar pelo app web](/account/navigate-web-app)
- [Ativar a verificação em duas etapas](/account/two-factor)
