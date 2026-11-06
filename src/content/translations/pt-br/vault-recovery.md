---
{
  "articleId": "hc-vault-recovery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Recupere o acesso ao Vault do dosya",
  "summary": "Desbloqueie o Vault com a chave de recuperação quando não puder usar a senha do Vault e entenda as consequências permanentes de destruir uma identidade do Vault.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Desbloqueio por chave de recuperação e redefinição destrutiva do Vault revisados no app web local atual e no armazenamento de criptografia em 2026-10-12. A chave ilustrada é fictícia e isolada. Verificação restrita em 2026-10-23: exclusão apenas da identidade, concessões de acesso e participação do solicitante, com dados compartilhados preservados em apps/api/src/pages/api/e2ee/user-keys.ts e user-keys.delete.unit.test.ts. Corrigido o alcance da perda irreversível de acesso. Confirmadas reautenticação por senha da conta/TOTP e recusa explícita para verificação em duas etapas por código de email. Data da revisão completa original mantida. Nenhuma ação no Vault em produção.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "recuperação do Vault",
    "chave de recuperação",
    "esqueci a senha do Vault",
    "destruir Vault",
    "redefinir identidade criptografada",
    "arquivos irrecuperáveis"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Use a chave de recuperação quando não puder digitar a senha do Vault. Ela restaura o acesso à identidade criptografada. Destruir essa identidade é uma ação separada de último recurso que remove para sempre seu acesso à descriptografia por ela. Isso não destrói as identidades dos outros membros nem o acesso que eles já têm aos dados de Espaços compartilhados.

## Antes de começar

- Procure a chave de recuperação no gerenciador de senhas ou registro offline escolhido na configuração.
- Faça isso em privado. Não cole a chave em conversas, email, chamados nem numa gravação de tela.
- Mantenha aberta qualquer sessão do Vault ainda desbloqueada em outro dispositivo confiável até concluir a recuperação.
- Trate **Destruir o Vault e recomeçar** como perda permanente de dados, não como redefinição normal de senha.

## Etapas: desbloqueie com a chave de recuperação

1. Entre no dosya e abra **Vault**.
2. Na tela de desbloqueio, selecione **Usar chave de recuperação**.
3. Cole ou digite a chave de recuperação completa. O campo aceita a chave com ou sem espaços e hífens.
4. Selecione **Destravar**.
5. Abra os Espaços necessários e confira se consegue baixar e abrir arquivos importantes.
6. Use os controles de segurança disponíveis para estabelecer um acesso que consiga manter. Guarde a chave de recuperação com segurança até verificar a nova forma de acesso.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Tela de desbloqueio do Vault do dosya por chave de recuperação, com campo da chave, ação de desbloqueio e opção destrutiva de redefinição abaixo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Selecione **Use recovery key** quando não puder usar a senha do Vault. A opção destrutiva de redefinição abaixo serve apenas se puder abandonar os dados criptografados. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Diálogo único da chave de recuperação do Vault do dosya com chave fictícia e orientação para salvá-la num gerenciador de senhas ou offline." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A chave de recuperação vem do diálogo único de configuração. A chave visível aqui é fictícia e não desbloqueia nenhum Vault. Nunca compartilhe sua chave real. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma chave de recuperação válida desbloqueia a identidade existente do Vault e seus Espaços criptografados no navegador. Confirme a recuperação abrindo ou baixando um arquivo conhecido, sem confiar só na tela desbloqueada.

## Etapas: recomece só se puder perder os dados criptografados

1. Esgote as buscas pela senha do Vault, chave de recuperação e qualquer dispositivo confiável com sessão ativa desbloqueada.
2. Leia todo o aviso de destruição.
3. Selecione **Destruir o Vault e recomeçar** só se puder abandonar para sempre seu acesso pela identidade antiga, inclusive aos Espaços compartilhados. Os outros membros mantêm suas identidades e seu acesso. Num Espaço sem membros restantes, ninguém mais pode abri-lo.
4. Confirme com a senha da conta e a confirmação exigida. A verificação em duas etapas por app de autenticação também exige um código atual. Uma conta com verificação em duas etapas por código de email não pode concluir a destruição. Troque para um app de autenticação antes de usar esse caminho.
5. Crie uma identidade criptografada e salve sua nova chave de recuperação.

## Limites e consequências irreversíveis

- O dosya não pode redefinir a senha do Vault nem gerar a antiga chave de recuperação.
- Se perder ambas, o suporte do dosya não poderá recuperar os arquivos criptografados antigos.
- Destruir a identidade não descriptografa nem migra arquivos antigos. Exclui seu conjunto de chaves da identidade, concessões de acesso e participações em Espaços, tornando impossível ler esses arquivos com a identidade destruída. Identidades de outros membros e dados de Espaços compartilhados são preservados. Cópias locais já salvas não são afetadas.
- A senha da conta e o email de redefinição dessa senha não descriptografam dados do Vault.
- Remover espaços ou hífens pode normalizar uma chave copiada. Caracteres ausentes ou alterados não podem ser reconstruídos.

## Solução de problemas

**A chave de recuperação foi rejeitada.** Copie-a de novo do registro seguro original. Remova espaços em volta, confira o primeiro e o último caractere e não use uma chave de outra conta ou identidade.

**Ainda há uma sessão desbloqueada em outro lugar.** Mantenha-a aberta. Baixe arquivos essenciais dessa sessão confiável antes de alterar ou destruir qualquer coisa.

**A verificação em duas etapas impede a redefinição destrutiva.** Recupere primeiro esse acesso no nível da conta. Isso não recupera a senha do Vault, mas pode ser necessário para autorizar a destruição da identidade.

**Você perdeu a senha do Vault e a chave de recuperação.** Procure nos backups e no histórico do gerenciador de senhas antes de usar a opção destrutiva. O suporte não pode contornar a criptografia nem restaurar arquivos antigos depois.

## Guias relacionados

- [Configure e desbloqueie o Vault do dosya](/files/vault-setup)
- [Entenda o Vault do dosya](/files/vault-overview)
- [Envie e baixe arquivos criptografados do Vault](/files/vault-files)
- [Redefina a senha da sua conta no dosya](/account/reset-password)
