---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirme o primeiro acesso do destinatário",
  "summary": "Confirme um primeiro acesso pelas análises sem tratar hashes de visitante, verificação de destinatário ou registros de download como prova de acesso de uma pessoa identificada.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "confirmar primeiro acesso ao compartilhamento",
    "ciclo de entrega de link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
As análises distinguem primeiros acessos, downloads e verificação de destinatário. Use o sinal correto: registros de eventos individuais nunca podem ser atribuídos a um email convidado específico.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: abrir análises do proprietário, escolher período, conferir verificação de destinatário restrito e manter eventos anônimos sem atribuição." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirme o acesso com os registros que o dosya oferece. Mantenha a verificação do email convidado separada das linhas anônimas de abertura e download. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Compartilhado** → **Meus** e selecione o link. As análises são para o proprietário. Destinatários não recebem os contadores de todo o espaço de trabalho.
2. Escolha **7d**, **30d** ou **90d** em **Acessos ao longo do tempo**. Um primeiro acesso público deve aparecer em até um minuto. Voltar pelo mesmo hash de IP não conta outro primeiro acesso.
3. Em um link público, confira a linha **Aberto** mais recente, o horário, o identificador opaco de oito caracteres do visitante, o país quando conhecido e o aparelho. Nenhum desses dados identifica uma pessoa.
4. Em um link restrito, confira **Convidados** e **Verificado**. A data e a hora comprovam a verificação de um email convidado por código de uso único, mas não indicam o horário de cada acesso.
5. Não atribua um evento **Aberto** ou **Baixado** a um email convidado. A tabela não tem campo de destinatário, e o cookie de acesso não identifica qual email foi verificado.
6. Compare o horário e o canal esperados com o destinatário numa conversa separada. Se a atividade não tiver explicação, preserve as linhas exibidas e revogue o link.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmação de criação usada para copiar a URL exata enviada ao destinatário desejado." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Guarde a URL criada com o registro de entrega. Depois compare as análises do proprietário daquele link exato com a confirmação do destinatário. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Aparece um sinal correspondente de primeiro acesso ou verificação. O registro de verificação do destinatário fica separado dos eventos anônimos de acesso e das contagens de download.

A interface carrega os 25 eventos mais recentes. **Exibindo N de total eventos** informa quando linhas antigas estão fora da tabela atual.
A informação de país se baseia só nos eventos carregados e pode ser **Desconhecido**.

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Audite a entrega](/sharing/audit-delivery)
