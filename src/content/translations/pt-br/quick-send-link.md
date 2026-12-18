---
{
  "articleId": "hc-quick-send-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra um link do Quick Send ou corrija um que não funciona",
  "summary": "Baixe um arquivo que alguém enviou a você pelo Quick Send, veja o tempo restante e descubra por que um link do Quick Send diz que não funciona mais.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts e apps/api/migrations/0563_quick_send.sql. Downloads, downloads retomados e o formulário de denúncia não foram testados em produção.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "link do quick send expirou",
    "this link no longer works",
    "baixar arquivo do quick send",
    "link dosya.dev/send",
    "código errado no quick send",
    "denunciar arquivo do quick send",
    "download do quick send falhou"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Quando alguém envia um arquivo a você pelo Quick Send, você recebe um link que começa com dosya.dev/send/. Você não precisa de conta nem de app para baixá-lo. O link só funciona por seis horas depois que o remetente terminou o envio, então baixe o arquivo logo depois de recebê-lo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Quatro painéis: a página do Quick Send com nome e tamanho do arquivo, a contagem regressiva, o botão Download e o arquivo salvo na pasta de downloads." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A contagem regressiva da página é o único prazo. Quando ela chega a zero, o arquivo some para todos. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a página mostra

Um link que funciona mostra o nome do arquivo, o tamanho e “available for” seguido das horas e dos minutos restantes. Abaixo disso fica o botão **Download**. O arquivo é sempre salvo como download e nunca abre dentro do navegador. Abra só arquivos que você estava esperando.

Você pode baixar o arquivo de novo ou repassar o link quantas vezes quiser até o tempo acabar.

## Etapas

1. Abra o link exatamente como você o recebeu, sem acrescentar nem remover caracteres.
2. Compare o nome e o tamanho do arquivo com o que o remetente informou.
3. Anote o tempo restante ao lado de “available for”.
4. Selecione **Download** e escolha onde salvar o arquivo, se o navegador perguntar.
5. Aguarde o navegador terminar o download e abra o arquivo na sua pasta de downloads.
6. Se o arquivo parecer errado ou nocivo, abra **Report this file**, escolha um motivo e selecione **Send report**.

## Quando a página diz This link no longer works

Todos os problemas mostram a mesma mensagem, **This link no longer works**, então a página não consegue dizer qual deles aconteceu. As causas mais comuns:

- **As seis horas acabaram.** Excluímos o arquivo logo depois que o link expira e não conseguimos restaurá-lo. Peça ao remetente que envie de novo.
- **O código está errado.** Um código tem 12 caracteres, com letras minúsculas e os dígitos de 2 a 9. Ele nunca contém 0, 1, o, l nem i. Um código copiado de uma captura de tela ou lido em voz alta é fácil de errar, então peça o link em texto.
- **O envio nunca terminou.** Se o remetente fechou a aba antes da hora, nenhum link foi criado.
- **O arquivo foi denunciado ou removido.** Quando pessoas diferentes denunciam um arquivo, o link para de funcionar enquanto analisamos o caso.

## Problemas no download

Se um download grande parar no meio, comece de novo. Gerenciadores de download que retomam de onde pararam são aceitos. Pedir o arquivo muitas vezes num minuto pela mesma conexão gera uma breve espera antes da próxima tentativa. Quando a contagem regressiva chega a zero, a página recarrega e o link para de funcionar, então comece um download grande com bastante antecedência.

## Resultado esperado

O arquivo está na sua pasta de downloads com o nome mostrado na página, e o tamanho dele corresponde ao tamanho que a página informou.

## Guias relacionados

- [Envie um arquivo sem conta com o Quick Send](/sharing/quick-send)
- [Resolva problemas de link de compartilhamento indisponível](/sharing/unavailable-link)
- [Criar um link seguro para compartilhar arquivos](/sharing/create-link)
