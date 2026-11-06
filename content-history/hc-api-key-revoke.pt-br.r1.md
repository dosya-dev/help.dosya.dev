---
{
  "articleId": "hc-api-key-revoke",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogue e substitua uma chave de API",
  "summary": "Identifique a chave de API pelo nome e pelo prefixo, substitua-a na ordem segura para o incidente, revogue e confirme que o segredo antigo é recusado.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts. O comportamento em produção de “Revogue e substitua uma chave de API” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revogar chave de API",
    "substituir chave",
    "substituir credencial",
    "token comprometido",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
Revogar uma chave de API invalida essa credencial sem alterar a senha da conta, as sessões do navegador ou as outras chaves. Escolha a ordem da substituição conforme a prioridade: continuidade ou contenção imediata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Quatro painéis: identificar a chave de API, preparar a substituta, iniciar a revogação irreversível e aguardar cinco minutos antes de conferir a recusa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: identificar a chave de API, preparar a substituta, iniciar a revogação irreversível e aguardar cinco minutos antes de conferir a recusa. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Perfil → Chaves de API**, pesquise pelo nome descritivo do cliente ou pelo prefixo `dos_····` visível e expanda a linha. Compare **Permissão**, **Protocolos**, **Alcance**, **Criado em**, **Expira** e **Último uso** antes de agir.
2. Pare o cliente ou a tarefa agendada que usa a chave. Para uma chave que não seja do WordPress, selecione **Duplicar configurações**, crie uma substituta com escopo restrito, copie o segredo exibido uma só vez e atualize o cliente. Comprove o sucesso de uma operação permitida e a recusa de outra antes de revogar a antiga. Uma linha `wp_site` não tem a ação **Duplicar configurações**. Reconecte esse site pela extensão do WordPress.
3. Se houver suspeita de vazamento, pule a sobreposição: revogue a chave exposta primeiro e aceite a interrupção temporária. A substituta pode usar **Somente leitura**, **Somente envio** ou **Acesso total**, protocolos selecionados, alcance em espaço de trabalho ou pasta, faixas de IP, horários de atividade e validade.
4. Selecione **Revogar** na linha exata. Em **Revoke _name_?**, leia `Anything still using it stops working immediately. This can't be undone.` e escolha **Revogar**. O controle exclui a linha permanentemente, mas a autorização em cache pode durar um pouco além da confirmação da interface.
5. Confirme **Chave revogada** e `Anything still using them will be refused from now on.` O dosya inicia a invalidação do cache da chave de API e do cache de qualquer chave de acesso S3 vinculada. Outra instância isolada do worker ou um cache de borda pode continuar usando a autorização em cache até a entrada vencer.
6. Envie requisições inofensivas com o segredo antigo até a autenticação ser recusada. Aguarde até cinco minutos para expirar o cache de chave de API de maior duração. Mantenha o cliente antigo parado nesse intervalo e só retome com a substituta testada.

Uma conta gratuita pode ter três chaves de API. O limite absoluto por usuário é 20. Não é possível editar chaves após criá-las. Revogar uma chave `wp_site` também desconecta esse site WordPress, pois ela é sua única credencial.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de chaves de API do dosya com nomes e controles de gerenciamento para identificar a chave correta a revogar." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Use nomes descritivos para revogar com precisão a chave de um cliente comprometido ou retirado de uso. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A linha antiga desaparece de **Chaves API**, a invalidação do cache começa e o segredo antigo é recusado em até cinco minutos. Uma substituição de rotina mantém apenas as restrições copiadas e passa no teste de limites. Na emergência, o cliente antigo fica parado até a recusa ser verificada.

A mensagem **Erro ao revogar.** deixa o resultado incerto. Recarregue a lista: se a linha ainda aparecer, pare o cliente e tente de novo. Se tiver desaparecido, teste o segredo antigo em vez de criar substitutas duplicadas.

**Não é possível criar a substituta.** Remova uma chave sem uso ou mude para um plano superior quando o dosya informar `The free plan allows 3 API keys. Delete one or upgrade for more.` A recusa do limite global é `Maximum of 20 API keys reached`.

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Escolha a permissão da chave](/developers/api-key-scopes)
- [Responda a atividades suspeitas](/account/suspicious-activity)
