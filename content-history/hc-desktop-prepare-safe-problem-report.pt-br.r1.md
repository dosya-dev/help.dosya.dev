---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "pt-br",
  "revision": 1,
  "title": "Prepare um relato de problema seguro no computador",
  "summary": "Prepare um chamado útil sobre um erro do dosya no computador, controlando captura de tela, diagnóstico, nomes de arquivos no registro recente, tamanho do texto e exposição de dados sensíveis.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts e apps/desktop/src/main/bug-report.test.ts. O endpoint de suporte em produção não recebeu nenhum chamado.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "computador preparar relato de problema seguro",
    "detalhes de diagnóstico e recuperação no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
O formulário de problemas no computador envia um chamado autenticado. Captura de tela e diagnóstico começam ativados. O registro recente só é incluído se você ativar a opção, pois pode revelar nomes de arquivos de pastas sincronizadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Quatro painéis mostram abrir Report a bug, descrever uma sequência reproduzível, conferir Diagnostics ativo e decidir se inclui o registro recente que contém nomes de arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Descreva a falha reproduzível e confira cada fonte de evidências antes de enviar o chamado vinculado à conta. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Antes de começar**

- Entre primeiro. Caso contrário, a caixa de diálogo orienta você a entrar e reabrir **Ajuda → Relatar um problema…**.
- Organize a janela para que seu conteúdo visível possa ser compartilhado com segurança. A captura de tela é feita ao enviar e não tem prévia.

## Etapas

1. Abra **Ajuda → Relatar um problema…** ou pressione `Cmd/Ctrl+Shift+B`. A caixa de diálogo se chama **Relatar erro** e cria um chamado vinculado à conta.
2. Em **O que aconteceu? O que você esperava que acontecesse?**, informe a menor sequência reproduzível, o comportamento esperado, o comportamento real e o horário aproximado. Texto vazio mantém **Send** desativado.
3. Confira **Anexar uma captura desta janela**, ativo por padrão. Oculte nomes ou conteúdo sem relação antes de enviar. A imagem só é capturada após pressionar **Send**.
4. Confira as linhas de **Diagnóstico**, que está ativo: **App**, **Sistema**, **Espaço de trabalho**, **Página**, **Referência do erro**, **Erro** e **Sincronização** aparecem quando há valores. Desmarque **Incluir** se esse contexto for desnecessário.
5. Mantenha **Incluir registro recente (últimas 200 linhas)** desativado, salvo se o suporte precisar dele. São lidos no máximo 64 KiB do fim do registro. As linhas podem conter nomes de arquivos sincronizados.
6. Selecione **Send**. O texto do usuário e o registro opcional, juntos, têm limite de 9.500 caracteres. Uma captura de tela acima de 4.500.000 bytes ou que falhe é ignorada, mas o chamado ainda é enviado.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Atividade de sincronização no computador para reunir só horários e evidências de erro necessários a um relato de problema seguro." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Reúna uma reprodução mínima e os horários relevantes antes de abrir o formulário. Evite detalhes de arquivos sem relação com o problema. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Após um envio bem-sucedido, a caixa mostra **Enviado**, informa que as respostas vão ao e-mail da conta e inclui os oito primeiros caracteres do ID do chamado, quando disponível. **Captura não anexada** explica se a captura falhou ou a imagem era grande demais.

Ao ver **Não foi possível enviar**, mantenha a caixa aberta, confira a descrição recebida e tente mais tarde. Caminhos comuns de pastas pessoais são ocultados no diagnóstico. Esse filtro não garante a remoção de todos os segredos de textos, capturas de tela ou registros.

## Guias relacionados

- [Resolva problemas de sincronização no computador](/desktop/sync-issues)
- [Crie um relato de problema no computador](/desktop/desktop-problem-report)
