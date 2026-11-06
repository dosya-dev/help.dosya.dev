---
{
  "articleId": "hc-vault-setup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configure e desbloqueie o Vault do dosya",
  "summary": "Crie sua identidade criptografada do Vault, salve a chave de recuperação exibida uma vez, entre no Vault e bloqueie ou desbloqueie com segurança nas próximas visitas.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Configuração inicial da identidade do Vault, diálogo único da chave de recuperação, desbloqueio por senha e bloqueio manual revisados no app web local atual em 2026-10-12. A chave mostrada é fictícia e isolada. Verificação restrita em 2026-10-23: apps/web/src/components/e2ee/unlock-gate.tsx mostra SetupCard automaticamente quando hasIdentity é false. Set up encryption é o CardTitle. O envio do formulário usa common.action.setUp após os dois campos de senha. Distinção entre título e ação confirmada nos catálogos web inglês e turco. Data da revisão completa original mantida. Nenhuma configuração do Vault em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "configurar Vault",
    "senha do Vault",
    "chave de recuperação",
    "desbloquear Vault",
    "bloquear Vault",
    "identidade criptografada"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
A configuração do Vault cria a identidade criptografada usada para abrir seus Espaços do Vault. Ela exige uma senha própria e gera uma chave de recuperação exibida uma vez durante a configuração.

## Antes de começar

- Use um dispositivo confiável e uma sessão privada do navegador.
- Prepare um gerenciador de senhas ou local offline seguro para a chave de recuperação.
- Escolha uma senha exclusiva do Vault que você consiga guardar. A senha da conta não a substitui.
- Termine a configuração sem compartilhar nem gravar a tela da chave de recuperação.

## Etapas: crie a identidade do Vault

1. Entre no dosya e abra **Vault**.
2. Numa conta que nunca configurou o Vault, aguarde a verificação da identidade. O formulário aparece automaticamente sob o título **Configurar criptografia**. Esse título não é um botão.
3. Digite uma senha forte do Vault e repita-a exatamente.
4. Leia o aviso de recuperação e escolha **Configurar** abaixo dos campos de senha.
5. Quando aparecer **Salvar sua chave de recuperação**, copie a chave inteira para seu gerenciador de senhas ou registro offline seguro.
6. Confira se a cópia salva está completa antes de selecionar **Já salvei**. O fluxo de configuração não mostra a chave de novo.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Configuração inicial do Vault do dosya com campos de nova senha do Vault, confirmação idêntica e aviso de recuperação." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Crie uma senha própria do Vault. O dosya não pode redefini-la nem recuperar arquivos criptografados se a chave de recuperação também for perdida. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Diálogo Salvar sua chave de recuperação do dosya com chave fictícia, orientação para guardá-la e botão de confirmação, exibido uma vez após configurar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Salve a chave de recuperação antes de fechar este diálogo único. A chave nesta captura é fictícia e não desbloqueia nenhum Vault. Nunca publique nem envie sua chave real. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: desbloqueie e bloqueie o Vault depois

1. Com a conta conectada, abra **Vault**.
2. Digite a senha do Vault e selecione **Destravar**.
3. Trabalhe no Espaço desejado.
4. Ao terminar, selecione o controle de bloqueio. Isso limpa da memória a sessão ativa do Vault.
5. Digite a senha de novo na próxima vez que precisar de acesso.

## Resultado esperado

Após configurar ou desbloquear, o Vault mostra **Meus espaços** e os Espaços de **Compartilhados comigo** disponíveis para sua conta. O bloqueio leva você de volta à tela de desbloqueio sem excluir dados criptografados.

## Limites e cuidados

- A chave de recuperação é mostrada uma vez. O dosya não oferece uma tela para exibir a chave depois.
- Perder a senha do Vault e a chave de recuperação torna os arquivos criptografados existentes ilegíveis.
- O preenchimento automático do navegador pode confundir a senha da conta com a senha do Vault. Confira o valor antes de enviar.
- As chaves ativas ficam na sessão desbloqueada do navegador. Bloqueie o Vault antes de outra pessoa usar o dispositivo.

## Solução de problemas

**Os dois campos de senha do Vault não coincidem.** Redigite ambos com cuidado. Confira o layout do teclado, maiúsculas e sugestões do gerenciador de senhas.

**A chave de recuperação salva parece incompleta.** Não feche esse diálogo, que só é exibido uma vez. Copie-a de novo e confira o começo e o fim no destino seguro.

**A senha não desbloqueia o Vault.** Confira se é a senha do Vault, não a senha de login do dosya. Se a perdeu, passe ao desbloqueio por chave de recuperação.

**O Vault bloqueia após recarregar ou iniciar outra sessão.** Desbloqueie-o de novo. As chaves não ficam como segredo reutilizável no armazenamento comum do navegador.

## Guias relacionados

- [Entenda o Vault do dosya](/files/vault-overview)
- [Envie e baixe arquivos criptografados do Vault](/files/vault-files)
- [Recupere o acesso ao Vault do dosya](/files/vault-recovery)
- [Configure a verificação em duas etapas](/account/two-factor)
