---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entregue vários arquivos em um compartilhamento",
  "summary": "Crie um link para 1–100 arquivos do mesmo espaço de trabalho, defina o acesso de destinatários e os downloads e confira o conjunto público completo antes de entregar.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, src/components/share/ShareShell.astro. Correção pontual conferida em 2026-10-23 com apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corrigidos os campos atuais de criação do conjunto e o comportamento do ZIP. As instruções gerais de download foram delimitadas para não prometer controles ignorados em conjuntos nem imagens derivadas para todos os formatos. A data de revisão do artigo completo e as capturas mantêm o escopo original. Nenhuma ação de compartilhamento em produção foi realizada.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "entregar conjunto de arquivos por link",
    "ciclo de entrega de link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Um conjunto reúne vários arquivos em uma URL. Os arquivos selecionados precisam estar ativos, visíveis, no seu escopo de acesso e no mesmo espaço de trabalho. O link aceita até 100 arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: selecionar arquivos do mesmo espaço de trabalho, escolher link ou email, conferir falhas parciais e testar cada bloco de Bundle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crie um link para a seleção de arquivos conferida, veja as falhas de entrega antes de tentar de novo e confira o Bundle do destinatário e suas ações de download disponíveis. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Em **Arquivos**, selecione de 1 a 100 arquivos ativos do mesmo espaço de trabalho. Você precisa de `create_share_links`. Cada item deve estar visível e no escopo de pastas permitido.
2. Escolha **Compartilhar** e confirme que o diálogo diz **one link for all of them**. IDs repetidos, arquivos ausentes, de outro espaço de trabalho ou ocultos são recusados.
3. Escolha **Por e-mail** para entregar por email ou **Por link** para uma URL acessível a quem a tiver. O envio por email aceita até 50 endereços após remover duplicados. Mantenha **Só essas pessoas podem abrir.** ativo se o encaminhamento não deve dar acesso.
4. Defina **Validade** e, se precisar, uma senha de pelo menos 8 caracteres. O endpoint de conjuntos salva a validade, a senha, o acesso de destinatários, o título e a mensagem. Os campos de só visualização, remoção de metadados e limite de downloads do diálogo web não se aplicam à criação de conjuntos.
5. Crie ou envie o conjunto. O resultado parcial lista emails não alcançados. Se todos falharem, aparece **Could not send email** após criar o link. Confira **Compartilhado** antes de tentar de novo para evitar outro link ativo. Defina o modo de só visualização ou um limite de downloads depois, no celular.
6. Abra a URL numa janela privada e confira a quantidade e os nomes dos arquivos. Com vários arquivos visíveis, a página mostra uma grade **Bundle**. Abra cada bloco para conferir. Se downloads forem permitidos, **Download all** pede um ZIP com os arquivos visíveis do conjunto, sujeito aos tetos de 10.000 entradas e 5 GiB do arquivo compactado e aos limites de acesso e download do link.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmação da criação do compartilhamento com a nova URL e o controle para copiar." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Após criar o conjunto, copie sua única URL e teste o endereço exato antes de enviar pelo canal escolhido. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma URL ativa abre o conjunto conferido com a validade, a senha e a restrição de destinatários aplicadas. Edições posteriores no celular mantêm a mesma URL.

**Alterar ou excluir um arquivo de origem muda o conteúdo disponível no compartilhamento. O conjunto não é um arquivo compactado independente.**
**Criar outro conjunto não revoga links anteriores dos mesmos arquivos.**

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Confira a entrega](/sharing/audit-delivery)
