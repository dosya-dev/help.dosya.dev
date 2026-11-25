---
{
  "articleId": "hc-create-link",
  "locale": "pt-br",
  "revision": 3,
  "title": "Criar um link seguro para compartilhar arquivos",
  "summary": "Crie e teste um link de arquivo na nuvem com acesso dos destinatários, senha, validade, controles de download e políticas do espaço de trabalho adequados.",
  "category": "sharing",
  "articleSlug": "create-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte local revisado em 2026-10-14 em apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, rotas públicas de compartilhamento e testes específicos. Foram verificados rótulos atuais, restrições de função e espaço de trabalho, destinatários públicos ou restritos, limites de senha, validade e downloads, contagem de sessões de bytes de prévias, entrega de imagens só para visualização por formato, limites do plano Free, bloqueios configurados e desbloqueios pessoais, resultados das notificações, caminhos separados de conclusão para link e e-mail, revogação imediata, campos de título e mensagem dos dados enviados em By link e valores salvos na página compartilhada. Correção conferida em 2026-10-23 em apps/web/src/components/share-modal.tsx:348-350,409-410; apps/api/src/pages/api/files/[id]/share.ts; apps/api/src/lib/share/create.ts:91-93,214-216,373,435; e apps/api/src/lib/share/create.unit.test.ts:505-507. A requisição atual de By link salva o título e a mensagem sem espaços nas pontas no compartilhamento. As capturas existentes de criação e resultado foram inspecionadas e continuam corretas.",
  "related": [
    "hc-password-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-folder-link"
  ],
  "keywords": [
    "criar link seguro de compartilhamento de arquivos",
    "URL de compartilhamento de arquivos na nuvem",
    "link de arquivo protegido por senha",
    "compartilhar arquivo com validade",
    "compartilhamento privado com destinatários",
    "link de arquivo só para visualização"
  ],
  "sourceRevision": 7,
  "sourceHash": "482bc24b474aea4d1041876d83b83fd27de5b164ba971cf7a4921bc05bd350ef"
}
---
Em **Arquivos**, escolha **Compartilhar** em um arquivo com envio concluído. Selecione **Por link** para uma URL pública ou **Por e-mail** para destinatários específicos. Configure os controles de acesso e teste o resultado em particular antes de enviar.

## Antes de começar

- Confira o espaço de trabalho ativo, o nome do arquivo e se o envio terminou. A URL de compartilhamento aponta para o item selecionado. Ela não envia um arquivo substituto.
- Sua função precisa da permissão **Criar links de compartilhamento**. Um membro restrito a uma pasta só pode compartilhar itens dentro dessa pasta e suas subpastas.
- Um item oculto aparece indisponível para o membro de quem foi ocultado. Um item ou uma pasta superior com **bloqueio completo** configurado não pode receber um link público, mesmo que sua sessão de membro tenha uma concessão de desbloqueio pessoal.
- Decida se a URL pode ser encaminhada. **Por link** é público para qualquer pessoa com o link, sujeito à senha, validade e demais controles. **Por e-mail** pode restringir o acesso a endereços verificados.
- Não inclua URLs sensíveis nem senhas em chamados públicos ou capturas de tela.

## Passos

### Escolher quem pode abrir o compartilhamento

1. Abra **Arquivos**, localize o arquivo com envio concluído e selecione **Compartilhar** no menu da linha ou do cartão, ou no menu do botão direito.
2. Confira o nome do item abaixo do título **Compartilhar**.
3. Escolha a opção de destinatários adequada à entrega:
   - **Por link** exibe **Qualquer pessoa com o link pode acessar este arquivo.** Cria uma URL acessível a quem a tiver e não envia convite.
   - **Por e-mail** aceita até 50 endereços válidos e distintos. Mantenha **Só essas pessoas podem abrir.** marcado para um link privado. Cada visitante precisa informar um endereço convidado e um código de uso único enviado a ele por e-mail.
4. No acesso restrito por e-mail, observe os prazos: o código vale por 15 minutos e permite cinco tentativas incorretas. Uma concessão de acesso ao destinatário obtida com sucesso dura até 30 minutos. Encaminhar só a URL não adiciona outro endereço.

<figure class="help-screenshot">
  <a href="/screenshots/share-by-link-2026-10-10.webp">
    <img src="/screenshots/share-by-link-2026-10-10.webp" alt="Janela de compartilhamento de project-notes.txt com “By link”, “Expires in” em 7 dias e “Generate link” disponível." width="454" height="394" loading="lazy" decoding="async" />
  </a>
  <figcaption>Use <strong>By link</strong> para uma URL pública acessível a quem a tiver. Confira <strong>Expires in</strong> e só gere o link após confirmar o item exibido. <a href="/screenshots/share-by-link-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Configurar a validade e o download

1. Confira **Validade**. As opções na web são **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Data personalizada…** e **Nunca**.
2. Uma data personalizada precisa estar entre um minuto e 3.650 dias a partir de agora. A política do espaço de trabalho pode reduzir uma validade mais longa sem aviso e definir o valor inicial. Confira a validade salva após criar o link.
3. Abra **Opções avançadas** e aplique apenas os controles necessários:
   - **Senha (opcional)** exige pelo menos oito caracteres após remover espaços nas pontas. É independente da verificação do e-mail do destinatário.
   - **Só visualização.** bloqueia o download normal como anexo e fornece prévias compatíveis na página. JPEG, PNG e HEIC são recodificados como WebP, com o lado maior limitado a 1.600 px. WebP, AVIF, GIF, SVG, BMP e ICO não têm esse decodificador no servidor e podem aparecer na página com os bytes originais. Portanto, o modo só para visualização não garante que toda prévia de imagem esconda os bytes de origem. Todo material visível ainda pode ser capturado.
   - **Remover metadados das fotos.** remove dados de localização, câmera e horário da captura das fotos entregues, sem alterar o original no espaço de trabalho.
   - **Limite de downloads (opcional)** aceita um inteiro de 1 a 10.000. A primeira sessão de bytes de prévia ou download que contar para o limite ocupa uma vaga, inclusive uma prévia só para visualização. Requisições Range posteriores para o mesmo arquivo, na mesma sessão assinada de uma hora, reutilizam a vaga. Outro navegador ou uma sessão posterior pode consumir outra.
4. A janela atual também exibe **Título (opcional)**. A requisição atual de **Por link** salva o valor de **Título (opcional)** e a mensagem sem espaços nas pontas, junto ao compartilhamento, e os exibe na página do destinatário. Defina um título claro se o nome do arquivo não identificar a entrega. Confira os valores salvos em **Compartilhado** após criar o link.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Controles avançados de um link de arquivo: senha, “View only”, remoção de metadados e limite de downloads." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Abra <strong>Advanced options</strong> para combinar senha, prévia só para visualização, remoção de metadados das fotos e um limite numérico de downloads antes de criar a URL. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

### Criar e conferir a entrega

1. Em **Por link**, gere e copie a URL. Em **Por e-mail**, envie os convites:
   - Para **Por link**, selecione **Gerar link**, aguarde **Link criado**, use o ícone de cópia e selecione **Fechar**. A cópia automática para a área de transferência é confirmada por **Link copiado — Link de compartilhamento copiado para a área de transferência.**
   - Para **Por e-mail**, selecione **Enviar**. O aviso de sucesso informa quantos endereços receberam o convite e lista as falhas. Depois, a janela é redefinida e fechada. Ela não mostra **Link criado** nem um resultado de cópia.
2. Abra **Compartilhado → Meus** e confira a linha salva. Os detalhes mostram quem pode abrir, a validade salva, se há senha e **Downloads: Permitido** ou **Só leitura**. É também onde você recupera a URL salva depois de fechar a janela de e-mail.
3. Para um link público acessível a quem o tiver, abra o endereço copiado em uma janela privada. Para uma entrega restrita por e-mail, recupere o endereço em **Compartilhado → Meus** e teste com uma caixa de e-mail convidada que possa receber o código de uso único.
4. Confirme o item, o pedido de senha, a verificação de destinatário, a validade e o comportamento de download desejados. Não acesse os bytes do arquivo ao testar uma entrega com uma única vaga: até uma prévia compatível na página consome essa vaga. Use um limite de pelo menos duas vagas se o teste de acesso aos bytes em uma janela privada e uma sessão do destinatário precisarem funcionar.
5. Só distribua um endereço de **Por link** após essa verificação. Quando possível, envie a senha separadamente. **Por e-mail** já enviou os convites. Corrija os endereços cujo envio falhou e tente de novo, sem aguardar um resultado de geração de link.

<figure class="help-screenshot">
  <a href="/screenshots/share-created-2026-10-10.webp">
    <img src="/screenshots/share-created-2026-10-10.webp" alt="Link de compartilhamento criado: “Share link created”, com URL, ícone de cópia e ação “Done”." width="454" height="331" loading="lazy" decoding="async" />
  </a>
  <figcaption>Copie o endereço gerado completo antes de selecionar <strong>Done</strong>. Depois, use o mesmo endereço no teste privado do destinatário. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A nova linha aparece em **Compartilhado → Meus** com o item selecionado, a validade final, a configuração de senha, o acesso dos destinatários e o modo de download. Ao usar a janela privada, o visitante acessa o arquivo correto e passa por cada verificação configurada antes de receber qualquer byte protegido.

## Limites do plano e do espaço de trabalho

- Quem cria links no plano Free pode manter cinco links ativos no total, somando todos os espaços de trabalho. A recusa exata é **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**
- Os links Free têm validade máxima de sete dias, mesmo com **Nunca** ou uma duração maior selecionada. Se o espaço de trabalho tiver um limite menor, ele prevalece.
- URLs revogadas e expiradas deixam de ocupar uma vaga de link ativo.
- O tráfego público de compartilhamento de uma conta Free tem cota de 10 GiB por dia UTC. Quando ela acaba, os destinatários veem **This link's owner has reached their free plan's daily share-transfer allowance. Try again later - or the owner can upgrade for unmetered sharing.**
- Um espaço de trabalho pode desativar links de compartilhamento, exigir senha em todos eles, impor uma validade padrão ou limitar a validade máxima.
- Um link de vários arquivos aceita de 1 a 100 arquivos. A seleção de 101 arquivos é recusada com **Maximum 100 files per share link**.

Esses limites valem para o que é salvo, não apenas para o que o formulário exibiu. Confira a linha final em **Compartilhado** antes de distribuir o link.

## Bloqueios, itens ocultos e alterações posteriores

A criação de links públicos ignora de propósito o desbloqueio temporário do membro. Se o arquivo selecionado ou uma pasta superior tiver **bloqueio completo** configurado, remova ou altere esse bloqueio com a autorização adequada, ou compartilhe uma cópia separada para entrega. Um arquivo oculto é apresentado como não encontrado a quem usa uma função que não permite vê-lo.

Se um item receber **bloqueio completo** ou ficar oculto para quem criou o link depois da criação da URL, o acesso público será bloqueado quando o link for aberto. Remover essa configuração pode tornar um link inalterado e não revogado acessível de novo. A revogação é diferente: ela encerra o token permanentemente.

A configuração **Só leitura** no próprio item também torna o link efetivamente só para visualização, mesmo que o link tenha sido criado permitindo downloads. As concessões de desbloqueio pessoal não anulam nenhuma dessas restrições dos links públicos.

## Revogação e consequências irreversíveis

Abra **Compartilhado → Meus**, encontre a linha correta, selecione **Revogar link de compartilhamento** e confirme **Revogar**. As requisições seguintes retornam imediatamente **This share link has been revoked**. A URL não pode ser reativada. Crie outra quando quiser restabelecer o acesso.

A revogação não apaga o arquivo de origem, não recupera uma cópia já baixada, não cancela um e-mail já entregue e não altera outras URLs ativas para o mesmo item. Confira todas as linhas quando o item não puder continuar compartilhado em nenhum lugar.

## Solução de problemas

**Gerar link informa que o compartilhamento está desativado ou exige senha.** Siga a política do espaço de trabalho indicada na mensagem exata. Só um administrador autorizado do espaço de trabalho deve alterar esses controles.

**A validade selecionada fica menor em Compartilhado.** Os limites do plano Free e do espaço de trabalho reduzem prazos mais longos. A data e a hora salvas é que valem.

**O formulário informa arquivo bloqueado ou ausente.** Confirme se o item está visível para sua função e não está dentro de uma pasta com bloqueio completo configurado. Digitar de novo a senha de desbloqueio pessoal não autoriza um token público persistente.

**Um destinatário do link privado não consegue continuar.** Ele precisa usar o endereço exato do convite. Os códigos de uso único expiram após 15 minutos e são substituídos quando um novo é enviado. Após cinco tentativas incorretas, peça outro código.

**O limite de downloads acabou cedo demais.** A prévia ou o download em janela privada pode consumir uma vaga. As requisições Range para um arquivo na mesma sessão assinada de uma hora são contadas juntas. Outro navegador, outro arquivo ou uma sessão posterior pode ocupar outra vaga.

**O destinatário recebe uma mensagem de transferência do plano Free.** Aguarde a renovação da cota diária em UTC ou peça ao proprietário da conta que mude de plano. Gerar outro link do mesmo proprietário no plano Free não cria uma cota separada.

## Perguntas frequentes

### Quem recebe um link público precisa de uma conta dosya?

Não. Em **Por link**, o visitante abre a página pública sujeito aos controles da URL. No acesso restrito de **Por e-mail**, ele comprova que controla uma caixa de e-mail convidada, sem precisar participar do espaço de trabalho.

### Posso editar a URL depois de enviá-la?

A API autenticada permite atualizar várias configurações sem substituir o link. O fluxo atual da web cria e revoga links. Use os controles que realmente aparecem na sua interface e teste de novo após qualquer alteração.

### A senha de compartilhamento é igual ao bloqueio completo?

Não. A senha de compartilhamento protege aquela URL. O **bloqueio completo** é configurado no item ou na estrutura de pastas do espaço de trabalho e bloqueia a criação ou o acesso público, independentemente do desbloqueio temporário do membro.

## Guias relacionados

- [Proteger um link de compartilhamento com senha](/sharing/password-link)
- [Restringir um link a destinatários específicos](/sharing/named-recipients)
- [Desativar downloads no modo só visualização](/sharing/share-disable-downloads)
- [Definir e conferir a validade do link](/sharing/link-expiry)
- [Revogar uma URL de compartilhamento](/sharing/revoke-link)
- [Compartilhar uma pasta na nuvem](/sharing/folder-link)