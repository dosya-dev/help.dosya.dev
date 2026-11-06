---
{
  "articleId": "hc-report-security-issue",
  "locale": "pt-br",
  "revision": 1,
  "title": "Relate uma vulnerabilidade de segurança com cuidado",
  "summary": "Envie uma vulnerabilidade reproduzível pelo formulário do programa de recompensas por falhas do dosya. Preserve dados de outras pessoas e diferencie pesquisa de segurança, abuso e pedidos de suporte.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro, nos campos atuais e no tratamento do formulário. Nenhuma investigação de vulnerabilidade ou envio externo foi realizado.",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "relatar vulnerabilidade de segurança",
    "programa de recompensas por falhas do dosya",
    "divulgação responsável",
    "problema de segurança",
    "relato de vulnerabilidade",
    "arquivo security.txt"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
Para uma vulnerabilidade do produto, use o **formulário do programa de recompensas por falhas** em [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/). Esse é o canal de envio e reúne os campos de triagem. **security@dosya.dev** recebe perguntas sobre o programa, não relatos de vulnerabilidade.

Teste só com **sua própria conta**, seus espaços de trabalho, arquivos e dados. Pare assim que tiver a evidência mínima para demonstrar o problema. Não acesse, altere, baixe ou exclua conteúdo de outra pessoa. Não faça varreduras destrutivas ou em grande volume.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Fluxo de relato seguro: reprodução limitada, envio pelo formulário e meta de triagem em quatorze dias." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reúna a menor prova segura, selecione o recurso afetado e a gravidade e envie um relato reproduzível pelo formulário dedicado. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas para enviar um relato útil

1. Reproduza o comportamento com um item de teste dedicado na sua conta. Pare assim que o impacto de segurança estiver claro.
2. Registre a URL ou o componente afetado, função da conta, plataforma, versão do app, horário, pré-requisitos e sequência exata para reproduzir.
3. Remova segredos, cookies de sessão, chaves de API, dados pessoais e conteúdo de arquivos não relacionados da saída do console, dos registros de requisições e das capturas de tela.
4. Abra [o formulário do programa de recompensas por falhas](https://dosya.dev/bug-bounty/), preencha **Your name** e **Email** e escolha **Severity** e **Affected asset**.
5. Cole as etapas de reprodução, o impacto e a prova segura. **Não anexe arquivos**. Se precisar de evidência visual, forneça um link para vídeo ou relato em ambiente controlado.
6. Envie uma vez, guarde sua cópia e aguarde o prazo publicado de **14 dias** para confirmação de recebimento e decisão de triagem, salvo se o problema for crítico e puder ser explorado ativamente.

## O que incluir

Um bom relato identifica a parte vulnerável e o que um invasor pode conseguir. Inclua o comportamento seguro esperado e o resultado real. Se houver uma requisição, forneça a requisição e a resposta sem dados sensíveis, o método e o status HTTP e os identificadores que pertencem à conta de teste.

Escolha o recurso afetado mais próximo no formulário: **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal** ou **SDK / public repositories**. Selecione Critical, High, Medium ou Low pelo impacto demonstrado, sem depender de uma sequência hipotética.

A meta é confirmar o recebimento e definir o resultado da triagem em 14 dias: aceito com gravidade, duplicado ou fora do escopo com motivo. Relatos aceitos seguem para discussão de recompensa e correção. O prazo padrão da política de divulgação é **90 dias**. Combine a data de publicação com a equipe de segurança.

## Use outro canal quando for o caso

- Denuncie conteúdo compartilhado ilegal ou prejudicial em [dosya.dev/report-abuse](https://dosya.dev/report-abuse/), em vez de `/bug-bounty`.
- Encaminhe problemas de login, cobrança, envio ou recuperação de arquivos ao suporte se não houver vulnerabilidade de segurança.
- Se notar atividade suspeita na sua conta, proteja-a e preserve evidências da sessão enquanto o suporte investiga.
- Tire dúvidas de escopo ou do programa pelo e-mail security@dosya.dev antes de testar um alvo incerto.

## Resultado esperado

A equipe de segurança recebe um relato reproduzível e sem dados sensíveis pelo formulário correto. As evidências limitadas bastam para avaliar o impacto, sem expor outra pessoa ou prejudicar a estabilidade do serviço.

## Limites da pesquisa

Evite engenharia social, negação de serviço, tentativas em massa com credenciais vazadas, tráfego automatizado que afete a disponibilidade e retenção de dados além do teste. Exclua dados de teste após validar. Se dados de outra pessoa aparecerem sem querer, pare, não os copie e explique esse limite no relato.

## Guias relacionados

- [Prepare um pedido de suporte preservando a privacidade](/troubleshooting/contact-support-safely)
- [Compartilhe diagnósticos com o suporte com segurança](/troubleshooting/support-privacy)
- [Reaja a atividade suspeita na conta](/account/suspicious-activity)
- [Entenda a criptografia em repouso e em trânsito](/account/encryption-at-rest)

