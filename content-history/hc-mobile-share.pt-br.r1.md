---
{
  "articleId": "hc-mobile-share",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe um arquivo dosya pelo celular",
  "summary": "Crie um link dosya protegido no iPhone ou Android, confirme suas configurações ativas e envie a URL a outro app pelo painel de compartilhamento do sistema.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código verificado localmente em 2026-10-14 com base em apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts e apps/api/src/lib/share/create.ts. Status em produção: nenhum link ativo foi criado ou enviado.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "compartilhar pelo celular",
    "link de compartilhamento no celular",
    "enviar arquivo pelo celular",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
O app dosya para iPhone e Android cria primeiro a URL com controle de acesso. O botão final **Compartilhar** entrega essa URL ao painel de compartilhamento do sistema do celular. Mensagens, Mail ou outro app escolhido recebe um link, não uma segunda cópia do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Sequência no celular: do controle Share do arquivo dosya à escolha das regras do link e ao painel de compartilhamento do sistema no iPhone ou Android." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crie a URL com regras no dosya antes de escolher a conversa ou o app que vai enviá-la. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos e opções

Sua função no espaço de trabalho precisa de **Criar links de compartilhamento**, e o arquivo deve estar na parte à qual ela tem acesso. Um administrador pode desativar links, exigir senha de oito caracteres ou mais ou impor duração máxima. Criadores Free podem ter cinco links ativos. Se a duração solicitada for maior, ela é reduzida a sete dias.

A aba **Obter link** no celular oferece **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Escolher data** e **Nunca**. O padrão do espaço de trabalho pré-seleciona a duração. Sem ele, o app começa em sete dias. O máximo do espaço de trabalho ou do plano gratuito pode antecipar a validade salva em relação à solicitada.

As opções incluem **Proteger com senha**, **Só visualização, sem downloads**, **Remover metadados das fotos** e **Limite de baixar**. O limite precisa ser um inteiro de ao menos 1. Só visualização oculta o controle de download e fornece pré-visualizações de imagens reduzidas. O conteúdo visível na tela ainda pode ser capturado.

## Etapas

1. Abra no app dosya para celular o arquivo ou a pasta que deseja e toque em **Compartilhar**.
2. Deixe **Obter link** selecionado. Use **Enviar por e-mail** só se quiser que o próprio dosya envie e-mails aos destinatários.
3. Em **Expira**, escolha uma opção predefinida, **Escolher data** ou **Nunca**. Confira o padrão exibido do espaço de trabalho antes de mudar.
4. Ative a proteção adequada. Se **Proteger com senha** estiver ativo, digite ao menos oito caracteres. Para **Limite de baixar**, digite um inteiro de 1 ou mais.
5. Toque em **Criar link**. Aguarde **Link ativo**, que resume a validade, a senha, a opção só para visualizar e o tratamento de metadados.
6. Use **Copiar** para colar o endereço, leia o QR code exibido para entregar pessoalmente ou toque em **Compartilhar** para abrir o painel de compartilhamento do iOS ou Android.
7. Escolha ali o app e o destinatário. Cancelar o painel deixa o link dosya ativo, mesmo sem enviar mensagem.
8. Toque em **Fechar** depois que o app de destino aceitar a URL.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Tela de disponibilidade móvel do dosya com opções separadas para baixar os apps de iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O mesmo fluxo de trabalho de link no app está disponível nos clientes publicados de iPhone e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se a criação for recusada

- **Digite uma senha ou desative a proteção por senha.** aparece se a proteção estiver ativa com valor vazio. Um valor curto retorna **A senha precisa ter pelo menos 8 caracteres.**
- **O limite de downloads deve ser um número inteiro de pelo menos 1.** rejeita zero, decimais e texto não numérico.
- **Escolha uma data de expiração para o link ou uma das opções predefinidas.** indica que a opção de calendário não tem data salva.
- **Share links are disabled for this workspace** exige que um administrador mude a política de compartilhamento do espaço de trabalho.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** indica que a criação parou antes de abrir o painel de compartilhamento do sistema.

## Resultado esperado

O dosya mostra **Link ativo**, e o app de destino recebe a mesma URL exibida junto ao QR code. O destinatário só tem o acesso permitido pelas configurações salvas de validade, senha, download e metadados.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Adicione uma senha](/sharing/password-link)
- [Resolva problemas de links indisponíveis](/sharing/unavailable-link)
