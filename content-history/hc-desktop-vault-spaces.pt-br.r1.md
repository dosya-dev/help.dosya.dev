---
{
  "articleId": "hc-desktop-vault-spaces",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegue pelos Espaços do Vault no computador",
  "summary": "Encontre os Espaços do Vault vinculados ao espaço de trabalho ativo, diferencie os seus dos compartilhados e abra árvores de pastas criptografadas com segurança no computador.",
  "category": "desktop",
  "articleSlug": "desktop-vault-spaces",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente com apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, VaultSpaces.tsx, apps/desktop/src/renderer/lib/vault/store.ts e apps/api/src/pages/api/e2ee/my-workspaces.ts. O comportamento em produção não foi testado e nenhuma ação foi feita em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Espaços do Vault no computador",
    "Vault no app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a6645559ece7b0e766423781270d870b5b061258177f9f8ca0fe42ad7c6be53"
}
---
Os Espaços do Vault são contêineres criptografados de ponta a ponta no app para computador. A lista se limita à sua conta conectada: **Meus espaços** mostra Espaços que você criou para o espaço de trabalho de armazenamento ativo. **Compartilhados comigo** mostra Espaços criptografados cujo acesso outra pessoa no dosya concedeu a você.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp" alt="Fluxo do Vault no computador com My Spaces, Shared with me, espaço selecionado e caminho de navegação de pastas criptografadas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha o espaço correto do Vault antes de seguir o caminho de navegação das pastas criptografadas. <a href="/screenshots/desktop-vault-spaces-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Entre no app do dosya para computador e selecione o espaço de trabalho de armazenamento cujos Espaços próprios você precisa acessar. Contas conectadas têm acesso ao Vault sem ativação de plano separado.
- Desbloqueie o **Vault** com a senha do Vault ou a chave de recuperação. O navegador de Espaços fica oculto enquanto o Vault está bloqueado.
- Aguarde a primeira atualização. Um item recém-compartilhado pode aparecer como **Espaço compartilhado** enquanto o cliente descriptografa o nome real em segundo plano.

## Etapas

1. Selecione **Vault** na barra lateral do computador. O cabeçalho desbloqueado deve mostrar **Criptografia ponta a ponta** e o botão **Bloquear**.
2. Em **Meus espaços**, escolha o Espaço vinculado ao espaço de trabalho de armazenamento ativo. Espaços antigos sem um vínculo salvo com um espaço de trabalho também aparecem aqui.
3. Use **Compartilhados comigo** para um Espaço concedido por outro membro. Esses Espaços continuam visíveis ao trocar o espaço de trabalho de armazenamento ativo, pois a concessão de acesso pertence à sua conta.
4. Abra um cartão de pasta com o rótulo **Pasta criptografada**. Use o caminho de navegação no topo do navegador para voltar à raiz do Espaço ou a uma pasta anterior.
5. Confira se os nomes dos arquivos e pastas correspondem ao Espaço desejado antes de enviar, baixar ou abrir **Membros**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault no dosya ilustrando criptografia no dispositivo e armazenamento criptografado no serviço." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O Vault criptografa o conteúdo dos arquivos no aparelho antes que o dosya o armazene. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como a seleção de Espaço funciona

Abrir um Espaço verifica seu histórico assinado de participação, descriptografa o índice localmente e carrega a pasta raiz. O servidor só retorna IDs de Espaços dos quais a conta conectada participa atualmente. Para um Espaço criado neste aparelho, é mantido um registro confiável de criação local. Espaços descobertos ou compartilhados abrem com verificações de confiança no primeiro uso.

O menu de Espaços se recolhe automaticamente quando a área visível da janela tem largura de 1.000 pixels ou menos. Em larguras maiores, use **Recolher** ou **Expandir**. Essa preferência é armazenada só neste computador.

## Se um Espaço não aparecer ou não abrir

- **Não foi possível checar espaços compartilhados**: confira se a sessão do computador está online. Bloqueie e desbloqueie o Vault para pedir de novo a lista de participação da conta.
- **Não deu para abrir o espaço.** Não recrie o Espaço. Confira a conexão e a participação antes de tentar de novo. Criar outro Espaço produz outro contêiner criptografado.
- Após a revogação, um ex-membro deixa de receber o Espaço na descoberta. Peça a um membro com a permissão necessária no espaço de trabalho que conceda acesso de novo.
- Ao trocar de conta, o cliente limpa da memória os nomes dos Espaços, o Espaço ativo, os membros e a chave de recuperação de exibição única da conta anterior antes de carregar a próxima conta.

## Resultado esperado

O Espaço escolhido abre na raiz criptografada, seu nome real substitui qualquer nome provisório e o navegador só lista entradas descriptografadas para ele. A navegação não envia arquivos, não os exclui, não os renomeia nem altera a participação.

## Guias relacionados

- [Entenda o Vault](/files/vault-overview)
- [Recupere o Vault](/files/vault-recovery)
