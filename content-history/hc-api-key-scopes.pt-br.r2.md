---
{
  "articleId": "hc-api-key-scopes",
  "locale": "pt-br",
  "revision": 2,
  "title": "Escolha permissão de leitura, envio, backup ou acesso total para a chave de API",
  "summary": "Escolha Somente leitura, Somente envio, Backup ou Acesso total conforme as operações necessárias ao cliente. Confirme o sucesso de uma requisição permitida e a recusa de outra fora do escopo.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente em 2026-12-11 com base em apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts e apps/api/src/middleware.ts. Status em produção: a permissão Backup e a recusa de envios com o mesmo nome em Somente envio já estão ativas. Os exemplos não foram executados no serviço ao vivo nesta revisão.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "escopo de chave de API",
    "chave de leitura",
    "chave de envio",
    "chave de backup",
    "acesso total",
    "acesso mínimo necessário",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
Permissões do dosya são classes distintas de operação, não degraus cumulativos. **Somente envio** não inclui leitura. **Backup** acrescenta leitura e novas versões, mas nunca remove nada. Ativar protocolos não acrescenta capacidades ausentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Quatro painéis comparam as quatro permissões, reservam Acesso total para remoção e compartilhamento, testam uma requisição permitida e conferem a recusa fora do escopo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis comparam Somente leitura, Somente envio, Backup e Acesso total, reservam Acesso total para remoção e compartilhamento, testam uma requisição permitida e conferem a recusa fora do escopo. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Modelo de permissões

**Somente leitura** permite listar e baixar. **Somente envio** controla transações de envio e pode criar pastas de destino, mas não lista dados existentes nem altera um arquivo que já está lá. **Backup** combina as duas e também pode adicionar uma nova versão de um arquivo existente. Não pode excluir, mover para a lixeira, renomear, mover, copiar, compartilhar nem gerenciar membros, chaves ou configurações. **Acesso total** cobre todas as operações que a função do membro permite, sempre limitado pelas restrições da chave.

Em REST, GET, HEAD e OPTIONS normalmente exigem leitura. Toda rota `/api/upload/*` e `POST /api/folders` exigem gravação. As rotas de sincronização usadas por `dosya sync` e `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` e `/api/sync/chunks/*`) exigem leitura e gravação ao mesmo tempo, combinação que só Backup e Acesso total possuem. Alterações não classificadas são recusadas por padrão para chaves sem Acesso total.

## Etapas

1. Anote os endpoints e métodos exatos que o cliente chamará, incluindo requisições de verificação ou limpeza.
2. Escolha **Somente leitura** se só precisar listar ou baixar, **Somente envio** se a tarefa só adicionar arquivos novos e conferir o resultado por outro meio, ou **Backup** se uma tarefa automática enviar arquivos, reenviar os alterados como versões e conferir ela mesma o resultado.
3. Selecione **Acesso total** só se o fluxo de trabalho precisar renomear, mover, compartilhar, excluir ou gerenciar o espaço de trabalho.
4. Acrescente proteções de protocolo, espaço de trabalho, origem, uso e validade, sem presumir que substituam a permissão da operação.
5. Gere a chave e faça uma requisição desejada cujo status e saída comprovem a capacidade escolhida.
6. Faça uma requisição inofensiva fora dessa classe e confirme que recebe `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Detalhe importante sobre envio

O cartão Somente envio diz **Permite adicionar novos arquivos, mas não ler nem excluir os que já existem.** Um envio direcionado a um arquivo ativo, pelo ID ou por um nome que a pasta já contém, é recusado com `This API key can only upload new files; it cannot replace an existing file.` Um arquivo na lixeira não conta, então esse envio vira um novo arquivo ao lado dele.

O cartão Backup diz **Permite ler, enviar e adicionar novas versões, mas não excluir, renomear, mover nem compartilhar.** Com uma chave Backup, o mesmo envio vira uma nova versão, e os bytes anteriores ficam no histórico de versões do arquivo. Cada espaço de trabalho guarda um número limitado de versões por arquivo, então muitos reenvios do mesmo arquivo acabam descartando a versão mais antiga.

O acesso efetivo da chave é a interseção de permissão, interface escolhida, alcance de espaço de trabalho/pasta, função atual, condições de IP/horário, limites de uso, regras do plano e bloqueios do conteúdo. Acesso total não contorna nenhum desses controles.

Não se pode editar chaves após criá-las. Para restringir ou ampliar o acesso de uma credencial de produção, duplique as configurações disponíveis, gere outro segredo, migre o cliente e revogue a chave anterior após a validação.

## Resultado esperado

A chave executa a classe de operação necessária. A requisição deliberada fora do limite recebe a recusa exata de escopo. Nenhuma restrição é confundida com uma concessão de acesso adicional.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Etapa de permissão da chave de API do dosya: Somente leitura, Somente envio, Backup e Acesso total para uma credencial com acesso mínimo necessário." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Escolha a permissão mais restrita e valide os dois lados do limite. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Crie uma chave de API de backup](/developers/api-key-backup)
- [Restrinja a chave a uma pasta](/developers/api-key-folder-access)
- [Limite protocolos de acesso](/developers/api-key-protocols)
