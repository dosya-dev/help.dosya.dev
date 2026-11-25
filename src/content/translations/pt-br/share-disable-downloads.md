---
{
  "articleId": "hc-share-disable-downloads",
  "locale": "pt-br",
  "revision": 3,
  "title": "Desative downloads de um link de compartilhamento",
  "summary": "Substitua uma URL ativa por um link só para visualizar, confirme o bloqueio dos controles de download de arquivos e pastas e envie o novo endereço aos destinatários.",
  "category": "sharing",
  "articleSlug": "share-disable-downloads",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts e testes específicos de downloads compartilhados. Verificados: controle web só na criação, revogação imediata e definitiva, restrição efetiva de visualização do alvo, famílias de pré-visualização permitidas, versões derivadas/bytes originais/recusas de imagens conforme formato, recusa de ZIP de pasta, contagem de sessões de leitura de bytes em pré-visualizações, concessões de acesso ao destinatário persistentes, conclusões distintas de gerar link e enviar e-mail e diferença entre bloqueios configurados e desbloqueios pessoais. A captura real de Advanced options continua correta. Correção pontual conferida em 2026-10-23 com base em apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corrigidos campos atuais de criação de conjunto e comportamento ZIP. Instruções genéricas de download foram qualificadas para não prometer controles ignorados em conjuntos nem versões derivadas universais de imagens. Data da revisão integral e capturas mantêm seu escopo original. Nenhuma ação de compartilhamento em produção foi feita.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "desativar downloads de arquivos compartilhados",
    "link de arquivo na nuvem só para visualizar",
    "compartilhar arquivo sem botão de download",
    "substituir link com download ativo",
    "compartilhamento de pasta só para visualizar",
    "link seguro de pré-visualização"
  ],
  "sourceRevision": 4,
  "sourceHash": "43918f00ce7c0ae3205667bb5c4bd3c44058d09ba516100e45ec3b1c4c87f68c"
}
---
O app web define **Só visualização.** ao criar um link. Para desativar downloads de uma URL existente, revogue-a e crie outro link para o mesmo alvo com **Só visualização.** marcado. O endereço muda, e todos precisam da URL nova. Use esse fluxo de trabalho de criação para um arquivo ou pasta. O endpoint atual de conjuntos ignora o campo de só visualização do diálogo. Para um conjunto, defina e confira essa restrição pelo editor móvel antes da entrega.

## Antes de começar

- Identifique a linha ativa exata em **Compartilhado → Meus**. Anote o alvo, os destinatários, a senha, a validade e o limite de downloads. Essas configurações não são copiadas automaticamente.
- Avise que a URL original deixa de funcionar imediatamente. Não há como desfazer a revogação.
- Confirme que o tipo de arquivo abre na pré-visualização do dosya no navegador. Um link só para visualizar recusa bytes de anexo. Sem pré-visualização compatível, o item pode ficar inutilizável para o destinatário.
- Entenda o limite: tirar o botão de download reduz o salvamento comum, mas o que aparece pode ser fotografado, transcrito ou capturado da tela.

## Etapas

1. Abra **Compartilhado**, fique em **Meus** e encontre o link cujos downloads devem parar.
2. Abra os detalhes e confirme que **Downloads** mostra **Permitido**. Copie o nome do alvo, não a URL, como referência.
3. Volte à lista, selecione **Revogar** e confirme o aviso. O token antigo retorna imediatamente **This share link has been revoked** e nunca pode ser restaurado.
4. Abra **Arquivos**, encontre o mesmo arquivo ou pasta e escolha **Compartilhar**.
5. Selecione **Por link** para uma URL pública. Use **Por e-mail** com **Só essas pessoas podem abrir.** marcado se endereços definidos precisarem verificar o acesso.
6. Confira **Validade**, expanda **Opções avançadas** e selecione **Só visualização.** Isso bloqueia downloads comuns de anexo. O diálogo resume imagens como pré-visualizações reduzidas, mas o comportamento dos bytes depende do formato, conforme abaixo.
7. Reaplique a senha, a validade, os destinatários definidos e a escolha de metadados da entrega antiga em **Compartilhado**. Nenhum controle migra automaticamente.
8. Substitua a entrega revogada com **Gerar link** ou **Enviar**, conforme o modo:
   - Em **Por link**, selecione **Gerar link**, copie o endereço em **Link criado**, selecione **Fechar** e abra a cópia em uma janela privativa.
   - Em **Por e-mail**, selecione **Enviar**, anote a contagem enviada e os endereços com falha e deixe o diálogo se redefinir e fechar. Abra **Compartilhado → Meus**, encontre a linha nova e obtenha ali a URL para testar em uma janela privativa com uma caixa convidada. O modo e-mail não mostra um resultado com o link gerado.
9. Confira que um arquivo compatível abre a pré-visualização sem controle de download. Uma pré-visualização permitida só para visualizar ainda ocupa uma vaga configurada de download nos primeiros bytes. Requisições Range daquele arquivo só reutilizam a vaga na mesma sessão assinada de uma hora. Não faça esse teste em um link substituto de vaga única destinado a outra pessoa. Em pastas, navegue na árvore visível e confirme que **Download all** está indisponível.
10. Distribua um link substituto de **Por link** manualmente. Em **Por e-mail**, **Enviar** já enviou os convites. Corrija falhas informadas. Nos dois modos, atualize mensagens, favoritos ou documentos que apontem ao token **Revogado**.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Advanced options de Share para criar um link substituto, com o controle View only abaixo do campo de senha." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>Selecione <strong>View only.</strong> antes de gerar a URL substituta. A configuração pertence ao link novo e não muda um existente. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O endereço original é revogado definitivamente. O substituto abre pré-visualizações compatíveis sem controles de download de arquivo ou ZIP de pasta, aparece como **Downloads: Só leitura** nos detalhes do proprietário e é a única URL enviada para acesso futuro.

## Comportamento esperado para o destinatário

- Um download normal é recusado com **This file is view-only. Downloads are not allowed.**
- Uma requisição de ZIP de pasta é recusada com **This folder is view-only. Downloads are not allowed.**
- Famílias compatíveis de documentos, mídia e imagens ainda abrem na página. JPEG, PNG e HEIC são recodificados como versões derivadas WebP de até 1.600 px no maior lado.
- WebP, AVIF, GIF, SVG, BMP e ICO não têm decodificador no servidor neste fluxo. O navegador recebe seus bytes originais na página. Só visualização não garante que os bytes originais de todo formato de imagem compatível fiquem inacessíveis ao destinatário.
- A navegação de pastas pode continuar com ZIP bloqueado. Abrir uma pré-visualização permitida de um descendente ainda consome uma vaga se houver limite de downloads. Só visualização não contorna o contador.
- Formatos sem pré-visualização compatível não passam a permitir download só porque o destinatário tem a URL.
- Arquivos baixados antes da revogação ficam nos dispositivos dos destinatários. Só visualização não recolhe essas cópias.

O bloqueio configurado no alvo também define o resultado efetivo. Um arquivo com **Só leitura** no espaço de trabalho continua disponível apenas para visualização, mesmo que o link de compartilhamento tenha sido criado sem essa opção. Mudar o alvo ou um ancestral para **bloqueio completo** torna a URL pública indisponível. Nesse caso, a senha de bloqueio do espaço de trabalho não é solicitada ao destinatário.

## Bloqueios e autorizações de desbloqueio

O desbloqueio pessoal de pasta ou arquivo vale para aquele membro com sessão iniciada e não enfraquece o compartilhamento público. Não torna compartilhável um alvo com bloqueio completo, não permite downloads em um link só para visualizar nem reativa um link enquanto o bloqueio configurado persistir.

Mudar o bloqueio configurado é uma ação no espaço de trabalho com consequências mais amplas. Peça ao proprietário autorizado que decida se deve mudar o alvo ou mantenha-o protegido e compartilhe uma cópia adequada.

## Solução de problemas

**A opção de só visualização não aparece.** Expanda **Opções avançadas** no diálogo **Compartilhar** atual. Se não puder criar links, confirme a permissão **Criar links de compartilhamento** da sua função e a política do espaço de trabalho.

**A URL antiga ainda mostra conteúdo em uma aba aberta.** Uma página já renderizada não testa a revogação. Recarregue ou abra a URL exata em uma janela privativa. Novos acessos à API devem ser recusados.

**Um destinatário ainda tem botão de download.** Compare o endereço completo com o substituto em **Compartilhado → Meus**. Confira se os detalhes dizem **Downloads: Só leitura**. Vários links podem apontar ao mesmo alvo. Mudar um não muda os demais.

**O destinatário não consegue pré-visualizar o item.** O link pode estar correto, mas o formato não tem renderizador permitido na página. Em JPEG, PNG e HEIC, arquivos de origem acima de 32 MiB ou que o servidor não decodifica são recusadas, sem voltar ao original. Converta ou forneça uma cópia compatível com pré-visualização se os downloads precisarem continuar desativados.

**Falta o ZIP da pasta, mas as pré-visualizações funcionam.** Isso é esperado em links só para visualizar. Cada primeira sessão lógica de leitura de bytes de uma pré-visualização pode consumir uma vaga configurada. Se não for só para visualizar, confira também a contagem de downloads, a cota de transferência Free e os limites de 10.000 entradas e 5 GiB do ZIP.

## Perguntas frequentes

### Posso reativar downloads na mesma URL?

O fluxo de trabalho web atual não edita esse campo na mesma URL. Revogue e substitua de novo com **Só visualização.** desmarcado. A API autenticada de compartilhamento permite mais atualizações, mas isso não muda os controles web atuais.

### Só visualização impede capturas de tela?

Não. Muda os bytes e os controles servidos pelo dosya. Não impede alguém de capturar conteúdo exibido no dispositivo.

### Uma senha também desativa downloads?

Não. A senha controla a entrada. Selecione **Só visualização.** à parte se o destinatário desbloqueado precisar pré-visualizar sem baixar.

## Guias relacionados

- [Crie e teste um link de compartilhamento](/sharing/create-link)
- [Compartilhe uma pasta com uma URL](/sharing/folder-link)
- [Revogue um link de compartilhamento definitivamente](/sharing/revoke-link)
- [Confira a visão do destinatário em janela privativa](/sharing/share-preflight-private-window)
