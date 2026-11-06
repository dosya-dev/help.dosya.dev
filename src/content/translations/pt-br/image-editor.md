---
{
  "articleId": "hc-image-editor",
  "locale": "pt-br",
  "revision": 1,
  "title": "Edite uma imagem no app web",
  "summary": "Abra o editor pela prévia do dosya, recorte ou anote a imagem, salve uma nova versão e resolva falhas ao carregar ou salvar.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código em 2026-10-15: apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, fluxo de sessão de envio e src/pages/image-editor.astro. O editor não foi usado em arquivos de produção.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "editor de imagens online",
    "editar imagem no armazenamento em nuvem",
    "recortar imagem online",
    "anotar imagem",
    "histórico de versões de imagem",
    "editor de fotos no navegador"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
O dosya permite editar imagens compatíveis na prévia web sem baixar e reenviar o arquivo. O editor oferece recorte, rotação, redimensionamento, anotações, desenho, filtros, ajustes, adesivos e molduras. Ao salvar com sucesso, o resultado é enviado como uma **nova versão do mesmo arquivo**.

A prévia web oferece **Editar** para arquivos com extensão PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC e HEIF. A decodificação ainda depende do navegador e dos bytes do arquivo. TIFF e DNG não abrem por esse caminho do editor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Fluxo de edição de imagens na web, da abertura da prévia do arquivo à conferência da versão recém-salva no painel de detalhes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o nome do arquivo, faça uma alteração visual limitada e verifique a nova versão antes de compartilhar ou excluir revisões anteriores. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passo a passo: edite e salve uma imagem

1. Abra **Arquivos**, escolha o espaço de trabalho e a pasta desejados e selecione a imagem para abrir o visualizador.
2. Confira o nome completo e a versão atual no visualizador antes de escolher **Editar** na barra superior.
3. Aguarde o editor carregar o arquivo na sobreposição e use o controle de recorte, rotação, anotação, filtro, ajuste, adesivo ou moldura desejado.
4. Confira a prévia da imagem inteira com o zoom adequado e desfaça alterações acidentais antes de processá-la.
5. Use uma vez a ação de salvar ou processar do editor e aguarde **Salvo — Imagem salva como nova versão.**
6. Abra a aba **Versões** do painel de detalhes, selecione a entrada mais recente e compare-a com a versão anterior antes de distribuir o arquivo editado.

## Salvamento e retenção

Ao salvar, uma sessão de envio é criada para o ID do arquivo existente e os bytes da imagem renderizada são enviados como outra versão. O nome continua no mesmo registro de arquivo. Assim, links e localização no espaço de trabalho continuam apontando para esse arquivo enquanto a prévia mais recente muda.

Salvar não apaga os bytes anteriores imediatamente. Use **Versões** para conferir ou restaurar uma entrada anterior. A retenção segue a política de versões da conta: por padrão, as dez versões mais recentes são mantidas. O Free mantém o histórico por sete dias, e a política atual dos planos pagos não tem limite de tempo. Os limites de armazenamento e envio ainda se aplicam aos bytes recém-renderizados.

Fechar o editor pelo X antes de processar descarta as alterações não salvas. Se a edição for importante, salve antes de fechar ou copie as configurações desejadas para algum lugar onde possa reproduzi-las.

## Soluções para mensagens específicas

**Editor indisponível — Editor de imagens indisponível.** Atualize a página uma vez e reabra o arquivo. Se os detalhes mencionarem falha ao carregar ou status HTTP, guarde-os para o suporte. Confira se a extensão é compatível e se a conta atual pode ler o original.

**Erro ao enviar. — Não foi possível iniciar o envio**. A imagem renderizada não começou a ser salva. Confira a permissão de envio, o armazenamento disponível, a política do espaço de trabalho e bloqueios do arquivo antes de repetir.

**Não foi possível salvar — Erro ao salvar**. Mantenha o editor aberto, se possível, confira a conexão e a margem disponível no armazenamento e só tente de novo após confirmar que nenhuma nova versão apareceu. Repetir um salvamento concluído pode criar outra versão.

**A nova prévia parece igual.** Abra **Versões** e compare o número da versão. Atualize o visualizador se a nova entrada existir, mas os pixels em cache ainda aparecerem.

## Resultado esperado

Os pixels editados aparecem na prévia mais recente, a seção Versões contém uma entrada de número maior e a imagem anterior segue disponível para comparação ou restauração enquanto a retenção permitir.

## Perguntas frequentes

### A edição cria um arquivo separado?

Não. A imagem processada vira uma nova versão do arquivo existente. Primeiro faça uma cópia se precisar de dois arquivos com nomes independentes.

### Posso restaurar a imagem original?

Sim, enquanto a versão estiver dentro da política de retenção da conta. Confira a revisão específica em Versões antes de restaurá-la.

## Guias relacionados

- [Use os controles de imagem, áudio e vídeo](/files/media-preview-controls)
- [Use o histórico de versões e restaure uma versão anterior](/files/version-history)
- [Resolva falhas ao carregar uma prévia de imagem](/files/preview-image-load-failure)
- [Abra a busca global com Command-K ou Ctrl-K](/files/search-with-command-k)

