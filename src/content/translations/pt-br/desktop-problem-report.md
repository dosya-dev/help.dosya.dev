---
{
  "articleId": "hc-desktop-problem-report",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um relato de problema do app para computador",
  "summary": "Envie um relato de erro com sessão iniciada no app para computador, incluindo diagnóstico, captura de tela e trecho final do registro opcionais. Controle os dados privados a incluir.",
  "category": "desktop",
  "articleSlug": "desktop-problem-report",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts e apps/api/src/pages/api/support/tickets/index.ts. O envio em produção não foi testado. Nenhum chamado foi criado.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "computador relato de problema",
    "ciclo de uso do app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 8,
  "sourceHash": "f643c1bf3f343af9fa49324296802ad925a1b81a500f72c2c25e8706bfd42b4c"
}
---
O formulário do app para computador cria um chamado privado na conta conectada. Você controla três conjuntos de dados: sua descrição, uma captura de tela opcional da janela atual e o diagnóstico ou o registro recente do aplicativo, também opcionais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" alt="Caixa Report a bug no computador com controles de descrição, captura de tela, registro recente, diagnóstico e Send report." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira cada anexo selecionado e cada linha do diagnóstico antes de criar o chamado. <a class="workflow-map-full" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Reproduza o problema uma vez e registre o comportamento esperado, o comportamento real e a menor sequência que o provoca.
- Entre primeiro. Sem sessão iniciada, a caixa de diálogo diz **Entre na sua conta e abra Ajuda > Relatar um problema novamente. O relatório será enviado como chamado de suporte na sua conta.**
- Remova senhas, chaves de recuperação, tokens de API e conteúdo pessoal de arquivos da janela visível e da descrição escrita.
- Com uma sessão iniciada, você pode criar um relato em qualquer plano. A API permite 5 novos chamados por conta por hora e no máximo 10 chamados não encerrados.

## Etapas

1. Abra **Ajuda → Relatar um problema…**. O título da caixa é **Relatar erro**. Ela explica que cria um chamado que pode ser acompanhado na web.
2. Em **O que aconteceu? O que você esperava que acontecesse?**, informe os passos exatos e o horário da falha. O app para computador limita o texto enviado a 9.500 caracteres, deixando margem abaixo do limite de 10.000 do servidor.
3. Confira **Anexar uma captura desta janela**. Está ativo por padrão e só captura a janela ao pressionar **Enviar relatório**. Desmarque se houver conteúdo privado visível.
4. Mantenha **Incluir registro recente (últimas 200 linhas)** desativado, salvo se o suporte precisar dele. São lidos no máximo 64 KiB do fim do registro do app, preservando as 200 linhas mais recentes. Elas podem conter nomes de arquivos de pastas sincronizadas.
5. Confira **Diagnóstico** e desmarque **Incluir**, se necessário. O cartão pode incluir a versão do app, a distribuição, a arquitetura da CPU, a versão do sistema operacional, a localidade, o ID do espaço de trabalho, o caminho da página, a referência e a mensagem do erro e o resumo da sincronização só com contagens.
6. Selecione **Enviar relatório**. Mantenha a caixa aberta enquanto os dados opcionais são lidos e o chamado é enviado.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espaço de trabalho do dosya no computador para conferir conta e espaço de trabalho ativos antes de abrir Report a bug." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Confirme primeiro o espaço de trabalho ativo para vincular o relato ao contexto correto. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Privacidade e limites de tamanho

O diagnóstico substitui URLs de arquivos e caminhos comuns de usuários do macOS, Linux e Windows por **<path>**, remove parâmetros de consulta da página e limita cada texto a 300 caracteres. O painel informa **Nenhum conteúdo dos seus arquivos será incluído.** Essa promessa vale para o diagnóstico estruturado. Uma captura de tela pode mostrar conteúdo visível de arquivos, e o registro opcional pode revelar seus nomes.

A captura de tela é enviada como um JPEG chamado **window.jpg**. Se falhar ou passar de 4.500.000 bytes, o relato ainda é enviado e o dosya mostra **Captura não anexada** com o motivo. O endpoint de suporte aceita até três imagens de no máximo 5 MiB (5 × 1024 × 1024 bytes) cada. Este formulário fornece apenas a captura única da janela.

## Envio e recuperação

Quando o envio é bem-sucedido, a caixa fecha e aparece **Enviado**. A mensagem inclui os oito primeiros caracteres do ID do chamado, quando disponível, e diz que o suporte responde pelo e-mail da conta. O relato fica salvo como chamado aberto. Use a área de suporte na web para acompanhar ou encerrar.

Se falhar, a caixa continua aberta e mostra **Não foi possível enviar** com o motivo recebido. Copie a descrição antes de reiniciar se precisar preservá-la. Depois de enviado, o relato não pode ser retirado por esta caixa. Encerre o chamado ou acrescente uma correção no chamado na web.

## Resultado esperado

É criado um chamado sobre um erro com a descrição e só os dados opcionais selecionados. O ID do espaço de trabalho ativo só é anexado se o usuário conectado ainda for membro dele. Você recebe uma referência de confirmação, e respostas posteriores do suporte vão ao e-mail da conta.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Diagnostique a sincronização no computador](/desktop/sync-issues)
