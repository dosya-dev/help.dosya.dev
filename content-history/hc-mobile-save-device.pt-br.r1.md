---
{
  "articleId": "hc-mobile-save-device",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salvar um arquivo do dosya no dispositivo",
  "summary": "Salve um arquivo da nuvem do dosya em Fotos, Arquivos, Downloads, uma pasta do Android ou outro provedor, preservando o arquivo e a versão originais na nuvem.",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/download.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/lock.ts e apps/api/src/lib/files/download-grant-core.ts. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "celular salvar dispositivo",
    "ações com arquivos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
Salvar cria no dispositivo uma cópia em texto em claro de um arquivo da nuvem do dosya. O app para celular escolhe o fluxo de destino pelo tipo, sistema operacional e tamanho do arquivo. Não existe uma única pasta Downloads comum a todas as plataformas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="Mapa por plataforma para salvar um arquivo do dosya em Gallery, em uma pasta do Android ou pelo painel de compartilhamento do iOS." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O destino muda para mídias, documentos no Android, documentos no iOS e arquivos no Android acima de 64 MiB. <a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Confira o arquivo e o espaço de trabalho no visualizador do celular. A disponibilidade de salvar depende do estado de bloqueio, não de uma decisão de função em cache. **Só leitura** desativa a ação. Um arquivo com bloqueio completo exige um token de desbloqueio válido.
- Após o toque, o servidor ainda exige acesso ao arquivo, participação no espaço e respeito à pasta de acesso restrito e, depois, a permissão `download_files` da função. A recusa por função aparece como **You don't have download permission**, mesmo com o controle disponível.
- Confira se há armazenamento livre para o cache temporário ou mantido pelo app e para a cópia exportada.
- O destino fica fora da proteção do dosya. Outros apps, backups do dispositivo, sincronização da galeria ou o provedor de nuvem escolhido podem ter acesso conforme as configurações desse destino.

## Etapas

1. Abra o arquivo e toque em **Baixar** na linha de ações. Nos tipos de arquivo cuja ação principal é salvar, o botão preenchido inicia o mesmo fluxo de trabalho.
2. Aguarde a ação mudar de **Preparando** e **Baixando** para **Salvando**.
3. Conclua a etapa do sistema operacional exibida durante **Salvando**:
   - Para uma imagem ou vídeo, permita o acesso à biblioteca de fotos. O dosya grava o item em Fotos ou Galeria do celular.
   - Para outro arquivo no Android de até 64 MiB, selecione uma pasta no seletor do sistema. O dosya cria ali um arquivo com nome e tipo MIME originais.
   - Para um arquivo que não é mídia no iOS, escolha **Save to Files** ou outro destino no painel de compartilhamento.
   - Para um arquivo que não é mídia no Android com mais de 64 MiB, escolha um destino no painel de compartilhamento para salvar com transmissão em fluxo. A gravação direta em pasta no Android usa base64 na memória e é evitada acima desse limite.
4. Leia **Salvo na sua galeria**, **Salvo no seu celular** ou a solicitação de destino e abra a cópia externa no app ou pasta escolhido.
5. Se o conteúdo for sensível, remova a cópia do destino quando não precisar mais dela. Excluir o item na nuvem depois não remove cópias exportadas.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões dos clientes dosya para iPhone e Android representando os dois fluxos nativos de destino do salvamento." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Use o destino indicado na solicitação do sistema. Os controles não são necessariamente iguais no iOS e no Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

**Salvo na sua galeria** significa que a foto ou o vídeo entrou na biblioteca de mídia. **Salvo no seu celular** confirma a gravação em pasta no Android. **Escolha onde salvar** e **É grande demais para salvar diretamente. Escolha onde colocá-lo.** significam que ainda falta escolher o destino no painel do sistema. Em todos os casos, o original na nuvem do dosya fica inalterado.

## Solução de problemas

**O controle de salvar está indisponível.** O arquivo está em **Só leitura** ou tem **bloqueio completo** ainda não desbloqueado no visualizador atual. A permissão da função não define se o botão aparece. Se pressioná-lo retornar **You don't have download permission**, peça ao proprietário do espaço de trabalho ou a quem gerencia funções para conceder `download_files`. As permissões do dispositivo não mudam essa decisão do servidor.

**A permissão da galeria foi negada.** O dosya informa “O dosya precisa de permissão para adicionar fotos à sua galeria.” Permita adicionar à biblioteca nas configurações do celular, reabra o arquivo e tente novamente.

**O Android mostra “Sem pasta escolhida.”** O seletor foi fechado ou o acesso não foi permitido. Reinicie o salvamento e escolha uma pasta gravável, como Downloads, um cartão SD ou um provedor compatível.

**Você vê “Compartilhamento indisponível neste aparelho”.** O fluxo de arquivos que não são mídia no iOS ou de arquivos grandes no Android não consegue abrir um destino de compartilhamento. Atualize o sistema/app ou salve em outro dispositivo compatível.

**O arquivo exportado não se atualiza depois.** Ele é uma cópia independente. Salvar uma versão mais recente do dosya cria outra cópia no dispositivo. O arquivo externo existente não é sincronizado.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Permissões no celular](/account/mobile-permissions)
