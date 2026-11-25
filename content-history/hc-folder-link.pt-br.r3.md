---
{
  "articleId": "hc-folder-link",
  "locale": "pt-br",
  "revision": 3,
  "title": "Compartilhe uma pasta na nuvem com um link",
  "summary": "Crie e teste uma URL de pasta na nuvem, com subpastas dinâmicas, exclusões de itens ocultos ou bloqueados, acesso só para visualizar e limites de ZIP.",
  "category": "sharing",
  "articleSlug": "folder-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/folders/[id]/share.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/visibility.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/archive-entries.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/download-session.ts e testes específicos de compartilhamento de pastas. Verificados: regras de função/subárvore, composição dinâmica, contagem de exclusões, raiz e descendentes ocultos/bloqueados, ineficácia do desbloqueio pessoal, só visualização, limites de 10.000 entradas/5 GiB por arquivo compactado, 10 tentativas ZIP por hora, contagem de uma vaga por ZIP e sessão de pré-visualização, limites Free e conclusões distintas de gerar link e enviar e-mail. A captura atual continua correta.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-share-disable-downloads",
    "hc-revoke-link",
    "hc-file-request"
  ],
  "keywords": [
    "compartilhar pasta na nuvem por link",
    "URL de compartilhamento de pasta",
    "baixar ZIP de pasta compartilhada",
    "link de pasta só para visualizar",
    "compartilhar subpastas com segurança",
    "entrega de pasta na nuvem"
  ],
  "sourceRevision": 4,
  "sourceHash": "0a8e505791c81482dfc709322f2a988969c19c29da6fd4a47150f4529e9db98e"
}
---
Um link de pasta dá aos destinatários um endereço para acessar arquivos e subpastas permitidos dentro da pasta na nuvem selecionada. É uma visão atualizada, não uma cópia instantânea: adições posteriores podem aparecer. Descendentes ocultos ou com bloqueio completo são excluídos a cada acesso ou download.

## Antes de começar

- Selecione o espaço de trabalho desejado e termine de enviar o conteúdo da entrega.
- Use uma pasta exclusiva para a entrega, se possível. Reutilizar uma pasta de trabalho pode expor arquivos permitidos adicionados após o envio da URL.
- Sua função precisa da permissão **Criar links de compartilhamento** e de acesso à pasta. Um membro restrito a pastas só compartilha alvos na subárvore atribuída.
- Um link aponta para uma árvore de pastas. O diálogo não combina várias pastas nem uma pasta com arquivos selecionados à parte.
- Decida se a URL será pública, com senha, restrita a e-mails definidos ou só para visualizar.

## Etapas

1. Abra **Arquivos** e encontre a pasta no diretório que a contém. Use o menu da linha ou do cartão ou clique com o botão direito e selecione **Compartilhar**.
2. Confirme o nome exibido. O diálogo abre em **Por e-mail**. Escolha **Por link** se qualquer pessoa com o endereço puder abrir.
3. Confira **Validade**. Escolha **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Data personalizada…** ou **Nunca**. Limites do espaço de trabalho e do plano Free podem encurtar o resultado salvo.
4. Expanda **Opções avançadas** se necessário:
   - **Senha (opcional)** exige ao menos oito caracteres.
   - **Só visualização.** permite navegar e abrir pré-visualizações permitidas sem ZIP da pasta nem download normal de arquivos.
   - **Remover metadados das fotos.** retira localização, câmera e horário da captura das fotos entregues, sem mudar os originais.
   - **Limite de downloads (opcional)** aceita um inteiro de 1 a 10.000. Um ZIP bem-sucedido por **Download all** consome uma vaga, não uma por arquivo. Abrir uma pré-visualização permitida também ocupa uma vaga na primeira sessão de leitura de bytes, inclusive só para visualizar. Leituras Range posteriores daquele arquivo na sessão assinada de uma hora reutilizam a vaga.
5. Leia o aviso de exclusões. Ele conta itens ocultos ou com bloqueio completo que não serão compartilhados. Conta cada excluído uma vez, sem expandir uma pasta excluída em todos os descendentes.
6. Conclua o caminho escolhido:
   - Em **Por link**, selecione **Gerar link**, aguarde **Link criado**, salve o endereço pelo ícone de cópia e selecione **Fechar**.
   - Em **Por e-mail**, adicione até 50 endereços, decida se **Só essas pessoas podem abrir.** fica marcado e selecione **Enviar**. Leia a contagem de enviados e a lista de endereços com falha no aviso de sucesso. O diálogo se redefine e fecha sem mostrar a URL gerada.
7. Abra **Compartilhado → Meus** e selecione a linha salva da pasta. Use as configurações e a URL registradas na conferência pelo proprietário. Os convites já foram enviados aos destinatários por e-mail.
8. Abra o endereço em uma janela privativa, percorra cada subpasta desejada, confirme a ausência dos ramos protegidos e conclua a verificação por senha ou por código de e-mail, se configurada.
9. Se downloads forem permitidos, baixe um arquivo representativo. Use **Download all** só se puder consumir uma vaga configurada e o tamanho compactado for aceitável. Se houver só uma vaga, não abra uma pré-visualização nem um ZIP no teste do proprietário. Aumente o limite para testar ou deixe a única sessão de leitura de bytes para o destinatário.
10. Em **Por link**, entregue o endereço verificado manualmente e envie a senha à parte, se possível. Em **Por e-mail**, corrija endereços com falha e repita, em vez de esperar o resultado de copiar e fechar.

<figure class="help-screenshot">
  <a href="/screenshots/folder-share-2026-10-10.webp">
    <img src="/screenshots/folder-share-2026-10-10.webp" alt="Diálogo Share da pasta Client delivery com By link selecionado, aviso de exclusão de um item oculto ou bloqueado e Generate link pronto." width="454" height="442" loading="lazy" decoding="async" />
  </a>
  <figcaption>Esta entrega de pasta exclui um descendente protegido. Confira a contagem de exclusões antes de selecionar <strong>Generate link</strong> e verifique a árvore resultante em janela privativa. <a href="/screenshots/folder-share-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

A URL testada abre a árvore atual da pasta desejada, exclui todos os descendentes protegidos informados na verificação prévia e mostra só as ações de pré-visualização ou download permitidas pelas configurações do link e do alvo. O destinatário não vira membro do espaço de trabalho.

## O que os destinatários recebem

A página pública lista descendentes permitidos sem adicionar o visitante como membro ao espaço de trabalho. Conteúdo novo permitido dentro da raiz compartilhada pode aparecer na mesma URL ativa. Renomeações e movimentações dentro da árvore aparecem quando a pasta é consultada novamente.

Estes itens normalmente não são entregues:

- Pastas e arquivos ocultos, além de todo o ramo sob uma pasta oculta que tenha sido excluída do compartilhamento.
- Itens com **bloqueio completo**, incluindo descendentes protegidos por um ancestral com bloqueio completo.
- Itens excluídos da árvore ativa do espaço de trabalho.
- Downloads normais de descendentes com **Só leitura**. Os arquivos podem continuar disponíveis para pré-visualização, mas ficam fora do ZIP.

Se a própria raiz ficar oculta para o criador do link ou receber **bloqueio completo** após a criação, toda a URL fica indisponível. Remover esse estado pode restaurar um link não revogado nem expirado. O desbloqueio pessoal de um membro, válido por uma hora, não restaura o acesso público, pois autorizações pessoais não acompanham a URL.

## Limites de ZIP de pastas

**Download all** transmite um ZIP com os descendentes que o link pode expor naquele momento.

- Máximo de entradas: 10.000.
- Tamanho total máximo de origem: 5 GiB.
- Limite de tentativas: 10 requisições de ZIP de pasta por hora para o mesmo link e IP do cliente.
- Um conjunto permitido vazio retorna **There is nothing in this folder to download**.
- Excesso de entradas retorna **Too many files to archive at once (max 10000)**.
- Excesso de tamanho retorna **Archive too large (max 5 GiB)**.
- Uma pasta só para visualizar retorna **This folder is view-only. Downloads are not allowed.**

Antes da transmissão, o tamanho total de origem é comparado à cota de transferência diária por links públicos do proprietário Free. Contas Free têm 10 GiB por dia UTC, somados todos os links públicos. O limite de downloads ocupa uma vaga por ZIP completo. Um ZIP recusado que nem começa não vira entrega bem-sucedida. Só listar a pasta não ocupa vaga de bytes. Abrir a pré-visualização de um descendente permitido ocupa.

Divida uma pasta que ultrapasse os limites de compactação ou deixe os destinatários obterem arquivos individuais se as regras permitirem. Poder navegar em uma árvore grande não garante que ela caiba em um ZIP.

## Regras de plano, políticas e acesso

- Um criador Free pode ter cinco links ativos. Cada link Free dura no máximo sete dias. Links revogados e expirados liberam vaga.
- Configurações do espaço de trabalho podem desativar compartilhamentos, exigir senhas, definir validade padrão ou um máximo menor.
- **Por link** dá acesso a quem tiver a URL. **Por e-mail** com **Só essas pessoas podem abrir.** marcado exige um código de uso único por e-mail de cada endereço convidado.
- Uma pasta fora do escopo retorna **This folder is outside the folder you're confined to**.
- Uma raiz oculta retorna **Folder not found**. Um ancestral bloqueado retorna **This folder is inside a locked folder and cannot be shared**. Uma raiz bloqueada retorna **This folder is fully locked and cannot be shared**.
- Desbloquear a pasta na sua sessão não satisfaz nenhum dos controles de bloqueio de link público.

## Revogação e mudanças posteriores na pasta

Abra **Compartilhado → Meus** e revogue a linha exata do link quando a entrega precisar parar. A revogação é imediata e irreversível para aquele token. Não exclui a pasta, não remove outra URL que aponte para ela nem recolhe ZIPs baixados.

Mover a pasta compartilhada para fora do alvo que o link consegue resolver ou excluí-la torna a entrega indisponível. Adições podem ser expostas automaticamente. Revogue o link antes de reutilizar a pasta em outro trabalho.

## Solução de problemas

**Gerar link informa uma pasta bloqueada.** O bloqueio completo configurado na raiz ou em um ancestral impede o acesso público persistente. O desbloqueio pessoal não contorna isso. Peça ao proprietário autorizado que mude o bloqueio ou compartilhe uma cópia aprovada em outro destino.

**O destinatário vê menos descendentes que o proprietário.** Compare a visão em janela privativa com as configurações de ocultação e bloqueio. A contagem da verificação prévia informa quantos itens protegidos ficam de fora, mas não revela seus nomes ao visitante público.

**Download all não aparece.** Confira **Só leitura** primeiro. A regra só para visualizar do alvo também pode bloquear um arquivo mesmo se o link da pasta permitir downloads.

**O ZIP falha, mas arquivos individuais abrem.** Compare o erro exato com os limites acima: 10.000 entradas, 5 GiB, tentativas por hora, contagem de downloads ou cota de transferência Free. Não insista em uma recusa por tamanho. Divida a entrega.

**Um arquivo novo apareceu sem ser esperado.** Links de pasta consultam o conteúdo dinamicamente. Mova o material que não faz parte da entrega para fora da raiz ou revogue a URL e crie uma pasta exclusiva para a entrega.

## Perguntas frequentes

### Posso compartilhar só arquivos selecionados de uma pasta?

Use um link de vários arquivos para até 100 arquivos selecionados ou coloque o conjunto desejado em uma pasta exclusiva. Uma URL de pasta representa sua árvore ativa permitida.

### Posso restringir a pasta a endereços de e-mail?

Sim. Escolha **Por e-mail**, adicione até 50 destinatários e mantenha **Só essas pessoas podem abrir.** marcado. Cada destinatário comprova o acesso com um código por e-mail.

### Revogar o link remove a pasta?

Não. Só encerra aquele token público. A pasta de origem e seu acesso no espaço de trabalho continuam até serem mudados à parte.

## Guias relacionados

- [Crie um link de compartilhamento seguro](/sharing/create-link)
- [Adicione uma senha ao link](/sharing/password-link)
- [Desative downloads da pasta](/sharing/share-disable-downloads)
- [Revogue uma URL de pasta](/sharing/revoke-link)
- [Colete arquivos por uma solicitação de pasta](/sharing/file-request)
