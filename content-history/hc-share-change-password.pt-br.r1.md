---
{
  "articleId": "hc-share-change-password",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mude a senha de um link de compartilhamento",
  "summary": "Substitua o link protegido no app web para encerrar o acesso imediatamente ou entenda como mudar a senha pela API, mantendo a URL, afeta destinatários que já têm acesso.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts e apps/api/src/pages/api/share/[token]/unlock.ts. Verificados: web cria e revoga links, sem editor na mesma URL, revogação imediata e irreversível, PATCH da API mantém URL, mudança de senha zera limitação por tentativas falhas, autorizações de desbloqueio vinculadas ao token por 30 minutos, verificação independente de destinatários restritos e exigências de senha/bloqueio completo que impedem removê-la. A captura de criação existente foi inspecionada e continua correta. Correção pontual conferida em 2026-10-23 com base em apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corrigidos campos atuais de criação de conjunto e comportamento ZIP. Instruções genéricas de download foram qualificadas para não prometer controles ignorados em conjuntos nem versões derivadas universais de imagens. Data da revisão integral e capturas mantêm seu escopo original. Nenhuma ação de compartilhamento em produção foi feita.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "mudar senha de link de compartilhamento",
    "trocar senha de compartilhamento de arquivos",
    "substituir link protegido por senha",
    "revogar URL de compartilhamento antiga",
    "acesso existente ao link de compartilhamento",
    "senha de link dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
O app web dosya atual não tem um editor para a senha de um link existente. Na web, mudar a senha exige revogar a URL antiga e criar outro link. Isso encerra imediatamente o acesso pelo token antigo e corta o acesso dos destinatários.

A API muda a senha de um link ativo mantendo a URL. O efeito no acesso é diferente: destinatários com autorização de desbloqueio existente podem continuar autorizados até ela expirar em 30 minutos. Escolha o fluxo de trabalho conforme o motivo da mudança.

## Etapas

### Escolha o método de troca adequado

- Use **revogar e substituir** após divulgação acidental, remoção de destinatário ou evento que exija corte imediato pela URL antiga.
- Use **atualização pela API na mesma URL** só se manter o endereço for importante e você aceitar um possível período restante de autorização de desbloqueio de 30 minutos no navegador.
- Nenhum método recolhe arquivos já baixados, exportados ou capturados.

### Antes de substituir o link no app web

- Abra os detalhes e confirme o nome do alvo, a URL, o status, **Acesso**, **Senha**, a validade e a configuração de download.
- Avise os destinatários ativos de que a URL antiga deixa de funcionar assim que você confirmar a revogação.
- Escolha uma senha nova de ao menos oito caracteres, diferente da anterior e da senha da conta dosya.
- Registre cada controle a preservar: destinatários definidos, validade, só visualização, remoção de metadados, limite de downloads e título.
- Planeje enviar a URL substituta e a senha por canais separados, se possível.

### Revogue a URL antiga

1. Abra **Compartilhado → Meus** e encontre a linha correta.
2. Abra os detalhes e confira **Senha: Definido**.
3. Escolha **Revogar** ou **Revogar link**.
4. Leia a confirmação: quem tem a URL perde o acesso assim que você confirmar, o registro de acessos é mantido e não há como desfazer.
5. Em **Revogar este link?**, escolha **Revogar link**. O diálogo informa que o acesso termina imediatamente e não há como desfazer.
6. Abra a URL antiga em uma janela privativa e confira se mostra **Link revoked**.

Revogar encerra o token até em um navegador que já o desbloqueou. Uma autorização de desbloqueio por senha antiga não reativa um link revogado, pois o estado do link é conferido antes de servir conteúdo ou downloads.

### Crie o link substituto protegido por senha

1. Abra **Arquivos** e encontre o mesmo arquivo, pasta ou conjunto selecionado.
2. Abra o compartilhamento e escolha **Por e-mail** para destinatários definidos ou **Por link** para quem receber a URL.
3. Defina a validade necessária e abra **Opções avançadas**.
4. Digite a senha nova em **Senha (opcional)**. A dica do campo diz **Mínimo de 8 caracteres**.
5. Reaplique **Só visualização.**, **Remover metadados das fotos.**, **Download limit**, **Title** e a lista de destinatários conforme necessário.
6. Escolha **Gerar link** ou **Enviar**.
7. Abra a URL nova em outra janela privativa. Confirme que a senha antiga retorna **Incorrect password** e a nova desbloqueia o item.
8. Envie a URL e a senha novas aos destinatários desejados. Atualize mensagens, documentos e automações que continham o endereço revogado.

Ao substituir um conjunto, o endpoint atual aplica a senha, a validade, os destinatários, o título e a mensagem, mas ignora os campos de só visualização, remoção de metadados e limite de downloads do diálogo. Defina e confira a restrição de visualização ou o limite de downloads pelo editor móvel antes de entregar o conjunto. Não presuma que as opções da criação foram aplicadas.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Diálogo Share do dosya com Advanced options aberto, senha substituta preenchida e Generate link pronto." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Digite a senha substituta em <strong>Advanced options</strong> antes de escolher <strong>Generate link</strong>. Isso cria outra URL no fluxo de trabalho web. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Acesso de destinatários existentes após a substituição

A URL revogada deixa de funcionar imediatamente, mesmo para quem ainda tem seu cookie de senha. O link substituto tem outro token. Autorizações antigas de verificação de destinatário e senha não se aplicam a ele. Destinatários definidos devem verificar o e-mail convidado na nova URL restrita e depois digitar a nova senha se ambos os controles estiverem ativos.

A senha nova não muda permissões dentro do espaço de trabalho. Controla só o acesso pelo link público substituto. Quem já salvou uma cópia local continua com ela.

## Mudanças de senha pela API na mesma URL

`PATCH /api/shares/:id` define uma senha nova mantendo o token e a URL. Quem faz a chamada deve poder gerenciar o link: um membro com `view_all_shares` ou o criador cuja função inclua `view_own_shares`.

A atualização na mesma URL:

- gera o hash da senha substituta e nunca a guarda como texto em claro
- zera o contador de falhas de desbloqueio e o bloqueio temporário do link
- exige ao menos oito caracteres para uma senha não vazia
- mantém a URL, a contagem de downloads, os destinatários e os controles não alterados
- exige a senha nova nas novas tentativas de desbloqueio
- não invalida um cookie existente, pois a autorização assinada está vinculada ao token do link, não ao hash da senha.

Uma autorização de desbloqueio por senha dura 30 minutos. Um navegador desbloqueado pouco antes da troca na mesma URL pode continuar até essa autorização expirar. Revogue e substitua se não aceitar esse período.

## Regras do espaço de trabalho e de bloqueio

- O espaço de trabalho pode exigir senha em todo link. Removê-la retorna `share_password_required`.
- Um link com bloqueio completo deve manter a senha. Limpá-la retorna `share_lock_mode_needs_password`, salvo se a mesma atualização mudar antes o modo de bloqueio.
- Um link revogado retorna **This link has been revoked and can no longer be changed**. Crie outro.
- Falhas de senha têm limitação de tentativas. O desbloqueio público permite cinco tentativas por token e IP em 15 minutos e aplica bloqueio por falhas consecutivas ao link.
- A verificação de e-mail do destinatário é independente. Mudar a senha não adiciona nem remove endereços convidados.

## Resultado esperado

Na substituição web, confirme em janela privativa que a URL antiga foi revogada e a nova exige a senha nova. Confira a linha substituta e seu indicador de senha em **Compartilhado → Meus**.

Na troca pela API, teste a mesma URL em um navegador sem cookies de compartilhamento existentes. Confira que a senha antiga falha e a nova funciona. Considere os 30 minutos de duração das autorizações emitidas antes da mudança.

## Solução de problemas

**Não há botão Mudar senha.** É esperado na interface web atual. Revogue o link e crie outro.

**A URL antiga ainda mostra conteúdo após a troca pela API.** O navegador pode ter uma autorização de desbloqueio. Aguarde o fim da validade de 30 minutos ou revogue o link para encerrar o acesso imediatamente.

**A senha antiga parece abrir a URL substituta.** Confirme que copiou o token novo e use outra janela privativa. Uma sessão já desbloqueada pode confundir o resultado do teste da API com a mesma URL.

**O link substituto abre sem senha.** Confira o indicador de senha em **Compartilhado → Meus**. Se faltar, revogue-o e crie outro com o campo Senha preenchido antes de enviar.

**Um destinatário definido não abre o link novo.** Confira se o endereço está na lista de convidados do link substituto. Ele precisa verificar o e-mail primeiro e depois digitar a senha.

## Guias relacionados

- [Adicione uma senha ao link de compartilhamento](/sharing/password-link)
- [Revogue um link de compartilhamento](/sharing/revoke-link)
- [Teste um link em janela privativa](/sharing/share-preflight-private-window)
- [Restrinja um link a destinatários definidos](/sharing/named-recipients)
