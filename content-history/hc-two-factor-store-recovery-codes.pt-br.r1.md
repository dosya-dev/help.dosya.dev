---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Guardar códigos de recuperação da verificação em duas etapas",
  "summary": "Guarde os dez códigos de recuperação do dosya offline. Entenda o uso único e gere novos códigos com segurança se alguma cópia puder ter sido exposta ou perdida.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts e apps/api/src/pages/api/me/2fa/recovery-codes.ts. Não foram feitas alterações de 2FA em produção.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "guardar códigos de recuperação da verificação em duas etapas",
    "operações de verificação em duas etapas",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
A configuração do app de autenticação exibe 10 códigos de recuperação no formato XXXX-XXXX. O dosya mostra o conjunto como texto em claro nessa resposta e armazena hashes. Cada código correspondente permite concluir só um login.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="Mapa de armazenamento dos códigos de recuperação: tela dos dez códigos, Copy all ou Download, uso único e Regenerate codes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo de recuperação mantém os códigos longe do celular com o app de autenticação e mostra que gerar novos códigos invalida todos os anteriores. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Na tela **Códigos de recuperação**, escolha **Copiar tudo** e salve em um gerenciador de senhas confiável ou escolha **Baixar** para obter o arquivo dosya-recovery-codes.txt.
2. Guarde o conjunto fora do celular com seu app de autenticação. Uma cópia de recuperação no mesmo dispositivo perdido não ajuda.
3. No login, selecione **Usar um código de recuperação**, digite um dos valores e escolha **Usar código de recuperação**. Maiúsculas e minúsculas, espaços e hífens são normalizados.
4. Após o uso, o servidor registra o código como usado. A linha nas configurações informa quantos dos dez originais restam.
5. Se alguma cópia for exposta ou restarem poucos códigos, escolha **Gerar códigos novamente**. Digite a senha atual e selecione **Gerar novamente**.
6. Gerar novos códigos exclui todos os antigos antes de emitir dez substitutos. O aviso **This invalidates your existing codes** descreve exatamente o efeito irreversível da ação.
7. Se a conta não tiver senha, defina uma primeiro. O controle para gerar novos códigos fica desativado porque exige a confirmação da senha.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Tela de senha e verificação em duas etapas antes da configuração, com Not enabled em Authenticator e o botão Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>A captura mostra Password, Two-factor authentication e a linha inicial Authenticator com o botão verde Enable authenticator. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Sem preencher a senha, aparece **Senha necessária — A senha atual é necessária para continuar.** Uma senha errada retorna **Incorrect password**. Só é possível gerar novos códigos de recuperação para verificação em duas etapas por app de autenticação.

## Resultado esperado

Você tem uma cópia separada e protegida do conjunto atual de dez códigos e sabe quantos restam. Após gerar novos códigos, nenhum código de recuperação antigo permite entrar, e um aviso obrigatório de segurança registra a substituição.

## Guias relacionados

- [Configurar a verificação em duas etapas](/account/two-factor)
- [Usar a recuperação da verificação em duas etapas](/account/two-factor-recovery)
