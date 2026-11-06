---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um arquivo criptografado ao Vault no computador",
  "summary": "Envie arquivos a um Espaço desbloqueado do Vault, entenda a criptografia local e os limites de armazenamento e recupere os envios após falhas de pasta ou cota no computador.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido localmente com apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts e apps/api/src/pages/api/e2ee/chunk-upload-url.ts. O comportamento em produção não foi testado e nenhuma ação foi feita em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "envio ao Vault no computador",
    "Vault no app para computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
O Vault criptografa cada arquivo selecionado no computador antes de enviar os dados criptografados. O envio atual lê um arquivo inteiro na memória e o divide em blocos com limites definidos pelo conteúdo: tamanho mínimo desejado de 256 KiB, média de cerca de 1 MiB e limite máximo de 4 MiB de texto em claro. O bloco final pode ter menos de 256 KiB.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Fluxo de envio ao Vault no computador: da seleção de um espaço desbloqueado à confirmação Uploaded." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Selecione arquivos no espaço desejado e aguarde a confirmação de envio com o nome. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Desbloqueie o **Vault**, abra um Espaço e navegue até a pasta de destino no caminho de navegação.
- Confira o armazenamento livre no espaço de trabalho de armazenamento vinculado a esse Espaço. Os bytes do Vault contam no plano ativo do proprietário e em qualquer limite do espaço de trabalho, em GB inteiros. A recusa de cota orienta esvaziar a lixeira ou ampliar a capacidade disponível.
- Escolha arquivos que caibam na memória livre do aparelho. O processo da interface mantém cada arquivo na memória antes de criptografar. Arquivos muito grandes podem falhar localmente mesmo com espaço na cota da nuvem.
- Você ainda precisa ser membro do Espaço criptografado. O envio não exige um plano separado do Vault, mas o espaço de trabalho de destino deve existir e ter cota disponível.

## Etapas

1. No **Vault**, selecione o Espaço correto e abra a pasta de destino.
2. Clique em **Enviar**, selecione um ou mais arquivos e confirme no seletor do sistema operacional. A grade mostra um estado ocupado enquanto os arquivos são processados um de cada vez.
3. Ou arraste arquivos soltos até a área tracejada do Vault. Se a seleção arrastada contiver um diretório, o app mostra **O Vault ainda não aceita pastas**. Só arquivos soltos no nível superior são enviados. O conteúdo de subpastas não é importado.
4. Mantenha o app aberto até o aviso temporário dizer **Enviado** e mostrar o nome do arquivo ou a quantidade de arquivos.
5. Confira se cada novo cartão de arquivo criptografado aparece na mesma pasta. O rótulo da extensão vem do nome. Ele não é uma pré-visualização descriptografada.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Visão da criptografia do Vault: texto em claro fica no aparelho enquanto blocos criptografados entram no armazenamento na nuvem." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O fluxo de envio transmite blocos e metadados criptografados, em vez do conteúdo original do arquivo. <a href="/screenshots/vault-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Armazenamento, criptografia e recuperação

Cada bloco criptografado pode conter até 4.194.304 bytes de texto em claro. A criptografia autenticada soma 16 bytes ao bloco na transmissão. Um manifesto criptografado do arquivo registra a sequência dos blocos e a raiz de integridade. Um manifesto raiz assinado separadamente vincula a raiz de Merkle do índice de pastas. O limite do bloco não é um limite de 4 MiB por arquivo.

Se um Espaço antigo não tiver vínculo válido com um espaço de trabalho de armazenamento, o primeiro envio pode receber HTTP 412. O app para computador vincula o Espaço ao espaço de trabalho de armazenamento ativo e tenta de novo uma vez. Esse vínculo define qual espaço de trabalho paga pelos bytes. Confira o espaço de trabalho ativo antes de enviar.

## Solução de problemas

- **Erro ao enviar.** seguido de uma mensagem de cota: esvazie a lixeira desse espaço de trabalho, aumente o limite de armazenamento definido pelo administrador ou mude para um plano com armazenamento suficiente para toda a conta.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** significa que não há espaço de trabalho válido para cobrar. Selecione um espaço de trabalho ativo válido e tente de novo.
- **Arquivo não enviado**: tente um arquivo pequeno para distinguir um problema de memória ou conexão de um problema específico do arquivo. Os arquivos enviados com sucesso anteriormente numa seleção múltipla continuam armazenados. O lote não é uma operação em que tudo dá certo ou nada é aplicado.
- Não presuma que soltar uma pasta preservou a árvore. Crie primeiro a estrutura necessária por um cliente compatível ou envie os arquivos à pasta atual do Vault.

## Resultado esperado

O dosya mostra **Enviado**, atualiza a pasta selecionada e mostra cada item confirmado com sucesso. O conteúdo foi criptografado localmente. O armazenamento recebe blocos de dados criptografados, um manifesto criptografado do arquivo e dados criptografados do índice de pastas. Um manifesto raiz assinado separadamente vincula a raiz de Merkle do índice de pastas. Uma falha num arquivo posterior não desfaz os envios já concluídos.

## Guias relacionados

- [Entenda o Vault](/files/vault-overview)
- [Recupere o Vault](/files/vault-recovery)
