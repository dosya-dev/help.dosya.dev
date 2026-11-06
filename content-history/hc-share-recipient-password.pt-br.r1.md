---
{
  "articleId": "hc-share-recipient-password",
  "locale": "pt-br",
  "revision": 1,
  "title": "Digite a senha do link de compartilhamento com segurança",
  "summary": "Digite a senha fornecida pelo remetente, resolva erros de rede e bloqueio e entenda o acesso de 30 minutos no navegador e a privacidade do bloqueio completo.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/apply-update.ts. Correção pontual conferida em 2026-10-23 com src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Alinhados envio atual do ZIP de conjunto de arquivos e recuperação de erro de rede. Ausência de resposta não comprova que a requisição nunca foi processada. Mudar a senha não redefine o limite independente por token e IP. Data de revisão do artigo completo e capturas mantêm o escopo original. Nenhuma ação de destinatário em produção foi realizada.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "destinatário senha de compartilhamento",
    "acesso de destinatário a link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
O acesso por senha independe de uma conta do dosya. A página remove espaços nas extremidades, limita tentativas e concede 30 minutos de acesso ao navegador atual após o desbloqueio correto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: confirmar a exigência de senha, obter o segredo separado, evitar bloqueio por cinco tentativas e conferir a sessão desbloqueada de 30 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Digite a senha enviada separadamente sem tentar adivinhar repetidamente. Confira o conteúdo desejado durante o acesso assinado concedido ao navegador. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Em **This file is password protected** ou **This file is fully locked**, confirme que a marca corresponde ao remetente. O modo de bloqueio completo esconde os detalhes do arquivo de propósito até o desbloqueio.
2. Obtenha a senha pelo canal separado combinado com o remetente. Cole em **Password**. A página remove espaços no início e no fim.
3. Escolha **Unlock** uma vez. Uma senha errada gera **Incorrect password** ou a alternativa **That password is not correct.**. **Could not reach the server. Try again.** significa que não foi possível concluir ou ler a resposta. Não prova que o servidor não processou a tentativa. Confira a conexão antes de tentar mais uma vez.
4. Não adivinhe. O dosya permite cinco tentativas por token de link e IP em 15 minutos. Cinco erros seguidos bloqueiam o próprio link por 15 minutos.
5. Em **Too many attempts, try again later.**, espere o bloqueio passar ou peça ao remetente para mudar a senha no celular. A mudança limpa o bloqueio de tentativas salvo no link, sem redefinir o limite separado por token e IP.
6. Após o sucesso, confirme o conteúdo esperado. O dosya guarda um cookie assinado de 30 minutos. Atualizar a página pula essa etapa até o cookie vencer. Uma nova janela privada exige desbloquear de novo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Etapa de senha do destinatário antes de revelar o compartilhamento protegido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Digite aqui a senha enviada separadamente. Um link com bloqueio completo não mostra metadados dos arquivos antes dessa etapa de propósito. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A senha correta revela o compartilhamento desejado e dá acesso temporário só àquele navegador. Falhas repetidas levam a um bloqueio de 15 minutos, identificado pela mensagem.

**Links restritos e protegidos por senha exigem verificar o email antes desta etapa de senha.**
**Nunca inclua a senha em relatos de problema nem envie na mesma mensagem que a URL de compartilhamento.**

## Guias relacionados

- [Abra um link indisponível](/sharing/unavailable-link)
- [Use a verificação de destinatário](/sharing/share-recipient-verification)
