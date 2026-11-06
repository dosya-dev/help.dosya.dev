---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reúna a versão do app e informações do sistema no computador",
  "summary": "Reúna a versão do dosya, o canal, o sistema, o espaço de trabalho, o resumo da sincronização, a referência do erro e o horário do evento, sem anexar dados privados desnecessários.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts e apps/desktop/src/renderer/lib/bug-report.ts. Nenhum relato foi transmitido ao serviço de suporte em produção.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "computador reunir informações do sistema",
    "detalhes de diagnóstico e recuperação no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Um registro útil de incidente no computador identifica a versão e a máquina sem copiar o conteúdo dos arquivos. **Sobre o dosya** oferece um resumo reutilizável do cliente. O diagnóstico do relato de problema acrescenta o nome do sistema operacional, a versão do kernel, o ID do espaço de trabalho, a página e o erro registrado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram registrar detalhes de About dosya, usar Copy Details, conferir Diagnostics do incidente e remover contexto desnecessário antes de compartilhar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Combine o bloco estável de About com o diagnóstico do incidente. Remova dados da conta ou segredos que a substituição automática de caminhos não garante remover. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Mantenha a conta afetada conectada e o espaço de trabalho correspondente selecionado.
- Reproduza o problema uma vez, se isso não puder substituir dados, e anote imediatamente o horário local.

## Etapas

1. Abra **Sobre o dosya** e registre `Version`, **Canal**, **Sistema** e **Motor**. **Sistema** inclui o nome reconhecível do sistema operacional, a versão do kernel e a arquitetura.
2. Escolha **Copiar detalhes** e aguarde o botão mostrar **Copiado**. A confirmação dura 1,5 segundo. O bloco copiado também inclui contexto da conta e da sincronização quando disponível.
3. Abra **Ajuda → Relatar um problema…** ou pressione `Cmd/Ctrl+Shift+B`. Ainda não envie. Confira primeiro o cartão **Diagnóstico**.
4. Registre as linhas **App**, **Sistema**, **Espaço de trabalho**, **Página**, **Referência do erro**, **Erro** e **Sincronização** que aparecerem. O valor **Sistema** do diagnóstico inclui o nome reconhecível do sistema operacional e a versão do kernel.
5. Acrescente o horário da ocorrência e a ação exata anterior à falha. O diagnóstico salva `captured_at` em segundos Unix, mas o cartão não substitui a cronologia do incidente informada pelo usuário.
6. Copie só o contexto necessário para a conversa com o suporte. Caminhos comuns de pastas pessoais são substituídos por `<path>`, e cada texto do diagnóstico fica limitado a 300 caracteres. A remoção de segredos em geral não é garantida.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Atividade de sincronização no computador para anotar horário do evento e contexto atual da sincronização em torno de um problema relatado." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Use o estado visível da sincronização e o horário local da ocorrência como referência para os detalhes copiados de About e do diagnóstico. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O registro separa os dados da versão dos dados do incidente: **Sobre o dosya** identifica o cliente instalado e o canal. **Diagnóstico** fornece detalhes do sistema, o ID do espaço de trabalho ativo, a rota, o resumo da sincronização e o erro registrado.

Se faltar uma linha, não a invente. **Espaço de trabalho** exige um espaço de trabalho ativo. Os campos de erro só aparecem se a caixa de diálogo tiver sido aberta com o contexto de erro correspondente.

## Guias relacionados

- [Resolva problemas de sincronização no computador](/desktop/sync-issues)
- [Crie um relato de problema no computador](/desktop/desktop-problem-report)
