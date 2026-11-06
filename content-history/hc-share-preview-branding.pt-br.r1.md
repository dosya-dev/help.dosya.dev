---
{
  "articleId": "hc-share-preview-branding",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja a pré-visualização da identidade visual do espaço de trabalho",
  "summary": "Compare as páginas para computador e celular, a visualização bloqueada e o modelo real de e-mail antes de salvar a identidade visual do espaço de trabalho para os destinatários.",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Conferido na implementação local da pré-visualização e nos testes dos endpoints: apps/web/src/pages/settings/branding.tsx, apps/web/src/pages/settings/branding-share-preview.tsx, apps/web/src/pages/settings/branding.test.tsx, apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts e apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts. A pré-visualização publicada em produção não foi testada.",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "pré-visualização da identidade visual",
    "pré-visualização da página de compartilhamento",
    "logotipo do espaço de trabalho",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
A pré-visualização da identidade visual mostra a apresentação ao destinatário sem criar um compartilhamento, enviar e-mail nem mudar acessos. Membros com **access_settings** podem abrir a simulação local de **Página de compartilhamento** mesmo com a página só para leitura. Editores elegíveis também podem ver alterações não salvas e solicitar a visualização **E-mail** gerada no servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da pré-visualização da identidade visual com abas Share page e Email, larguras Desktop e Phone e estado de teste Password protected." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use cada aba e largura da pré-visualização para conferir o rascunho atual. Salve antes de comparar com um compartilhamento aberto sem sessão iniciada. <a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app web dosya, abra **Configurações do espaço → Identidade visual**. É preciso ser membro do espaço de trabalho e ter **access_settings** para carregar a página. O botão **Ver** continua disponível quando `can_edit` é falso, inclusive com plano vencido, revogação administrativa ou função sem **manage_branding**. Nesses casos, os controles só para leitura mostram os valores armazenados.
2. Se puder editar, preencha **Nome da marca**, escolha os seis dígitos de **Cor da marca**, envie o logotipo se necessário e defina **Identidade visual na página de compartilhamento**, **Identidade visual no e-mail** e **Ocultar o botão Salvar no dosya**. Quem só pode ler vê o estado salvo do formulário. Com nome vazio, o exemplo usa a apresentação do dosya, pois a identidade visual incompleta não seria aplicada aos destinatários reais.
3. Selecione **Ver** no painel **Prévia**. O diálogo tem o título **O que os destinatários veem** e explica: **Arquivo e remetente de exemplo. Alterações não salvas aparecem aqui. Os destinatários só as veem depois que você salva.**
4. Escolha **Página de compartilhamento** e alterne entre **App para computador** e **Celular**. Celular define a página simulada com 390 pixels. Confira o arquivo `Q4-report.pdf`, seu tamanho de 2,4 MB e tipo PDF, o nome do remetente, **Download**, **Copiar link** e, se não estiver oculto, **Salvar no dosya**. A simulação usa de propósito o escopo de tokens escuros da página do destinatário nos dois temas do app. Use os controles de largura, sem esperar versões clara e escura distintas para o compartilhamento.
5. Ative **Protegido por senha**. O exemplo bloqueado deve mostrar **Este arquivo é protegido por senha**, um campo de senha, **Destravar** e **Não é preciso ter conta.** Antes de desbloquear, o nome, o tamanho e o remetente do arquivo ficam ocultos, mas os elementos permitidos da marca continuam visíveis. Desative a opção para voltar ao exemplo aberto.
6. Selecione **E-mail**. Diferente da simulação local, essa aba envia o rascunho ao servidor e exige **access_settings**, **manage_branding**, direitos de uso de identidade visual em um plano pago e um espaço de trabalho sem revogação. Uma requisição inelegível informa **Branding is available on paid plans.**. Com a revogação do espaço de trabalho, aparece **Branding has been disabled for this workspace. Contact support.**. Sem permissão de edição, aparece **You do not have permission to change branding**. A requisição aguarda 400 ms após a última mudança no rascunho. Durante ela, o painel mostra **Gerando o e-mail…**. Se a geração falhar, mostra **Não foi possível gerar a prévia do e-mail.**
7. Confira o cabeçalho, o logotipo e o nome do espaço de trabalho no e-mail. A cor da marca não se aplica ao e-mail, e o exemplo continua em preto e branco. O endereço do remetente continua `noreply@dosya.dev`. A pré-visualização não envia a mensagem de exemplo.
8. Feche o diálogo, corrija nomes cortados, cor de destaque com pouco contraste ou logotipo inadequado e reabra **Ver**. Quando o resultado estiver adequado, escolha **Salvar identidade visual** na página de configurações. Enviar ou remover o logotipo já teve efeito. O nome, a cor e as opções precisam desse salvamento.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Tela de políticas do espaço de trabalho ao lado da prévia de identidade visual para confirmar que a segurança do destinatário segue configurada." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira a política de acesso à parte. A pré-visualização demonstra a apresentação, sem aplicar as regras de senha, destinatário, validade ou download. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que a pré-visualização não comprova

O exemplo da página de compartilhamento reproduz a tela do destinatário localmente no navegador. Já o painel de e-mail vem do gerador de modelos do servidor e se limita a editores autorizados. Nenhum dos painéis cria registros de acesso, envia e-mail, grava configurações de identidade visual, valida um token real de link ou confirma a entrega em uma caixa de e-mail. A pré-visualização também não mostra como um nome de arquivo real muito longo caberia na tela, pois usa valores de exemplo fixos.

## Confira depois de salvar

Crie ou reutilize um link ativo sem conteúdo confidencial e abra-o sem sessão iniciada. Compare o nome do espaço de trabalho, o logotipo, a cor de destaque, os botões e o estado bloqueado com o rascunho. Se a identidade visual do e-mail for importante, envie esse compartilhamento de teste a um endereço seu e confira o cabeçalho recebido, o nome do remetente e o endereço `noreply@dosya.dev`. Essa comparação real comprova que as configurações salvas, os direitos de uso e a entrega ao destinatário correspondem.

## Resultado esperado

As duas abas mostram o rascunho atual sem enviar conteúdo nem alterar o espaço de trabalho. Depois de **Salvar identidade visual**, as páginas e os e-mails elegíveis dos destinatários usam esse rascunho, enquanto as proteções de acesso continuam funcionando de forma independente.

## Guias relacionados

- [Personalize a identidade visual da página de compartilhamento](/sharing/custom-branding)
- [Crie um link de compartilhamento](/sharing/create-link)
- [Veja as estatísticas do link](/sharing/analytics)
