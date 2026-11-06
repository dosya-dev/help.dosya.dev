---
{
  "articleId": "hc-password-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteja um link de compartilhamento de arquivos com senha",
  "summary": "Crie e teste um link com senha para arquivo, pasta ou conjunto, incluindo verificação de destinatário privado, limites de desbloqueio e erros de política do espaço de trabalho.",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 com apps/web/src/components/share-modal.tsx, src/components/share/ShareShell.astro, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/folders/[id]/share.ts e testes específicos de criação, desbloqueio, código de destinatário e acesso. Confirmadas permissão para criar, mínimo de oito caracteres após aparar espaços, regras de senha obrigatória e bloqueio completo, cinco tentativas por token e IP em 15 minutos, verificação separada de destinatário restrito com códigos de 15 minutos e cinco erros, acessos separados de senha e destinatário por 30 minutos e entrega de imagens de só visualização conforme formato. Capturas existentes do app web e destinatário ainda corretas.",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "compartilhar arquivos com senha",
    "senha de link seguro de compartilhamento",
    "link privado de compartilhamento de arquivos",
    "senha incorreta de compartilhamento",
    "código de verificação de destinatário",
    "acesso de compartilhamento por 30 minutos",
    "segurança de compartilhamento de arquivos"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
Adicione a senha antes de gerar ou enviar o link. Cada link mantém suas configurações. Proteger uma URL nova não altera URLs antigas do mesmo arquivo ou pasta.

O segredo controla o acesso por aquele token público. Não criptografa o item salvo, não identifica o destinatário, não muda os membros do espaço de trabalho nem recupera uma cópia já baixada.

## Etapas: crie um link público protegido

1. Abra **Arquivos** e localize o arquivo, a pasta ou o conjunto selecionado.
2. Abra **Compartilhar** e selecione **Por link**.
3. Confira **Validade**. Validade e senha são controles independentes.
4. Expanda **Opções avançadas**.
5. Digite a senha do link em **Senha (opcional)**. O texto de exemplo diz **Mínimo de 8 caracteres**.
6. Escolha outros controles necessários, como **Só visualização.**, **Remover metadados das fotos.** ou **Limite de downloads (opcional)**.
7. Selecione **Gerar link**.
8. Em **Link criado**, copie a URL e selecione **Fechar**.

O dosya remove espaços nas extremidades da senha. Um resultado não vazio com menos de oito caracteres retorna **Password must be at least 8 characters**.

A função do membro precisa incluir **create_share_links**. A política pode recusar com **Share links are disabled for this workspace**. Um espaço de trabalho que exige senhas retorna **This workspace requires a password on all share links** se o campo estiver vazio. Um link **full_lock** também exige senha.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Abra a captura de tela completa da senha no diálogo de compartilhamento."><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="Diálogo Share com Advanced options aberto, campo Password mascarado e Generate link pronto para criar a URL protegida." /></a>
  <figcaption>Preencha <strong>Password (optional)</strong> antes de selecionar <strong>Generate link</strong>. A senha pertence só à URL sendo criada. <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Teste a experiência do primeiro acesso

1. Abra uma nova janela privada que nunca visitou esta URL.
2. Cole o link completo. Para um arquivo, a página bloqueada diz **This file is password protected**.
3. Digite a senha do link em **Password**.
4. Conclua a verificação humana se aparecer e selecione **Unlock**.
5. Confirme que aparece o nome esperado do arquivo, da pasta ou do conjunto.
6. Confira se a prévia e o download seguem as configurações. Um download de teste pode contar para o limite do link.

Acertar a senha cria acesso assinado de 30 minutos naquele navegador para o token do link. Atualizar a página pode manter esse acesso sem novo pedido enquanto ele for válido. Teste numa janela privada nova para reproduzir o primeiro acesso de destinatário.

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Abra a captura de tela completa do pedido de senha ao destinatário."><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="Página pública de arquivo dizendo This file is password protected, com campo Password e ação Unlock indicados." /></a>
  <figcaption>O destinatário digita a senha do link e escolhe <strong>Unlock</strong>. Isso é separado de entrar numa conta dosya. <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Abra a captura de tela completa do cabeçalho do arquivo desbloqueado."><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="Cabeçalho da página pública desbloqueada mostrando o arquivo project-notes.txt após aceitar a senha." /></a>
  <figcaption>Confira o nome após desbloquear para não testar uma senha copiada na URL errada. <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Entenda os limites de tentativas de senha

O endpoint de senha permite cinco tentativas por token e IP do cliente em 15 minutos. Também mantém um bloqueio de erros seguidos no link para conter tentativas distribuídas entre IPs. Erros incluem **Incorrect password** e **Too many attempts, try again later.**

Pare de adivinhar se o segredo falhar. Confirme a URL e a senha com o remetente por um canal privado conhecido. Tentar repetidamente pode bloquear o destinatário correto até acabar o bloqueio ou o proprietário trocar a senha pela API.

A senha diferencia maiúsculas e minúsculas. Espaços no início e no fim são removidos antes da verificação.

## Combine senha e acesso por destinatário nomeado

Em **Compartilhar → Por e-mail**, o remetente pode selecionar **Só essas pessoas podem abrir.** Isso cria um link restrito. Ter a URL e a senha passa a ser insuficiente:

1. O destinatário digita o email que recebeu o compartilhamento.
2. **Send code** retorna a mesma mensagem genérica, seja o email convidado ou não, sem revelar a lista.
3. Um email convidado recebe um código de seis dígitos válido por 15 minutos.
4. O código permite cinco erros. Quando o código vencer ou após cinco falhas, peça outro.
5. A verificação concede um acesso separado ao destinatário por 30 minutos.
6. Se também houver senha, a página a pede depois e cria um acesso próprio por senha por 30 minutos.

Os dois acessos usam cookies e identificadores assinados diferentes. Verificar o email não substitui a senha. O acesso por senha não pula a verificação de destinatário nomeado.

Solicitações públicas de arquivos usam outro modelo de convite. A URL do destinatário associa um email sem código de verificação enviado por email.

## Entregue e guarde os dados de acesso com segurança

Envie a URL testada e a senha exata por canais confiáveis separados quando possível. Quem obtiver ambos pode encaminhá-los, a menos que o link também restrinja destinatários nomeados.

Abra **Compartilhado → Meus** após entregar e confira o item, o indicador de senha, a validade, o modo de acesso e o download. Revise links antigos do mesmo item. Revogue os que não devem mais funcionar. Isso encerra o token imediatamente e é irreversível.

A senha não remove downloads salvos pelo destinatário. **Só visualização.** remove controles comuns de download e entrega conteúdo compatível na página. JPEG, PNG e HEIC são recodificados em WebP derivado com lado maior de até 1.600 px. WebP, AVIF, GIF, SVG, BMP e ICO podem ser entregues com bytes originais. O modo de só visualização não garante esconder os bytes de origem de toda imagem visualizável. Conteúdo visível ainda pode ser capturado.

## Mude ou remova a senha depois

O app web atual não edita a senha de um link existente. Revogue a URL antiga e crie outra com uma nova senha. O corte é imediato porque a nova URL usa outro token.

A API pode atualizar um link ativo sem trocar a URL. Novos desbloqueios exigem a nova senha. Um acesso por senha já concedido pode continuar válido até terminar seu prazo de 30 minutos. A API não remove a senha se a política do espaço de trabalho exigir ou o link usar bloqueio completo.

Siga [Mude a senha do link de compartilhamento](/sharing/share-change-password) para os dois fluxos.

## Resolva problemas

**O pedido de senha não aparece.** Use uma janela privada nova e confirme que copiou a URL protegida, não um link antigo sem proteção.

**Senha correta recebe erro de link privado.** Verifique primeiro o email do destinatário nomeado. O servidor avalia o destinatário antes de conferir a senha.

**O link continua aberto após mudar a senha pela API.** O navegador pode ter acesso válido de 30 minutos. Revogue o link para cortar o acesso imediatamente.

**O link protegido venceu ou foi revogado.** A senha não o reabre. O remetente precisa estender um link ativo editável ou criar outro após revogar.

**A página diz que o item está indisponível.** O item pode ter sido excluído, movido para um destino com bloqueio completo ou oculto ao criador. O proprietário precisa corrigir seu estado ou fornecer outro link.

## Resultado esperado

No primeiro acesso público, o destinatário precisa informar a senha antes de o dosya revelar o conteúdo. Se o link for restrito, precisa primeiro comprovar acesso a um email convidado e depois acertar a senha, quando ambos os controles estão ativos.

## Guias relacionados

- [Crie um link seguro de compartilhamento de arquivos](/sharing/create-link)
- [Mude a senha do link](/sharing/share-change-password)
- [Restrinja o link a destinatários nomeados](/sharing/named-recipients)
- [Revogue um link de arquivos](/sharing/revoke-link)
- [Teste o link num navegador privado](/sharing/share-preflight-private-window)
