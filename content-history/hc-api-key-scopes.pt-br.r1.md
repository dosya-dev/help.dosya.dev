---
{
  "articleId": "hc-api-key-scopes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha permissão de leitura, envio ou acesso total para a chave de API",
  "summary": "Escolha Somente leitura, Somente envio ou Acesso total conforme a operação necessária ao cliente. Confirme o sucesso de uma requisição permitida e a recusa de outra fora do escopo.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts e apps/api/src/middleware.ts. Status em produção: os exemplos de permissão revisados ainda não foram conferidos no serviço ao vivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "escopo de chave de API",
    "chave de leitura",
    "chave de envio",
    "acesso total",
    "acesso mínimo necessário",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
Permissões do dosya são classes distintas de operação, não degraus cumulativos. **Somente envio** não inclui leitura. Ativar protocolos não acrescenta capacidades ausentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Quatro painéis comparam Somente leitura, Somente envio e Acesso total, relacionam os métodos do cliente a uma classe, testam uma requisição permitida e conferem a recusa fora do escopo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis comparam Somente leitura, Somente envio e Acesso total, relacionam os métodos do cliente a uma classe, testam uma requisição permitida e conferem a recusa fora do escopo. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Modelo de permissões

**Somente leitura** permite listar e baixar. **Somente envio** controla transações de envio e pode criar pastas de destino, mas não lista nem exclui dados existentes. **Acesso total** inclui leitura, envio, movimentação, exclusão e outras alterações de gerenciamento, sempre limitado pela função do membro e pelas restrições.

Em REST, GET, HEAD e OPTIONS normalmente exigem leitura. Toda rota `/api/upload/*` e `POST /api/folders` exigem gravação. Alterações não classificadas são recusadas por padrão para chaves sem Acesso total.

## Etapas

1. Anote os endpoints e métodos exatos que o cliente chamará, incluindo requisições de verificação ou limpeza.
2. Escolha **Somente leitura** se só precisar listar/baixar ou **Somente envio** se a tarefa só receber dados e puder conferir o resultado por outro meio.
3. Selecione **Acesso total** só se o fluxo de trabalho precisar renomear, mover, compartilhar, excluir ou combinar leitura com gravações restritas.
4. Acrescente proteções de protocolo, espaço de trabalho, origem, uso e validade, sem presumir que substituam a permissão da operação.
5. Gere a chave e faça uma requisição desejada cujo status e saída comprovem a capacidade escolhida.
6. Faça uma requisição inofensiva fora dessa classe e confirme que recebe `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Detalhe importante sobre envio

O cartão Somente envio diz **Permite adicionar novos arquivos, mas não ler nem excluir os que já existem.** No endpoint de envio, um destino ativo com o mesmo nome pode receber outra versão. Use um nome de arquivo único se a integração nunca puder alterar o histórico de versões de um arquivo existente.

O acesso efetivo da chave é a interseção de permissão, interface escolhida, alcance de espaço de trabalho/pasta, função atual, condições de IP/horário, limites de uso, regras do plano e bloqueios do conteúdo. Acesso total não contorna nenhum desses controles.

Não se pode editar chaves após criá-las. Para restringir ou ampliar o acesso de uma credencial de produção, duplique as configurações disponíveis, gere outro segredo, migre o cliente e revogue a chave anterior após a validação.

## Resultado esperado

A chave executa a classe de operação necessária. A requisição deliberada fora do limite recebe a recusa exata de escopo. Nenhuma restrição é confundida com uma concessão de acesso adicional.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Etapa de permissão da chave de API do dosya: leitura, envio e acesso total para uma credencial com acesso mínimo necessário." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Escolha a permissão mais restrita e valide os dois lados do limite. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie e gerencie uma chave de API](/developers/api-key)
- [Restrinja a chave a uma pasta](/developers/api-key-folder-access)
- [Limite protocolos de acesso](/developers/api-key-protocols)
