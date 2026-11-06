---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ampliar o acesso limitado às fotos para backup no celular",
  "summary": "Permita que o dosya copie mais fotos do iPhone ao alterar o acesso limitado à biblioteca. Depois, faça uma nova varredura do escopo escolhido para backup na nuvem e confira um item recém-liberado.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual do produto em 2026-10-14: detecção da permissão de fotos, item de aviso de acesso limitado, abertura das configurações do aparelho, recontagem da biblioteca e varredura de backup. Texto visual e repetido revisado com as instruções existentes deste guia e o tema da captura de tela. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto nem imagem foi alterado.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "backup com acesso limitado às fotos",
    "permissão para backup de fotos do iPhone",
    "backup de fotos na nuvem",
    "permitir todas as fotos no dosya",
    "fotos ausentes no backup do celular"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
Com acesso limitado às fotos no iPhone, o dosya só varre e copia as fotos e os vídeos que o sistema libera para o app. A página Backup mostra **Acesso limitado às fotos** e a explicação **Only selected photos back up**. Ampliar a permissão, por si só, não envia nada. Isso permite que a próxima varredura veja mais mídias elegíveis.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Fluxo para ampliar o acesso limitado às fotos no backup: abra a permissão Photos. Permita toda a biblioteca se quiser que os filtros de backup do dosya definam o escopo, ou atualize a seleção limitada para incluir só as fotos desejadas. Abra Files no espaço de trabalho ativo e confira a cópia na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: abra o aviso de permissão, altere a configuração do celular, volte ao dosya, faça outra varredura e confira o resultado. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confirme o espaço de trabalho ativo do dosya no cabeçalho da aba **Backup**.
- Escolha uma foto não confidencial que esteja fora da seleção permitida.
- Confira **Conteúdo do backup**. Os filtros de pastas do aparelho, tipo de mídia, data e tamanho de arquivo continuam valendo após ampliar a permissão.
- Mantenha o celular conectado à internet e use um espaço de trabalho com armazenamento suficiente na nuvem para o item de teste.

## Passos: ampliar o acesso às fotos

1. Abra o dosya e selecione **Backup**.
2. Toque no item **Acesso limitado às fotos** da lista de avisos. O dosya abre as configurações do sistema para o app.
3. Abra a permissão de fotos. Permita acesso a toda a biblioteca se quiser que os filtros de backup selecionados no dosya definam o escopo. Ou altere a seleção limitada para adicionar só as fotos desejadas.
4. Volte ao dosya e reabra **Backup**. A página verifica o acesso às fotos sempre que você volta a ela.
5. Confira o total coberto. Ele pode aumentar porque o app agora consegue contar itens recém-disponíveis.
6. Toque no botão de backup para varrer de novo.
7. Acompanhe o estado da foto de teste selecionada mudar para pendente ou em envio. Espere que apareça em **Com backup**.
8. Abra **Arquivos** no espaço de trabalho ativo e confira a cópia na nuvem.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de disponibilidade móvel do dosya sobre backup automático de fotos em resolução máxima." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A permissão de fotos controla o que o app para celular pode ver. Os filtros do dosya definem quais itens visíveis entram no escopo do backup. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O aviso de acesso limitado some após a liberação do acesso total. Se o acesso continuar limitado, os itens recém-selecionados passam a ficar visíveis. O total coberto reflete a biblioteca acessível com os filtros aplicados. A foto de teste fica disponível no espaço de trabalho desejado do dosya.

## Limites e detalhes importantes

- Liberar acesso total não substitui as configurações de **Pastas do aparelho**, **Fotos**, **Vídeos**, **A partir de** ou **Ignorar arquivos grandes**.
- As cópias já enviadas à nuvem ficam no dosya quando a permissão do celular muda.
- Remover o acesso às fotos impede novas varreduras, mas não exclui arquivos já salvos no espaço de trabalho.
- Um escopo de permissão maior pode aumentar bastante a contagem de pendentes na próxima varredura.

## Solução de problemas

**O aviso continua após alterar a configuração.** Saia da aba Backup, abra-a de novo e confirme que o sistema salvou a permissão para o dosya. Reinicie o app se a volta da tela de configurações do sistema não tiver ocorrido corretamente.

**Uma foto recém-liberada ainda não aparece.** Confira os filtros de pastas do aparelho, tipo de mídia, data e tamanho no dosya. A foto precisa ser permitida tanto pela permissão do celular quanto pelos filtros de backup.

**O item aparece, mas não é enviado.** Veja no status do Backup as pausas por Wi-Fi, carregamento, armazenamento, participação no espaço ou permissão de envio. Depois, tente de novo uma vez.

## Guias relacionados

- [Tentar de novo os itens de backup com falha](/files/mobile-backup-retry-failed)
- [Resolver problemas de backup em segundo plano](/troubleshooting/mobile-background-backup)
