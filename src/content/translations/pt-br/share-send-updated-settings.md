---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie o link após mudar as configurações de compartilhamento",
  "summary": "Edite um link ativo no app dosya para celular, mantenha a URL, teste as novas regras de acesso e informe aos destinatários exatamente o que mudou.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual no código em 2026-10-14. A implantação em produção não foi verificada. Fontes: apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts, apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "enviar link com configurações atualizadas",
    "ciclo de entrega de link de compartilhamento",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
O app atual para celular permite editar um compartilhamento ativo no mesmo link. A página Compartilhado do app web não faz isso. Salvar mantém a URL e substitui as configurações selecionadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas: abrir Edit this link, mudar controles disponíveis no celular, entender a limpeza da lista de destinatários e testar a mesma URL em nova sessão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salve as mudanças disponíveis no mesmo token, considere os limites da lista de destinatários no celular e os acessos de 30 minutos. Depois teste as regras atuais num navegador sem acesso anterior. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app do dosya para celular, abra **Compartilhamentos** → **Meus links**, selecione o link ativo, escolha **Editar** e abra **Editar este link**. A tela informa **O endereço permanece igual. As alterações valem ao salvar.**
2. Mude só os controles desejados: **Expira**, **Senha**, **View only - no downloads**, **Quem pode abrir** ou **Limite de baixar**. Este editor não adiciona nem remove emails convidados.
3. Para uma nova senha, digite pelo menos 8 caracteres. Deixe o campo vazio para manter a senha atual. Não é possível desativar a senha se a política do espaço de trabalho exigir uma ou se o bloqueio completo ainda se aplicar.
4. Para restringir o acesso, a lista atual de convidados precisa ter ao menos um email. Tornar público um link restrito apaga essa lista, e o celular não consegue restringi-lo novamente. Crie um novo link restrito por email se precisar dessa proteção de novo. O limite de downloads deve ser igual ou superior à quantidade já usada e não passar de 10.000.
5. Escolha **Salvar alterações**. O mesmo token de compartilhamento continua ativo. Mudar a senha redefine o bloqueio por erros de desbloqueio. Tornar o acesso público limpa a lista anterior de destinatários.
6. Abra a URL atual numa nova janela privada, teste as novas etapas de acesso e o download e informe as mudanças aos destinatários. Um navegador já autorizado como destinatário ou por senha pode manter esse acesso por até 30 minutos, pois o token não muda. Use uma sessão nova para testar as regras atuais.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Confirmação da criação do compartilhamento com a URL que permanece igual ao editar suas configurações no celular." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Continue usando a URL criada após **Save changes**. Só as configurações de acesso aplicadas mudam. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A URL atual aplica as configurações salvas a novas sessões e preserva as análises do link. Navegadores já autorizados podem manter o acesso de destinatário ou por senha vinculado ao token por até 30 minutos.

**O app web atual oferece controles para copiar, analisar e revogar, mas não tem editor de configurações de compartilhamento.**
**A revogação é definitiva. Editar um link revogado não o reativa.**

## Guias relacionados

- [Crie um link](/sharing/create-link)
- [Confira a entrega](/sharing/audit-delivery)
