---
{
  "articleId": "hc-webhook-events",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha quais eventos de webhook receber",
  "summary": "Escolha eventos de envio ou exclusão de arquivos e acesso a compartilhamentos, entenda os dados de cada um e teste as alterações exatas que seu receptor deve processar.",
  "category": "developers",
  "articleSlug": "webhook-events",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Nomes aceitos, rótulos do seletor, campos dos dados, atualização e cabeçalhos de entrega verificados em apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx e src/pages/developer/api.astro. Só evidências locais do repositório, sem requisições de produção.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-signature"
  ],
  "keywords": [
    "eventos de webhook",
    "webhook de arquivo enviado",
    "webhook de arquivo excluído",
    "webhook de compartilhamento acessado",
    "dados de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "6ca4d4fb060cbf874876c76d207a27b49971ada26fe65b07663be65020b020b2"
}
---
O dosya notifica um endpoint sobre três tipos de evento: `file.uploaded`, `file.deleted` e `share.accessed`. Selecione só alterações que seu receptor consiga autenticar e processar. A seleção de eventos filtra notificações futuras desse endpoint. Não repete atividades anteriores ao salvamento dessa seleção.

## O que cada evento significa

| Evento | Quando ocorre | Campos em `data` |
| --- | --- | --- |
| `file.uploaded` | Um arquivo novo termina de ser enviado ou uma versão nova termina de substituir um arquivo, inclusive por app web, CLI, WebDAV, SFTP ou gateway S3. | `file_id`, `name`, `size` em bytes, `folder_id` que aceita null, `version` numérico e `is_new_version` |
| `file.deleted` | Um arquivo vai à lixeira ou é apagado permanentemente. Excluir pasta gera um evento para cada arquivo descendente afetado. | `file_id`, `name` e `permanent` booleano |
| `share.accessed` | Alguém visualiza um compartilhamento público, baixa arquivo compartilhado ou baixa arquivo compactado de pasta compartilhada. | `share_id`, `token`, `access_type`, `accessed_at` e `file_id` ou `folder_id` correspondente |

`file.uploaded` pode indicar “novo arquivo” ou “nova versão”. Distinga por `data.is_new_version`, sem deduzir pelo nome do evento. Na exclusão, `permanent: false` significa envio à lixeira. `permanent: true` significa exclusão permanente, sem restauração. Acesso a compartilhamentos usa valores `access_type` como `view`, `download` e `download_all`. Uma visualização pode identificar arquivo, pasta ou conjunto de arquivos.

Todos os eventos também têm no nível superior `id` do evento, `type`, `created` em segundos Unix, `workspace_id` e `data`. Os cabeçalhos repetem a identidade do evento em `X-Dosya-Event-Id` e o nome selecionado em `X-Dosya-Event-Type`. Use `id` do nível superior como chave durável de deduplicação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-events-workflow-map-2026-10-14.webp" alt="Mapa de decisão para escolher eventos de webhook do dosya e validar um exemplo dos dados de cada evento selecionado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Associe cada tarefa posterior a um evento documentado e teste dados representativos antes de ativar efeitos de produção. <a class="workflow-map-full" href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-events-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-events-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra [**Integrações → Webhooks**](https://app.dosya.dev/integrations/webhooks) com o espaço de trabalho do endpoint ativo.
2. Ache a URL do endpoint e selecione **Editar**.
3. Em **Eventos**, marque **Arquivo enviado**, **Arquivo excluído** ou **Compartilhamento acessado**. Mantenha pelo menos um selecionado. Caso contrário, o formulário mostra `Select at least one event type.`
4. Confira **URL do endpoint**, **Descrição** e **Ativo** na caixa de diálogo aberta. Selecione **Salvar alterações**.
5. Confirme que o cartão do endpoint mostra os nomes de eventos pretendidos como indicadores.

Gerenciar webhooks exige participação no espaço de trabalho e a permissão `manage_settings`. Credenciais REST devem ter **Acesso total** para gerenciar endpoints. Se a API receber um identificador não aceito, responde `unknown event type: VALUE`. Uma lista vazia retorna `events must be a non-empty array`.

O equivalente REST é `PATCH /api/webhooks/{endpoint_id}`. Envie a lista completa que substituirá a anterior. `events` descreve a seleção de eventos salva do endpoint, não um item a acrescentar à lista:

```bash
curl --fail-with-body --silent --show-error --request PATCH \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{"events":["file.uploaded","file.deleted"]}'
```

Não use `share.created`, `folder.created` nem `member.joined`. Não são tipos de evento de webhook aceitos na API atual.

## Comprove a seleção de eventos com ações reais

**Enviar evento de teste** sempre envia dados sintéticos de `file.uploaded` com `data.test: true`, mesmo se só houver outro tipo de evento selecionado. Use-o para comprovar a acessibilidade da URL e o tratamento da assinatura. Depois, faça uma ação real inofensiva para cada tipo escolhido:

- Envie um arquivo pequeno descartável e confira `is_new_version: false`.
- Envie outra versão dele e confira `is_new_version: true` com número de versão maior.
- Mova o arquivo de teste à lixeira e verifique `permanent: false`. Só apague permanentemente se os dados de teste forem descartáveis.
- Abra um compartilhamento de teste, depois baixe e confirme que o receptor distingue `view` de `download`.

Abra **Ver entregas** no cartão do endpoint e compare `event_type`, data e hora de criação, status e ID do evento com o registro do receptor. Um receptor bem-sucedido autentica o corpo bruto, salva o ID e só responde 2xx após aceitar o evento de forma durável. Receber o evento duas vezes não pode repetir um efeito externo.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de configuração do Zapier no dosya, separada do seletor de eventos de webhook personalizado em Integrations e Webhooks." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>A configuração do Zapier gerencia credenciais e convites do Zapier. Escolha os eventos de saída personalizados em **Integrations → Webhooks**. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cartão do endpoint lista só os nomes de eventos necessários. Cada ação controlada do produto cria uma entrega assinada correspondente. O receptor registra o evento uma vez com os campos dos dados documentados. Tipos não selecionados não criam entregas nesse endpoint.

## Guias relacionados

- [Crie um endpoint de webhook](/developers/webhook-create)
- [Confira tentativas de entrega de webhooks](/developers/webhook-deliveries)
- [Verifique a assinatura do webhook](/developers/webhook-signatures)
