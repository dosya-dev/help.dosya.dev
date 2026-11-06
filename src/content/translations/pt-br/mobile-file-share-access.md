---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhar um arquivo no celular com o acesso correto",
  "summary": "Crie um compartilhamento no celular com validade, destinatários, senha, só visualização, metadados e limite de downloads adequados. Depois, confira o link ativo.",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/payload.ts, apps/mobile/src/share/api.ts, apps/mobile/src/lib/validationPolicy.generated.ts, apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx, apps/mobile/app/shares/index.tsx, apps/mobile/app/shares/[id].tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "acesso ao compartilhar arquivo no celular",
    "detalhes de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
No celular, há dois modos de entrega: **Obter link** cria uma URL para copiar ou passar a outro app. Já **Enviar por e-mail** permite limitar o acesso a destinatários específicos, que confirmam o endereço com um código de uso único.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="Fluxo de compartilhamento no celular: link ou e-mail, controles de acesso, criação do link, conferência do registro no servidor em Shares e teste do destinatário sem entrar na conta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compartilhamento no celular: escolha link ou e-mail, ajuste os controles de acesso, crie o compartilhamento, confira seu registro no servidor em **Shares** e teste a experiência do destinatário. <a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A validade padrão vem do espaço de trabalho, se configurada. Caso contrário, é de 7 dias. As opções são **1 hora**, **24 horas**, **7 dias**, **30 dias**, **90 dias**, **Escolher data** e **Nunca**.

## Etapas

1. Abra o arquivo, toque em **Link** e selecione **Obter link** ou **Enviar por e-mail**.
2. Defina **Expira**. Escolha uma data personalizada antes de concluir. A validade máxima é de 3.650 dias.
3. Para enviar por e-mail, adicione todos os destinatários e ative **Só estas pessoas podem abrir** se quiser impedir que encaminhar o link dê acesso.
4. Conforme necessário, ajuste **Proteger com senha**, **Só visualização, sem downloads**, **Remover metadados das fotos** e um número inteiro em **Limite de baixar**.
5. Crie ou envie o compartilhamento. Resolva o problema indicado pela mensagem exata de validação sem enfraquecer um controle por engano.
6. Copie a URL em **Link ativo**. Abra **Ajustes** → **Compartilhamentos**, escolha o novo link, confira as configurações no servidor e teste sem entrar na conta.

### O que cada controle garante

A senha deve ter pelo menos 8 caracteres. **Só visualização, sem downloads** remove o botão de baixar e exibe imagens em prévias reduzidas, mas tudo que aparece ainda pode ser capturado em tela. Com o modo só visualização ativo, o campo de limite de downloads fica oculto, pois nenhum download é permitido.

**Remover metadados das fotos** retira informações EXIF, XMP e IPTC, como localização, câmera e horário da captura, das fotos entregues pelo link. O original armazenado não muda. O limite de downloads deve ser um número inteiro de pelo menos 1 e faz o link deixar de funcionar após esse número de downloads.

A restrição de destinatários só existe no envio por e-mail. Sem ela, qualquer pessoa que obtiver a URL pode abri-la. Compartilhamentos de pastas também avisam quantos itens ocultos ou bloqueados ficam fora do link.

### Mensagens exatas de validação

A tela pode mostrar **Escolha uma data de expiração para o link ou uma das opções predefinidas.**, **O limite de downloads deve ser um número inteiro de pelo menos 1.**, **Digite uma senha ou desative a proteção por senha.**, **Adicione pelo menos um endereço de e-mail.** ou indicar um e-mail inválido. A política do espaço de trabalho ainda pode exigir senha ou reduzir a validade. A frase abaixo de **Link ativo** usa os rótulos do seletor local. A resposta de criação traz a URL, mas não um `expires_at` oficial. Por isso, uma data personalizada pode aparecer apenas como **Expira**, e uma opção limitada pela política ainda pode mostrar o rótulo solicitado. Consulte os detalhes do link em **Shares** para conferir o resultado real no servidor.

## Resultado esperado

O novo link aparece em **Shares** com a validade e as regras de acesso retornadas pelo servidor. O teste do destinatário sem entrar na conta respeita essas regras. O arquivo original na nuvem não muda.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar um arquivo no celular](/files/mobile-download-file)
