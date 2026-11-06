---
{
  "articleId": "hc-workspace-policy-public-links",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restringir links públicos de compartilhamento em um espaço de trabalho",
  "summary": "Desative novos links de compartilhamento ou exija senhas, defina validade padrão e máxima e confira as URLs existentes e os prazos reduzidos automaticamente sem aviso.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-public-links",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/settings.tsx, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/update.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts e apps/api/src/lib/share/create.unit.test.ts. Nenhum compartilhamento em produção foi alterado.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política de links públicos do espaço de trabalho",
    "aplicação das políticas do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "932e6572effce99fe110f6d1df9eee3c5b6c1845a171001b1c860d030f51bee5"
}
---
As configurações de segurança do espaço de trabalho regem links de compartilhamento novos e editados. Desativar a criação não revoga as URLs existentes. Revise e revogue separadamente os links ativos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: regra de segurança, aviso Settings updated, recusa exata por falta de senha obrigatória e revisão separada dos links antigos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Teste um link descartável após a atualização dos caches e trate as URLs existentes separadamente. A exigência de senha retorna o erro documentado do espaço de trabalho. <a class="workflow-map-full" href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-public-links-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- O administrador precisa de **Acessar configurações** e **Gerenciar configurações**.
- Quem testa também precisa de **Criar links de compartilhamento** e acesso ao arquivo ou à pasta escolhida.
- Prepare um item descartável. Revogar sua URL é irreversível para aquele token.

## Etapas

1. Abra **Configurações do espaço → Segurança** no espaço de trabalho desejado.
2. Habilite **Desativar links públicos de compartilhamento** ou **Exigir senha nos links**, ou selecione **Validade máxima de links de compartilhamento** e **Validade padrão de links de compartilhamento**.
3. Selecione o controle de salvar da linha e aguarde **Configurações atualizadas — Sua configuração de segurança foi salva.**
4. Após a atualização dos caches, abra a caixa de diálogo de compartilhamento do item descartável na sessão de um membro comum.
5. Tente criar um link e abra a URL retornada em uma janela privada para conferir a senha e a validade efetivas.
6. Abra **Compartilhado**, revise separadamente os links antigos e revogue os que já não atendem à política.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência para restringir links públicos de compartilhamento: controles de políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referência para restringir links públicos de compartilhamento: controles de políticas do espaço de trabalho da dosya para compartilhamento, segurança e ações dos membros. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como as regras funcionam

Com a criação desativada, o servidor retorna **Share links are disabled for this workspace**. A exigência de senha retorna **This workspace requires a password on all share links** se nenhuma senha for fornecida. Senhas de compartilhamento precisam ter pelo menos oito caracteres.

A interface oferece **Sem limite**, 1, 7, 30, 90 ou 365 dias para a validade máxima. O servidor aceita um prazo de até 3.650 dias, em dias inteiros. Um prazo solicitado maior é reduzido ao máximo do espaço de trabalho sem aviso. A validade padrão define o valor inicial e não pode ultrapassar esse máximo.

## Resultado esperado

Os novos links seguem a regra salva. A URL descartável demonstra a senha e a validade efetivas, e cada link antigo que precisa ser removido é revogado individualmente.

## Solução de problemas

**You don’t have access to workspace settings.** A função não tem **Acessar configurações**.

**You don’t have permission: manage settings.** Uma função com acesso à página ainda precisa da permissão para salvar campos de segurança.

**A validade do link é menor que a escolhida.** O máximo do espaço de trabalho reduz prazos solicitados sem aviso. Confira o link criado em vez de confiar no valor do formulário.

## Guias relacionados

- [Defina políticas do espaço de trabalho](/workspaces/policies)
- [Escolha funções](/workspaces/roles)
