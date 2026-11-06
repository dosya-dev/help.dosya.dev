---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "pt-br",
  "revision": 1,
  "title": "Substituir uma credencial de protocolo com segurança",
  "summary": "Duplique as restrições de uma chave de protocolo, teste o novo segredo no protocolo desejado, migre todos os clientes e revogue a chave antiga com segurança.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Substituir uma credencial de protocolo com segurança” com base na implementação lançada em 2026-10-14: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`. A interface em produção continua encaminhada por `apps/web/src/router.tsx` e pelos respectivos responsáveis pelas requisições da API. Nenhum comportamento não lançado é descrito. Correção pontual do cache de revogação conferida no código em 2026-10-22 com base em apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts e testes específicos de chave de API/cache. A data lastReviewed do artigo completo não mudou. Nenhuma credencial de produção foi usada.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "substituir chave de protocolo",
    "fluxos de clientes de protocolo",
    "ajuda dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
Chaves de API do dosya não podem ser editadas. A substituição inclui criar uma chave separada com **Duplicar configurações**, testar o protocolo de forma controlada, migrar os clientes e usar a ação irreversível **Revogar** na linha antiga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Mapa em quatro etapas para substituir uma credencial de protocolo com segurança: duplique a chave antiga após conferir restrições e preserve os limites de protocolo exigidos. Copie o segredo novo antes de fechar e guarde-o no cofre do cliente. Migre todos os clientes e reteste uma leitura ou gravação compatível com o escopo. Revogue a chave antiga após comprovar a migração e confirme que ela é recusada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa acompanha a substituição segura de uma credencial de protocolo, de “Duplicate the old key after reviewing restrictions, preserve required protocol boundaries.” passando por “Copy the replacement secret before closing, store it in the client vault.” e “Move every client to the new credential, retest a scope-matched read or write.”, até “Revoke the old key after migration proof, confirm the retired credential is refused.”. <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

Liste todos os clientes que usam a chave antiga. Identifique se autenticam com o segredo `dos_…` por REST, WebDAV ou SFTP, ou com um par de chaves S3 separado. A janela de nova chave pode preservar escopo, protocolos, alcance por espaço de trabalho ou pasta, faixas de IP e horários ativos. Os limites de uso voltam vazios e a validade volta a **Nunca expira**. Confira esses valores manualmente.

O segredo de cada chave de API só aparece uma vez. O S3 também cria um ID de chave de acesso `DOSYA…` com 21 caracteres e um segredo de 40 caracteres, também exibido só uma vez.

## Etapas

1. Abra **Perfil → Chaves de API**, expanda a linha antiga, anote as restrições visíveis e **Último uso** e escolha **Duplicar configurações**.
2. Dê um nome distinto à substituta, confira **O que ela pode fazer?** e cada item em **Restrições e validade** e selecione **Gerar chave**.
3. Copie o segredo exibido uma única vez para o armazenamento protegido de credenciais do cliente. Para S3, escolha **Ativar** na nova linha e salve os dois valores de **Credenciais S3**.
4. Teste uma leitura ou gravação permitida pela nova chave no espaço de trabalho, pasta, protocolo, endereço e período exatos para os quais ela se destina.
5. Atualize cada tarefa agendada e cliente interativo. Repita o teste só com a credencial substituta configurada.
6. Abra a linha antiga, escolha **Revogar**, leia **Tudo o que ainda usa esta chave para de funcionar imediatamente. Isso não pode ser desfeito.** e confirme só após reunir toda a comprovação da migração.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Referência de “Substituir uma credencial de protocolo com segurança”: conexão Cyberduck configurada para o endpoint WebDAV dosya." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Referência de “Substituir uma credencial de protocolo com segurança”: conexão Cyberduck configurada para o endpoint WebDAV dosya. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A substituta se autentica dentro dos mesmos limites desejados, todos os clientes foram migrados e a chave de API antiga foi excluída. Excluí-la inicia a invalidação do cache da chave de API e de qualquer credencial S3 vinculada. Outra instância isolada do worker ou cache de borda pode manter a autorização brevemente após a confirmação na interface. O prazo do cache de chaves de API é de cinco minutos. Faça requisições inofensivas com a credencial antiga até a autenticação ser recusada, em vez de tratar o comprovante da interface como prova.

Se **Gerar chave** for recusado, a conta pode ter atingido o teto: 20 chaves em geral e três no uso justo do plano grátis. Revogue uma chave antiga não relacionada só após conferir que não é usada.

## Guias relacionados

- [Conectar com WebDAV](/integrations/webdav)
- [Restringir o acesso por protocolo](/developers/api-key-protocols)
