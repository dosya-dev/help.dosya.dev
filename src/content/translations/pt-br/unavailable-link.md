---
{
  "articleId": "hc-unavailable-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de link de compartilhamento indisponível",
  "summary": "Relacione a mensagem pública à validade, à revogação, à exclusão, aos bloqueios, à verificação de destinatário, à senha, aos controles de download, às regras regionais ou às cotas de transferência.",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 com src/components/share/ShareShell.astro, src/lib/share-viewers/util.ts, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/unlock.ts e apps/api/src/pages/api/files/[id]/lock.ts. Conferidos textos de erros públicos, ordem das verificações, acessos de senha e destinatário por 30 minutos, limites de senha incorreta, reativação só após remover ou mudar bloqueio completo configurado, ausência de efeito do desbloqueio de membro por uma hora no compartilhamento público, ações de detalhes revogados e vencidos, revogação definitiva, mensagem de limite de downloads, recusa de só visualização, cota diária UTC de 10 GB no plano Free e limites de ZIP de pasta. Capturas existentes de vencimento e revogação inspecionadas e ainda corretas.",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "link de compartilhamento indisponível",
    "link de compartilhamento vencido",
    "link de compartilhamento revogado",
    "erro de senha de compartilhamento de arquivos",
    "verificação de destinatário privado",
    "limite de downloads atingido",
    "link de só visualização"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
Abra a URL exata numa janela privada e use o título ou erro de download para escolher como recuperar o acesso. A página pode abrir com downloads bloqueados de propósito. Diferencie “não consigo abrir o link” de “não consigo baixar o item”.

## Etapas

### Primeiras verificações do destinatário

1. Copie de novo a URL completa. Endereços longos podem quebrar entre linhas de email ou conversa.
2. Abra numa janela privada para que cookies antigos de senha ou destinatário não escondam a etapa atual.
3. Registre o título, a mensagem e o horário exatos sem publicar a URL privada.
4. Confirme o remetente e o arquivo desejado por um canal confiável.

### Relacione a mensagem à causa

| O que aparece | Significado | Próxima ação |
| --- | --- | --- |
| **Link expired** | A validade venceu | O proprietário abre o item em **Arquivos** e usa **Compartilhar** para criar outro link |
| **Link revoked** | O proprietário encerrou aquele token permanentemente | Peça outra URL de compartilhamento |
| **File deleted** | O item não existe mais como arquivo ativo | O proprietário precisa restaurar ou compartilhar de novo |
| **Region restricted** | A política de países do espaço de trabalho recusou o local da requisição | O proprietário precisa conferir a lista de permitidos ou bloqueados |
| **This file was shared privately** | O link só aceita emails de destinatários nomeados | Digite o email exato do convite e verifique o código de uso único |
| **This file is password protected** | Exige senha separada do link | Digite a senha enviada pelo remetente |
| **This content has been locked by its owner** | O item ou uma pasta ancestral recebeu bloqueio completo após o compartilhamento | Um proprietário autorizado precisa remover ou mudar o **bloqueio completo** configurado |
| **Link unavailable** | O token, item oculto ou outro estado protegido não pode ser revelado em mais detalhes | Peça ao proprietário para conferir o link e o item em **Compartilhado → Meus** |

Um link restrito com senha pede primeiro a verificação de email e depois a senha. Cada acesso concedido dura 30 minutos naquele navegador. Abrir em outro navegador ou após esse prazo exige repetir a verificação relevante.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="Página pública do dosya com título Link revoked e mensagem de que o proprietário revogou a URL de compartilhamento." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong> é definitivo para aquela URL. O remetente precisa criar e distribuir outro link se o acesso precisar voltar. <a href="/screenshots/share-link-revoked-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Verificações do proprietário em Compartilhado

1. Abra **Compartilhado**, selecione **Meus** e filtre por **Tudo** para manter linhas encerradas visíveis.
2. Encontre o item e abra os detalhes do link. Compare a URL exibida com a usada pelo destinatário.
3. Leia **Status**, **Expira**, **Acesso**, **Senha** e **Downloads**. Links independentes podem apontar para o mesmo arquivo ou pasta.
4. Abra o item em **Arquivos**. Confirme que está ativo, visível ao criador do link e fora de bloqueio completo.
5. Em um link restrito, confira a lista de convidados. O destinatário precisa usar um email da lista. Encaminhar só a URL não o adiciona.
6. Use **Copiar link** só em uma linha ativa. Os detalhes do link revogado oferecem **Criar outro link**. Os detalhes do link vencido não têm editor de validade nem botão de substituição. Encontre o item em **Arquivos**, use **Compartilhar** e teste a nova URL em privado antes de enviar.

Remover ou mudar o **bloqueio completo** configurado no item ou numa pasta ancestral, ou deixar de ocultar o item, pode reativar um link ainda ativo. O acesso público é reavaliado a cada requisição. Desbloquear por senha como membro concede uma hora só àquele membro com sessão iniciada. Não muda o bloqueio configurado nem restaura o compartilhamento público anônimo. A revogação é irreversível. Os detalhes do link revogado oferecem **Criar outro link**. No link vencido, crie outro link a partir do item em **Arquivos**.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Página pública do dosya com título Link expired e mensagem de que a URL de compartilhamento não está mais disponível." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Uma URL vencida deixa de atender novas requisições. O arquivo permanece no espaço de trabalho, a menos que o proprietário o exclua separadamente. <a href="/screenshots/share-link-expired-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Quando a página abre, mas o download falha

**`This file is view-only. Downloads are not allowed.`** O remetente ativou só visualização. Conteúdo compatível ainda pode abrir no navegador, mas o anexo original não é entregue. Peça um link que permita download se precisar de uma cópia local.

**`This folder is view-only. Downloads are not allowed.`** É possível navegar pela pasta, mas o controle do remetente desativa a ação de baixar o arquivo compactado.

**`This link has reached the number of downloads its sender allowed.`** O limite de downloads se esgotou. As contagens são aplicadas atomicamente. O proprietário precisa criar ou mudar o acesso, sem pedir que o destinatário continue tentando.

**`This link's owner has reached their free plan's daily share-transfer allowance.`** No plano Free, todos os links públicos de cada proprietário compartilham uma cota de 10 GB de saída por dia UTC. Destinatários podem tentar depois que a cota for reiniciada, ou o proprietário pode mudar de plano para compartilhamento sem medição.

**`Too many files to archive at once (max 10000)` ou `Archive too large (max 5 GiB)`.** A pasta está acessível, mas um ZIP não comporta a árvore expandida. Peça ao proprietário para compartilhar ou empacotar pastas menores.

Visualizar com sucesso não garante baixar. Senha, destinatário e link ativo autorizam o acesso à página. O modo de só visualização, o limite do link e a cota diária de transferência determinam se é possível baixar os bytes.

## Recupere o acesso por senha ou destinatário

- Senha incorreta retorna **Incorrect password**. A rota permite cinco tentativas por token e IP em 15 minutos, e o link também bloqueia após erros seguidos. Pare de adivinhar e peça a senha atual ao remetente.
- Verificação de email e acesso por senha são independentes. Concluir um nunca substitui o outro.
- O email precisa ser convidado. Um código de uso único comprova acesso à caixa de entrada, sem criar exigência de uma conta do dosya.
- O acesso por verificação de destinatário ou por senha vence em 30 minutos. A página pode pedir de novo numa sessão longa sem indicar que o link foi revogado.

## Resultado esperado

O destinatário recupera o nível de acesso desejado por uma URL ativa e testada ou recebe o motivo exato que só o proprietário pode corrigir. O proprietário sabe se a URL original pode voltar a funcionar ou se precisa distribuir outra.

## O que recuperar o acesso não desfaz

O vencimento ou a revogação não excluem o item de origem. Encerrar um link não encerra outro ativo para o mesmo item. Os controles não recuperam cópias já baixadas, exportadas ou capturadas. Use a atividade e informações privadas de suporte para investigar acessos inesperados, mas troque ou revogue credenciais logo se a URL escapar do público desejado.

## Guias relacionados

- [Crie um link de compartilhamento seguro](/sharing/create-link)
- [Defina a validade do link](/sharing/link-expiry)
- [Revogue uma URL de compartilhamento](/sharing/revoke-link)
- [Compartilhe com destinatários nomeados](/sharing/named-recipients)
- [Desative downloads no link](/sharing/share-disable-downloads)
- [Confira a atividade do link](/sharing/link-activity)
- [Mude a senha do link](/sharing/share-change-password)
