---
{
  "articleId": "hc-vault-overview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entenda o Vault do dosya",
  "summary": "Saiba o que o Vault protege, como funcionam a criptografia no navegador e os Espaços e quando usar arquivos comuns ou links de compartilhamento com senha.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Estados de configuração, desbloqueio, Espaços, envio, download e bloqueio do Vault revisados no app web local atual e no armazenamento de criptografia em 2026-10-12. Capturas usam dados representativos isolados. Verificação restrita em 2026-10-23: navegação em pastas criptografadas, envios com currentFolderId e filtragem ao soltar em apps/web/src/components/e2ee/encrypted-browser.tsx, além dos métodos com suporte a pastas em apps/web/src/stores/e2ee.ts. Navegar por pastas existentes é diferente de importar árvores de pastas, sem suporte. Data da revisão completa original mantida. Nenhuma ação no Vault em produção.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault do dosya",
    "criptografia de ponta a ponta",
    "arquivos criptografados",
    "Espaço criptografado",
    "criptografia no dispositivo",
    "bloqueio do Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
O Vault do dosya é uma área separada para arquivos criptografados de ponta a ponta. O navegador criptografa o arquivo antes que ele saia do dispositivo. O dosya armazena dados criptografados. Você desbloqueia o Vault localmente com a senha do Vault ou a chave de recuperação.

## Antes de começar

- Decida se o arquivo precisa da proteção do Vault ou dos recursos de colaboração do armazenamento comum.
- Use um navegador atualizado num dispositivo confiável.
- Planeje onde guardar a chave de recuperação antes de configurar. O dosya a mostra uma vez.
- Lembre que a senha da conta no dosya e a senha do Vault protegem coisas diferentes.

## Etapas: escolha a forma de armazenamento

1. Use **arquivos comuns** quando precisar do navegador de arquivos normal e dos fluxos de compartilhamento padrão.
2. Use um **link de compartilhamento com senha** quando o destinatário precisar de um link protegido por senha. Isso não transforma o arquivo armazenado em arquivo do Vault.
3. Use **Vault** quando precisar de criptografia no navegador e puder cuidar de uma senha separada e da chave de recuperação.
4. No Vault, escolha ou crie um **Espaço**. **Meus espaços** são seus. **Compartilhados comigo** contém Espaços criptografados aos quais outro membro concedeu acesso.
5. Bloqueie o Vault ao terminar, sobretudo num dispositivo compartilhado. Isso limpa a sessão ativa do Vault na memória.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Tela de configuração do Vault do dosya pedindo uma senha separada para criptografia e sua confirmação antes de criar a identidade criptografada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A configuração do Vault começa com uma senha separada. Perder a senha do Vault e a chave de recuperação torna os arquivos criptografados irrecuperáveis. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Vault do dosya desbloqueado com Espaços privados e compartilhados, selo de criptografia de ponta a ponta, controle de envio e arquivos criptografados." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O Vault desbloqueado organiza arquivos criptografados em Espaços. A captura contém nomes representativos e isolados de arquivos e Espaços. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Com o Vault desbloqueado, você vê os Espaços disponíveis e trabalha com seus arquivos criptografados. A criptografia no envio e a descriptografia no download ocorrem no navegador. Ao bloquear o Vault ou encerrar a sessão, será preciso desbloqueá-lo para ler esses arquivos.

## Limites e proteção

- O dosya não pode redefinir uma senha do Vault esquecida nem reconstruir uma chave de recuperação perdida.
- O navegador permite navegar em pastas criptografadas existentes e enviar arquivos individuais para a pasta atual. Não há suporte à importação da árvore de pastas: soltar uma pasta não recria a hierarquia nem envia seu conteúdo aninhado. Só os arquivos soltos junto dela são enviados à pasta criptografada atual.
- Links de compartilhamento comuns e suas senhas são separados do acesso ao Vault e não descriptografam arquivos do Vault.
- Quem tiver sua chave de recuperação poderá desbloquear sua identidade do Vault. Guarde-a como um segredo de alto valor.
- A criptografia de ponta a ponta protege o conteúdo dos arquivos no fluxo do Vault. Ainda é preciso proteger o dispositivo, a sessão do navegador e a conta.

## Solução de problemas

**O Vault pede outra senha.** Digite a senha do Vault criada na configuração, em vez da senha normal da conta.

**Uma pasta solta não apareceu.** O navegador não importa árvores de pastas. Envie os arquivos individuais necessários diretamente ao Espaço desejado ou à pasta criptografada existente. Não presuma que o conteúdo aninhado da pasta foi enviado.

**Um colega não consegue abrir um link de compartilhamento comum para um arquivo do Vault.** O Vault usa a participação em Espaços criptografados. Adicione o membro pelo fluxo de acesso do Vault em vez de enviar um link de arquivo padrão.

**Os arquivos sumiram após bloquear.** Desbloqueie o Vault de novo. O bloqueio remove a sessão local, sem excluir o Espaço criptografado nem seus arquivos.

## Guias relacionados

- [Configure e desbloqueie o Vault do dosya](/files/vault-setup)
- [Envie e baixe arquivos criptografados do Vault](/files/vault-files)
- [Recupere o acesso ao Vault do dosya](/files/vault-recovery)
- [Proteja um link de compartilhamento com senha](/sharing/password-link)
