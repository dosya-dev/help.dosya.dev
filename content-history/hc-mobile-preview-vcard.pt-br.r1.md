---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abrir um vCard no celular",
  "summary": "Veja a prévia de um vCard no celular dentro do limite de texto de 200 KiB. Abra o leitor de contatos e entenda seu limite separado de análise de 5 MiB.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts e apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular prévia vCard",
    "Prévias de documentos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
Um arquivo `.vcf` só entra na prévia de contatos se tiver no máximo 200 KiB. A primeira tela mostra até quatro cartões, em vez do texto bruto `BEGIN:VCARD`. **View contact** ou **Ver contatos** abre o leitor de contatos com busca.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de vCard no celular: limite de prévia de 200 KiB, View contacts, ações de contatos e salvamento de arquivo desbloqueado como nova versão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho separa o limite de obtenção de 200 KiB do visualizador e o limite de proteção posterior de 5 MiB para análise pelo leitor de contatos. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A prévia mostra o nome de cada contato e o primeiro telefone, e-mail, organização ou **Sem número**. Se houver mais de quatro cartões, acrescenta **e mais _N_**. A rota de contatos também recusa conteúdo acima de 5 MiB. Essa proteção posterior de análise não aumenta o limite de obtenção de 200 KiB da prévia.

## Etapas

1. Abra o arquivo `.vcf` em **Arquivos** e confira se o tamanho exibido é de no máximo 200 KiB para a prévia de contatos.
2. Confira os quatro cartões da prévia do vCard e a contagem de contatos restantes antes de abrir a lista completa.
3. Toque em **Ver 1 contato** ou **Ver _N_ contatos** para abrir o leitor de contatos.
4. No leitor do vCard, busque por nome, telefone, e-mail ou organização sem importar nada para a agenda do dispositivo.
5. Toque em um telefone ou e-mail apenas se quiser abri-lo no discador ou app de e-mail. Só abrir o VCF não importa contatos.
6. Se o arquivo não tiver bloqueio, escolha **Salvar alterações** apenas se quiser criar uma nova versão na nuvem. Campos ocultos não alterados continuam preservados.

Arquivos com bloqueio completo que ainda exigem senha e arquivos acima de 200 KiB ficam no visualizador. A alternativa para textos grandes oferece download em vez de análise. A rota de contatos tem um limite separado de 5 MiB para acesso direto ou já iniciado. Um arquivo apenas para visualização abre apenas para leitura. Um arquivo sem bloqueio pode ser editado no dosya, mas salvar envia uma nova versão VCF. Isso não adiciona cartões silenciosamente à base de contatos do celular.

## Resultado esperado

Um VCF dentro do limite de 200 KiB mostra nomes de contatos analisados e campos utilizáveis, sem importar contatos para o dispositivo. Arquivos maiores ficam na alternativa de download. Uma edição intencional cria uma nova versão no dosya.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar no celular](/files/mobile-download-file)
