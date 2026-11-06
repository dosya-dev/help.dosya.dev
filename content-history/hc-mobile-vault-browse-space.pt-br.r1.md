---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "pt-br",
  "revision": 1,
  "title": "Navegar por um Espaço do Vault no celular",
  "summary": "Encontre seus Espaços do Vault e os compartilhados no celular, abra pastas criptografadas com segurança e resolva falhas ao carregar nomes, concessões de acesso ou listas de pastas.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts e apps/api/src/pages/api/e2ee/my-workspaces.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "navegar no Espaço do Vault no celular",
    "Vault no app para celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Um Espaço do Vault é uma árvore de arquivos criptografada de ponta a ponta. A descoberta retorna os IDs dos Espaços da conta e os metadados de exibição `globalWorkspaceId` e `createdByMe` em texto em claro. Nomes de pastas e arquivos, tamanhos, manifestos e conteúdo permanecem em registros criptografados que o app abre no celular.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Tela do Vault no celular separando My Spaces de Shared with me antes de abrir um Espaço." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha o Espaço na seção que indica como sua conta o recebeu. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Entre na conta, selecione o espaço de trabalho desejado do dosya no cabeçalho e desbloqueie o **Vault** neste celular.
- Você só pode navegar em um Espaço enquanto sua conta for membro atual e tiver uma concessão de acesso selada e válida à chave do Espaço. Ser membro do Vault é diferente da função usada nos arquivos comuns do espaço de trabalho.
- **Meus Espaços** usa os campos `createdByMe` e `globalWorkspaceId` em texto em claro da resposta de descoberta para mostrar seus Espaços do espaço de trabalho de armazenamento selecionado, além dos antigos ou temporariamente sem vínculo. **Compartilhado** contém entradas descobertas cujo escopo foi criado por outra conta.
- O espaço de trabalho de armazenamento e seu plano definem onde os dados do Espaço são cobrados. Navegar pelas entradas criptografadas existentes não consome mais armazenamento.

## Etapas

1. Abra o **Vault** e aguarde a descoberta dos Espaços. Um Espaço recém-descoberto pode aparecer como **Espaço** ou **Espaço compartilhado**, seguido de seis caracteres do ID, enquanto o celular busca o nome criptografado.
2. Em **Meus Espaços** ou **Compartilhado**, toque no Espaço desejado. O app abre a concessão de acesso à chave antes de entrar na pasta raiz.
3. Na raiz, confira o nome do Espaço no cabeçalho. Pastas vêm antes de arquivos. Dentro de cada tipo, os nomes seguem ordem alfabética sem diferenciar maiúsculas.
4. Toque na **linha da pasta** com o nome para entrar nela. Ao voltar a uma pasta superior, o app limpa as linhas anteriores antes de carregar a lista correta, para impedir que você abra entradas antigas com o ID de pasta errado.
5. Use o controle de mais ações da linha para **Salvar aqui** em um arquivo ou **Excluir** em uma entrada. O controle **+** oferece **Enviar fotos ou vídeos**, **Enviar arquivo** e **Nova pasta**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão geral do Vault do dosya para entrar em um Espaço criptografado e navegar na pasta raiz." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Volte à visão geral com segurança se houver falha ao trocar de Espaço ou atualizar a lista. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A pasta selecionada exibe suas entradas descriptografadas sem expor nomes ou conteúdo dos arquivos ao serviço dosya. Abrir pastas é uma operação só de leitura. Salvar cria uma cópia externa em texto em claro. Já **Excluir** é uma operação separada do Vault, com confirmação e irreversível.

## Solução de problemas

**Aparece “Espaços não verificados.”** A descoberta de Espaços falhou. Mantenha o Vault desbloqueado, restabeleça a conexão e volte à aba Vault para executar a descoberta de novo.

**Aparece “Não foi possível abrir o Espaço.”** A concessão de acesso pode estar ausente, desatualizada, revogada ou ilegível para esta identidade. Volte ao **Vault**, renove a sessão da conta e, se o Espaço foi compartilhado, peça a um membro atual para confirmar sua participação.

**Aparece “Pasta não carregada.”** O Espaço abriu, mas seu índice criptografado de pastas não foi carregado. Tente de novo com uma conexão estável. Não crie outra pasta com o mesmo nome para tentar recuperar o acesso. Ela seria uma pasta criptografada diferente.

**O Espaço não aparece em Meus Espaços.** Confira o espaço de trabalho de armazenamento ativo. Espaços compartilhados ficam em **Compartilhado**. Um Espaço seu vinculado a outro espaço de trabalho é omitido intencionalmente da lista atual de **Meus Espaços**.

**O cartão de bloqueio substitui a lista de pastas.** O tempo limite de cinco minutos em segundo plano, a ação **Bloquear**, a saída da conta ou a troca de conta encerraram a sessão. Desbloqueie nessa tela. Ela reabre o Espaço e recarrega a pasta atual.

## Guias relacionados

- [Configurar o Vault](/files/vault-setup)
- [Gerenciar membros do Vault](/files/vault-member-access)
