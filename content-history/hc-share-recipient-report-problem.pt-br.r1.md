---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "pt-br",
  "revision": 1,
  "title": "Relate um problema de acesso ao link de compartilhamento",
  "summary": "Registre o estado exato da página e o contexto seguro, contate o remetente ou o dosya e use o formulário de denúncia preenchido sem expor senhas nem códigos.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. Correção pontual conferida em 2026-10-23 com src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Alinhados envio atual do ZIP de conjunto de arquivos e recuperação de erro de rede. Ausência de resposta não comprova que a requisição nunca foi processada. Mudar a senha não redefine o limite independente por token e IP. Data de revisão do artigo completo e capturas mantêm o escopo original. Nenhuma ação de destinatário em produção foi realizada.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "destinatário relatar problema no compartilhamento",
    "acesso de destinatário a link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Relate o título visível, o horário, o navegador e a URL de compartilhamento sem incluir segredos. A página pública oferece **Contact** e um formulário **Report abuse** já preenchido com o link atual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: registrar um relato seguro, repetir uma vez após falha temporária, escolher Contact e usar Report abuse para conteúdo nocivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Preserve o contexto exato sem segredos e envie pelo caminho correto, sem expor senha, código do email nem a URL pública que dá acesso a quem a possui. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Copie o título e a descrição exatos do erro e registre o horário atual com fuso, o dispositivo, a versão do navegador e se a falha ocorreu antes ou depois da verificação de email ou senha.
2. Guarde a URL completa em privado para o remetente ou suporte do dosya. Não publique. Quem tiver uma URL pública acessível a quem a possui pode conseguir abrir o conteúdo.
3. Após conferir a conexão, tente de novo uma única vez se aparecer **Could not reach the server. Try again.**, **Could not load that folder.** ou **Something went wrong**. Ausência de resposta não prova que o servidor não processou a requisição. Evite repetir envios de senha ou código. Preserve estados definitivos como **Link expired**, **Link revoked**, **File deleted** e **Region restricted**, sem repetir tentativas.
4. Contate primeiro o remetente para tratar de link vencido ou revogado, email convidado incorreto, senha, política de só visualização, limite de downloads esgotado ou origem excluída. Só o proprietário pode mudar essas condições.
5. Escolha **Contact** no rodapé da página para um problema no serviço do dosya. Inclua o contexto seguro da etapa 1, sem a senha nem o código de seis dígitos do email.
6. Escolha **Report abuse** para conteúdo nocivo ou não autorizado. O formulário abre com a URL atual preenchida. Confira, acrescente a descrição pedida e envie por aquela página.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Etapa de acesso do destinatário onde é possível registrar o erro exato de senha ou verificação antes de contatar o remetente." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Capture título e mensagem exibidos na etapa de acesso, sem a senha nem o código de seis dígitos digitados. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O remetente ou o dosya recebe o estado exato necessário para investigar, sem segredos. Senhas e códigos de uso único ficam fora do relato.

O controle **Copy link** da página pública pode copiar a URL para um relato privado, mas encaminhá-la pode ampliar o acesso a um link público.
**Uma captura pode expor nomes de arquivos, identidade visual do remetente ou email do destinatário. Oculte esses dados quando desnecessários.**

## Guias relacionados

- [Abra um link indisponível](/sharing/unavailable-link)
- [Use a verificação de destinatário](/sharing/share-recipient-verification)
