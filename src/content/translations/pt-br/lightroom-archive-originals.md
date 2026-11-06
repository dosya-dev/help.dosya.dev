---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "pt-br",
  "revision": 1,
  "title": "Arquive originais do Lightroom no dosya",
  "summary": "Arquive originais do Lightroom e arquivos auxiliares XMP idênticos byte a byte em pastas espelhadas do dosya, validando duplicados e retomando envios de arquivos grandes.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14. Nenhum original de produção foi enviado. Afirmações conferidas em apps/lightroom/README.md, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua, apps/lightroom/tests/archive_test.lua, apps/lightroom/tests/upload_test.lua e apps/lightroom/tests/final_fix_test.lua. As figuras explicam o fluxo verificado sem mostrar arquivos de clientes.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom arquivar originais",
    "Lightroom exportação e arquivamento",
    "arquivamento de arquivos originais",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
O serviço de exportação **dosya Archive (originals)** lê cada arquivo de origem diretamente do disco e salva os mesmos bytes no dosya. Renderização, edições do catálogo, predefinições de nomes, nitidez, marcas-d’água e configurações de exportação de metadados do Lightroom não reescrevem essa cópia.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Fluxo de arquivamento de originais: das configurações Export do Lightroom às pastas espelhadas do dosya, verificação de duplicados e contagens finais." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Escolha o serviço de originais, confirme o destino e as regras para ignorar arquivos. Use as contagens finais para conferir cada arquivo de origem selecionado. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- É necessário usar o Lightroom Classic 10 ou mais recente. A extensão é gratuita e usa o armazenamento incluído no plano da conta conectada ao dosya.
- Conecte a conta em **File → Plug-in Manager → dosya.dev**. A aprovação exige um membro sem restrição a uma pasta no espaço de trabalho, com `upload_files`, `create_folders` e `create_share_links`. O Lightroom recebe uma chave de acesso total fixada àquele espaço de trabalho.
- Mantenha um backup independente até conferir os arquivos arquivados. A operação nunca move nem exclui originais locais, mas é um fluxo de envio, não um teste de restauração.

Testes automatizados em Lua e testes de ponta a ponta com a API real verificam o mecanismo de arquivamento. O projeto informa que a extensão ainda não foi testada dentro do Lightroom. Comece com uma pequena seleção descartável e confira os bytes armazenados.

## Etapas

1. Selecione as fotos para arquivar e abra **Export** no Lightroom.
2. Em **Export To**, escolha **dosya Archive (originals)**. O serviço aceita o formato original e vídeos. As seções de renderização e transformação de arquivos ficam ocultas.
3. Em **dosya archive**, defina **Folder in dosya**. Se ficar vazio, o destino será `Lightroom Originals`.
4. Mantenha **Include XMP sidecar files** ativo quando as edições do catálogo forem gravadas em arquivos auxiliares XMP. O original é idêntico byte a byte e não contém edições existentes só no catálogo.
5. Mantenha **Skip files already in dosya (same name and size)** ativo para repetir exportações. Os originais são ignorados quando o nome e o tamanho em bytes coincidem. Arquivos auxiliares XMP só são ignorados quando o tamanho e a soma de verificação SHA-256 do conteúdo coincidem.
6. Inicie **Export** e mantenha o Lightroom aberto. O destino espelha a origem abaixo da raiz escolhida, a partir da pasta de nível superior do catálogo. Exemplo: `Lightroom Originals/Photos/2026/Wedding`.
7. Leia a caixa final **dosya archive**: `Archived X files, skipped Y already in dosya, failed Z.` Ela informa separadamente cópias virtuais ignoradas, fotos sem tentativa, erros agrupados e **Your local files were not changed.**
8. Abra o destino no dosya e compare nomes e tamanhos em bytes com os originais locais. Uma cópia virtual é ignorada por compartilhar o arquivo de origem da foto principal.

O limite normal de envio em uma requisição é 50 MiB. Acima de 1 MiB, a requisição transmite o arquivo do disco em blocos de 1 MiB. Até 1 MiB, o corpo fica em memória. Se o servidor recusar o fluxo com HTTP `411`, a sessão atual do Lightroom passa a enviar corpos em memória até 8 MiB e arquivos maiores em várias partes retomáveis. Acima do limite ativo, a sessão de envio em várias partes é mantida por até 23 horas de inatividade. Uma nova tentativa consulta as partes recebidas, envia só as ausentes e confere a contagem final de bytes.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Visão geral da integração com o Lightroom, distinguindo o serviço de arquivamento de originais da publicação de galerias." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use o exportador dedicado a originais para arquivar os bytes. O serviço de publicação `dosya.dev` renderiza cópias para galerias com configurações de saída separadas. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada arquivo de origem enviado com sucesso aparece no caminho espelhado do dosya com o nome original e o tamanho exato em bytes. Arquivos auxiliares XMP opcionais ficam ao lado dos originais. Exportações repetidas ignoram duplicados confirmados e o Lightroom mantém os arquivos locais onde estavam.

## Recupere após interrupções ou erros

- **Connect your dosya account in File > Plug-in Manager.** Reconecte, selecione o mesmo espaço de trabalho e exporte novamente.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Monte de novo a unidade de origem ou restaure o acesso ao arquivo. A extensão não envia uma substituição vazia ou parcial.
- Um espaço de trabalho cheio interrompe o lote. Libere espaço ou aumente a alocação de armazenamento e exporte a seleção novamente. Arquivos concluídos podem ser ignorados por nome e tamanho.
- Após cinco novas tentativas por envio com falha de rede, três fotos consecutivas afetadas geram **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** A próxima exportação pode retomar uma sessão elegível de arquivo grande.
- Um conflito de nome com um arquivo que sua conta não pode ver gera a mensagem `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` Peça a um administrador do espaço de trabalho que resolva o arquivo. O arquivamento não inventa um sufixo.
- Fechar o Lightroom interrompe os envios em andamento. Reabra o catálogo e repita **Export**. Os originais locais não mudam, duplicados concluídos podem ser ignorados e partes ausentes podem ser retomadas.

## Guias relacionados

- [Configure a publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Retome um envio interrompido](/uploading/progress-and-states)
