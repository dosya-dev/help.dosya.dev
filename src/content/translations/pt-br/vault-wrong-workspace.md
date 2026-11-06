---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mostre os Espaços do Vault no espaço de trabalho correto",
  "summary": "Mude o Vault no celular para o espaço de trabalho vinculado ao Espaço criptografado esperado, distinga Meus Espaços de Compartilhado e atualize com segurança a lista da conta.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual do produto para cabeçalho do espaço de trabalho no celular, descoberta de Espaços do Vault, filtro do espaço de trabalho ativo, lista de Espaços compartilhados, persistência por conta e desbloqueio em 2026-10-14. Visual e texto repetido revisados conforme as instruções existentes e o tema da captura de tela deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou imagem alterado.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault no espaço de trabalho errado",
    "espaço de trabalho com armazenamento na nuvem criptografado",
    "Espaço do Vault ausente",
    "trocar espaço de trabalho do Vault",
    "Vault do dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
O Vault no celular usa o espaço de trabalho do cabeçalho para filtrar **Meus Espaços**. Um Espaço vinculado a outro espaço de trabalho não aparece nessa seção até você mudar o contexto. Espaços compartilhados por outra pessoa aparecem separados em **Compartilhado**.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Fluxo para mostrar Espaços do Vault no espaço de trabalho correto: toque no cabeçalho para abrir Seus espaços. Abra o Espaço e confira uma pasta esperada ou arquivo inofensivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: leia o cabeçalho do espaço de trabalho no Vault, mude o contexto, confira Meus Espaços e depois Compartilhado. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confirme qual conta no dosya possui ou recebe o Espaço esperado.
- Identifique o espaço de trabalho comum do dosya associado a esse Espaço.
- Mantenha a senha do Vault e a chave de recuperação offline privadas. Mudar o espaço de trabalho não exige esses valores de novo enquanto o Vault estiver desbloqueado.
- Não crie um Espaço substituto só porque o esperado está ausente da visualização do espaço de trabalho atual.

## Etapas: mude o escopo do espaço de trabalho do Vault

1. Abra a aba **Vault** e desbloqueie normalmente.
2. Leia o nome do espaço de trabalho no cabeçalho acima do conteúdo do Vault.
3. Toque no cabeçalho do espaço de trabalho para abrir **Seus espaços**.
4. Escolha o espaço de trabalho associado ao Espaço ausente. Aguarde a troca ser concluída.
5. Volte a **Meus Espaços** e procure o nome esperado.
6. Se ele foi criado ou renomeado em outro dispositivo, aguarde um pouco para o nome provisório descoberto ser atualizado pelos metadados criptografados do Espaço.
7. Confira **Compartilhado** se outra pessoa compartilhou o Espaço. Espaços compartilhados ficam separados do filtro **Meus Espaços** do espaço de trabalho ativo.
8. Abra o Espaço e confira uma pasta esperada ou arquivo inofensivo.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Tela de recuperação do Vault do dosya para desbloquear Espaços criptografados com uma chave de recuperação offline." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O desbloqueio por recuperação restaura o acesso à identidade do Vault. Não seleciona um espaço de trabalho nem move um Espaço entre espaços de trabalho. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

**Meus Espaços** mostra os Espaços vinculados ao espaço de trabalho selecionado. Abrir o Espaço esperado mostra seu próprio conteúdo descriptografado. Um Espaço compartilhado permanece em **Compartilhado**, qualquer que seja o espaço de trabalho ativo.

## Limites e detalhes importantes

- A lista conhecida de Espaços é armazenada por conta conectada no celular. Trocar de conta no dosya muda a identidade do Vault e a lista disponíveis.
- Espaços antigos sem vínculo salvo com um espaço de trabalho global podem aparecer em vários contextos.
- Criar **Novo espaço** o vincula ao espaço de trabalho ativo no momento da criação. Confira o cabeçalho antes de criar.
- Mudar o espaço de trabalho muda o filtro da lista. Não descriptografa, copia, renomeia nem move arquivos criptografados.

## Solução de problemas

**O espaço de trabalho correto não mostra Espaços.** Confirme a conta no dosya, desbloqueie o Vault e aguarde a requisição inicial de descoberta. Use **Repetir** se a verificação da identidade ou dos Espaços informar erro.

**Um Espaço tem nome provisório.** Deixe a lista desbloqueada aberta por um momento. O dosya resolve nomes pelos metadados criptografados do Espaço em segundo plano.

**O Espaço é compartilhado, não próprio.** Procure em **Compartilhado**. Ele fica separado de **Meus Espaços** de propósito.

**O Vault pede informações de recuperação.** Conclua primeiro o desbloqueio ou a recuperação normal. O suporte não pode reconstruir uma senha do Vault ou chave de recuperação perdida.

## Guias relacionados

- [Recupere o Vault](/files/vault-recovery)
- [Resolva problemas de desbloqueio do Vault](/troubleshooting/vault-unlock)
