---
{
  "articleId": "hc-request-password",
  "locale": "pt-br",
  "revision": 1,
  "title": "Proteja uma solicitação de arquivos com senha",
  "summary": "Adicione, substitua ou remova a senha da solicitação de arquivos. Veja tentativas de desbloqueio, autorizações de acesso no navegador, acompanhamento de convidados e interrupção imediata.",
  "category": "sharing",
  "articleSlug": "request-password",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/rate-limit.ts e testes específicos de criação, permissão, desbloqueio e repositório. Confirmados corte de espaços e mínimo de oito caracteres, resultados distintos por e-mail/link, criação/edição/remoção, permissão de envio para mudar regras de acesso, cinco tentativas por token e IP em 15 minutos, autorização assinada da solicitação por 30 minutos, independência do token do destinatário e revogação. As capturas existentes de configurações e desbloqueio continuam corretas.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "senha da solicitação de arquivos",
    "solicitação de envio protegida por senha",
    "mudar senha da solicitação",
    "remover senha da solicitação",
    "falha ao desbloquear solicitação",
    "envio seguro do cliente",
    "acesso de envio por 30 minutos"
  ],
  "sourceRevision": 3,
  "sourceHash": "21c5a08c1bc3ba0a164321b445b0a08590f7434bbce9f6499770ad42269d4b61"
}
---
A senha da solicitação de arquivos oculta a mensagem, as regras de aceitação e os controles de envio até o visitante desbloquear aquela solicitação. É um segredo compartilhado, separado de qualquer senha de conta do dosya. Não identifica quem o digitou.

Use um convite por e-mail ao destinatário se precisar de entrega e atribuição dos envios. Use uma senha quando a posse da URL da solicitação não deva bastar para revelar as instruções da coleta ou permitir o envio.

## Etapas: proteja uma nova solicitação

1. Abra **Solicitações de arquivos** e escolha **Nova solicitação**.
2. Selecione **Por e-mail** para convites que você pode acompanhar ou **Por link** para uma URL que você entregará.
3. Preencha o título, a mensagem, a validade e **Destino do envio**.
4. Digite o segredo em **Senha (opcional)**. O app web remove espaços no começo e no fim. O valor restante precisa ter ao menos oito caracteres.
5. Defina **Opções avançadas**.
6. **Conclua o modo de entrega escolhido.** Em **Por e-mail**, selecione **Enviar solicitação**. A caixa fecha e mostra **Solicitação enviada**. Ache a linha criada em **Solicitações de arquivos** e selecione **Copiar link** se precisar da URL para testar. Em **Por link**, selecione **Gerar link**, copie o **Link da solicitação** mostrado e selecione **Fechar**.
7. **Abra um teste privativo.** Cole a URL copiada numa nova janela privada.
8. **Examine a solicitação bloqueada.** Confira se ela nomeia o solicitante quando disponível, diz onde os arquivos chegarão e oculta mensagem e regras.
9. Digite a senha da solicitação em **Password**, conclua a verificação humana quando aparecer e selecione **Unlock**.

O criador deve ser membro do espaço de trabalho e ter uma função com permissão de envio, pois uma solicitação de arquivos delega essa capacidade a visitantes. Um membro limitado a uma subárvore de pastas só pode usar esse escopo. Destino ou ancestral com bloqueio completo não recebe solicitação pública, mesmo que o criador o tenha desbloqueado pessoalmente.

<figure class="help-screenshot">
  <a href="/screenshots/request-password-settings-2026-10-12.webp"><img src="/screenshots/request-password-settings-2026-10-12.webp" alt="Caixa Request files para Brand asset collection com senha mascarada, validade de sete dias e pastas separadas por remetente ativadas." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Digite a senha exclusiva da solicitação antes de selecionar <strong>Send request</strong> ou <strong>Generate link</strong>. <a href="/screenshots/request-password-settings-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-password-unlock-2026-10-12.webp"><img src="/screenshots/request-password-unlock-2026-10-12.webp" alt="Página pública bloqueada da solicitação de arquivos com campo Password, botão Unlock e nome do espaço de trabalho de destino abaixo." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Antes de desbloquear, a página revela o contexto de destino, mas mantém mensagem, regras de arquivos e seletor atrás da senha. <a href="/screenshots/request-password-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Mude a senha de uma solicitação ativa

1. Volte a **Solicitações de arquivos** e escolha **Editar** na linha correta.
2. Deixe **Remover senha** desmarcado.
3. **Defina a substituta.** Digite ao menos oito caracteres após remover os espaços das pontas.
4. Selecione **Salvar alterações** e aguarde **Solicitação atualizada — Suas alterações foram salvas.**
5. **Teste a URL da solicitação.** Numa nova janela privada, tente o valor antigo e depois o substituto.
6. **Entregue a nova senha da solicitação.** Use um canal confiável e evite colocá-la na mesma mensagem pública que a URL.

Mudar regras de acesso exige permissão de envio além da autoridade para gerenciar a solicitação. Quem tem uma função com **view_all_shares** pode gerenciar solicitações de outros criadores. **view_own_shares** vale para as do próprio membro. Quem criou e depois perdeu a permissão de envio ainda pode mudar o texto ou revogar se a função permitir gerenciar, mas não pode alterar a senha, a validade, o destino ou os limites de envio.

A senha é armazenada como hash e a interface não a revela. Se você perdeu a senha original, defina uma substituta.

## Remova a proteção por senha

Abra **Editar**, selecione **Remover senha** e salve. Deixar o campo vazio sem marcar essa opção mantém a senha atual.

Remover a proteção torna a URL ainda ativa utilizável por quem a tiver, conforme a validade, os limites de arquivos, o estado do destino e o armazenamento do espaço de trabalho. Teste numa janela privada antes de distribuir o link de novo.

## Limites de desbloqueio e prazos no navegador

O endpoint público aceita cinco tentativas por combinação de token da solicitação e IP do cliente numa janela de 15 minutos. Ao atingir o limite, mostra **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.**

A senha correta cria uma autorização de acesso assinada no navegador por 30 minutos. Ela pertence ao token daquela solicitação e não pode ser reutilizada em outra solicitação ou link de compartilhamento.

Se a autorização de acesso expirar com arquivos restantes, a página mostra **Your access timed out**. Digite a senha atual e escolha **Unlock and continue**. Arquivos já registrados ficam no comprovante de entrega, e a fila restante na memória continua.

Alterar ou remover a senha não invalida uma autorização de acesso já emitida. Um navegador desbloqueado antes da edição pode continuar usando a autorização até ela completar 30 minutos. Revogue a solicitação se precisar interromper o acesso imediatamente.

## Senhas e convites nominais são separados

Convites **Por e-mail** têm um parâmetro de URL específico do destinatário. Abrir essa URL associa o endereço convidado às entregas concluídas. O fluxo não envia código de uso único à caixa de entrada nem prova controle da conta de e-mail. A senha continua sendo exigida se a solicitação tiver uma.

Quem recebe a URL de destinatário e a senha pode enviar em nome daquele endereço. Quem tem a URL base e a senha pode enviar sem atribuição ao destinatário. Por isso:

- envie a cada destinatário seu próprio convite gerado.
- trate **Enviado** como atribuição pelo token, não como identidade verificada.
- evite encaminhar URLs específicas de destinatário.
- use a tabela de comprovantes de entrega da solicitação para conferir nomes reais de arquivos e quantidades.

Isso difere de um link de compartilhamento restrito: seus destinatários verificam um código de seis dígitos por e-mail. Convites de solicitação de arquivos não usam esse procedimento de propósito.

## Interrupção imediata e efeitos irreversíveis

Escolha **Revogar** se a URL ou a senha foi exposta e não puder esperar a autorização de acesso expirar. A revogação é permanente para o token. A página pública muda para **This request was closed**, e o proprietário precisa criar outra solicitação para coletar mais arquivos.

Revogar não exclui entregas concluídas. Elas ficam no destino e no registro de entregas da solicitação. O proprietário pode excluir um arquivo recebido de forma reversível, enviando-o para **Excluídos**. O controle de remoção do remetente público original tem outro resultado: retira a entrega definitivamente, libera armazenamento, devolve a vaga da solicitação e não permite recuperação na lixeira.

## Solução de problemas

**A senha precisa ter pelo menos 8 caracteres.** Conte os caracteres sem os espaços das pontas. Adicione caracteres em vez de depender desses espaços.

**Incorrect password.** Confirme o segredo atual e a combinação exata de maiúsculas e minúsculas com o solicitante. Confira se a URL pertence à solicitação desejada.

**A senha mudou, mas um navegador aberto ainda envia.** Ele usa uma autorização de acesso anterior de 30 minutos. Revogue a solicitação para cortar o acesso imediatamente.

**A página bloqueada mostra solicitante ou espaço de trabalho inesperado.** Pare antes de digitar a senha. Confirme a URL com o remetente por um canal conhecido.

**A solicitação desbloqueia, mas rejeita o arquivo.** O acesso por senha não ignora regras de extensão, tamanho, quantidade, destino ou armazenamento. Siga a mensagem abaixo do nome do arquivo.

## Resultado esperado

O visitante sem autorização de acesso atual vê a página bloqueada. A senha correta revela a mensagem, as regras de envio e o seletor por até 30 minutos naquele navegador. A incorreta não revela nenhum desses detalhes.

## Guias relacionados

- [Crie uma solicitação de envio de arquivos para cliente](/sharing/file-request)
- [Edite ou encerre uma solicitação](/sharing/manage-file-request)
- [Convide e acompanhe remetentes](/sharing/request-recipients)
- [Conclua um envio por solicitação](/sharing/request-upload)
- [Recupere um envio rejeitado ou incompleto](/sharing/troubleshoot-file-request)
