---
{
  "articleId": "hc-preview-files",
  "locale": "pt-br",
  "revision": 2,
  "title": "Ver prévias de arquivos sem baixar",
  "summary": "Abra imagens, PDFs, mídia, documentos, textos, livros e arquivos compactados compatíveis no navegador e use a alternativa segura quando o formato não permitir prévia.",
  "category": "files",
  "articleSlug": "preview-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Visualizador atual de Arquivos em inglês e código-fonte web/API atual verificados em 2026-10-14. Capturas usam espaço de trabalho local isolado de proprietário, dados controlados da API atual e arquivos fictícios. A revisão confirmou visualizador de imagens, painel de detalhes e versões, navegação seguinte/anterior, mensagem de formato incompatível, alternativas Open as text e Download, erro de codec de vídeo no navegador, limites de texto e conversão Office, leitor de PDF e caminhos de arquivos compactados. Não foram testados serviços de conversão em produção, todos os codecs de navegador nem todos os casos extremos de arquivos compactados. Adicionado mapa da interface específico da tarefa, derivado dos controles verificados. Adição de calendário revisada no código em 2026-11-08: apps/web/src/components/file-viewer.tsx, apps/web/src/components/calendar-viewer.tsx e apps/web/src/lib/calendar-read.ts. O calendário não foi testado no navegador nem em aparelho físico.",
  "related": [
    "hc-search-files",
    "hc-download-files",
    "hc-version-history",
    "hc-contact-support",
    "hc-preview-calendar"
  ],
  "keywords": [
    "prévia de arquivo",
    "visualizador de arquivos",
    "prévia de PDF",
    "prévia de imagem",
    "prévia de vídeo",
    "prévia de áudio",
    "prévia de arquivo compactado",
    "arquivo incompatível",
    "abrir como texto"
  ],
  "sourceRevision": 3,
  "sourceHash": "3f1f630dc90d9cbd35cb2ce9c06796c078d3e979248a65f4082fa91897ffebe4"
}
---
Abra **Arquivos** no espaço de trabalho desejado. Escolha o nome de um arquivo ou abra seu menu e escolha **Ver**. O dosya abre o arquivo em uma sobreposição se houver visualizador no navegador. O arquivo fica no espaço de trabalho. Abrir a prévia não cria um download nem altera o arquivo armazenado.

<figure class="help-screenshot"><a href="/screenshots/file-preview-controls-map-2026-10-14.webp"><img src="/screenshots/file-preview-controls-map-2026-10-14.webp" alt="Mapa de quatro passos com área do visualizador de arquivos, painel de detalhes, navegação e alternativa de download." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: abra o visualizador, use os controles do formato, confira os detalhes e baixe só quando necessário. <a href="/screenshots/file-preview-controls-map-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Confirme o espaço de trabalho ativo e encontre um arquivo de exemplo inofensivo.
- Confira se sua função permite acessar o arquivo e sua pasta. Um bloqueio completo pode exigir a senha antes de abrir o visualizador.
- Aguarde um pouco a preparação da primeira prévia. Visualizadores de PDF e Office podem carregar código extra ou converter um documento antes de exibi-lo.
- Tenha **Baixar** como alternativa para formatos ou codecs que o navegador não consegue exibir.
- Trate a prévia como uma visualização para leitura. Ela não comprova que todos os recursos do app original do arquivo estão representados.

## Passos: abrir uma prévia e navegar

1. Abra **Arquivos** e localize o arquivo.
2. Escolha o nome do arquivo ou abra seu menu e escolha **Ver**.
3. Inspecione o arquivo na área central. Use o painel **Detalhes** à direita para conferir o tamanho, o tipo, a região, o autor do envio, as datas, a origem e as contagens de links de compartilhamento e comentários.
4. Use as setas esquerda e direita para percorrer os arquivos da lista atual. A faixa de miniaturas na parte inferior segue a mesma sequência.
5. Para imagens, use o zoom no cabeçalho. Para vídeo ou áudio, use os controles de mídia. Visualizadores de PDF, arquivos compactados, livros, CSV, Markdown e texto têm controles próprios de cada formato.
6. Escolha o ícone de download quando precisar dos bytes originais em um app local.
7. Escolha **×** ou pressione Escape para fechar o visualizador.

<figure class="help-screenshot">
  <a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador do dosya no navegador com imagem fictícia Campaign overview, controles de zoom, navegação de arquivos e painel Details." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Uma imagem compatível abre na área do visualizador. Navegação, zoom, download e detalhes do arquivo continuam disponíveis ao redor. Nomes e arte são dados de teste locais fictícios. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## O que o visualizador atual aceita

| Família de arquivos | Comportamento atual no navegador |
| --- | --- |
| Imagens | PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO e HEIC/HEIF usam prévias de imagem. HEIC/HEIF podem recorrer à decodificação no navegador. |
| PDF | Abre no leitor de PDF do dosya com navegação por páginas, miniaturas e controles de busca. |
| Vídeo e áudio | Abrem em um reprodutor integrado se o navegador aceitar o codec do arquivo. Uma extensão conhecida não garante que todo navegador decodifique seu conteúdo. |
| Documentos Office | DOCX, XLSX, PPTX e outros formatos Office/OpenDocument listados podem preparar uma prévia integrada em PDF e oferecer **Abrir no editor**. |
| Texto e código | Formatos de texto compatíveis abrem como texto, com realce de sintaxe em arquivos menores. Markdown, CSV e TSV têm visualizações estruturadas. |
| Calendários | Arquivos ICS abrem uma agenda, uma grade mensal ou um cartão de evento único. Consulte a [prévia de calendário](/files/preview-calendar) para datas, detalhes e limites. |
| Livros e contatos | EPUB, MOBI, AZW3, FB2, CBZ e arquivos vCard têm leitores próprios. |
| Arquivos compactados e imagens de disco | ZIP, ISO e imagens IMG compatíveis abrem um navegador de entradas. Outros formatos compactados podem oferecer download como alternativa. |

Compatível aqui significa que o visualizador atual do dosya oferece uma forma de abrir o formato. A prévia ainda pode depender de bytes válidos do arquivo, suporte de mídia do navegador, disponibilidade de conversão, tamanho e permissões.

## Passos: usar a alternativa para um arquivo incompatível

1. Abra o arquivo no visualizador.
2. Leia a mensagem no cartão central. Para um tipo desconhecido, ela informa que a prévia está indisponível.
3. Escolha **Abrir como texto** só se houver motivo para acreditar que o arquivo contém texto simples. Dados binários podem aparecer como caracteres ilegíveis. Abrir assim não modifica o arquivo.
4. Escolha **Baixar** para abrir o original em um app que entenda o formato.
5. Se um arquivo normalmente compatível mostrar a alternativa inesperadamente, compare sua extensão com o tipo real do conteúdo e tente outro navegador atual antes de relatar o problema.

<figure class="help-screenshot">
  <a href="/screenshots/preview-unsupported-file-2026-10-12.webp"><img src="/screenshots/preview-unsupported-file-2026-10-12.webp" alt="Visualizador do dosya com Preview isn't available for this file type para arquivo PSD fictício e ações Open as text e Download." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Um formato incompatível mantém os detalhes do arquivo visíveis e oferece alternativas explícitas de texto e download, sem deixar o visualizador em branco. <a href="/screenshots/preview-unsupported-file-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

Um arquivo compatível aparece no visualizador do navegador sem download separado. O visualizador identifica o arquivo atual, oferece os controles de leitura ou reprodução adequados e permite percorrer a lista atual.

Quando a prévia integrada está indisponível, o dosya mostra uma alternativa clara com **Baixar** e, para formatos desconhecidos, a ação opcional **Abrir como texto**.

## Limites da prévia e comportamento das permissões

- Prévias de texto, Markdown, CSV e TSV têm limite de 2 MB. Arquivos maiores desses tipos oferecem download como alternativa. O realce de sintaxe se limita a conteúdos menores, mesmo quando a prévia de texto simples ainda funciona.
- Uma conversão Office maior que 20 MB mostra a alternativa em vez de carregar o PDF convertido na página. Isso também pode ocorrer se o serviço de documentos não conseguir preparar o arquivo.
- A reprodução de vídeo e áudio depende dos codecs aceitos pelo navegador. Uma extensão MP4, MOV, MKV ou de áudio descreve um contêiner ou família. Não garante que esse navegador decodifique os fluxos internos.
- O navegador atual de arquivos compactados aceita ZIP, ISO e imagens de disco compatíveis. Livros em formatos semelhantes a ZIP usam seu leitor de livros. Este guia não afirma ser possível navegar em RAR, 7z, TAR e GZ.
- A prévia segue as regras de visibilidade, restrição a pastas e bloqueio. Ela não contorna restrições de acesso.
- A prévia não é uma conversão de formato. Baixar ou renomear um arquivo não altera seu formato interno.

## Solução de problemas

**O visualizador informa que a prévia está indisponível.** Use **Baixar** e abra o arquivo no app original. Se puder conter texto, **Abrir como texto** é uma tentativa só de leitura e pode mostrar dados binários ilegíveis.

**Um arquivo de texto é indicado como grande demais.** O visualizador de texto do navegador tem limite de 2 MB. Baixe e use um editor feito para arquivos maiores.

**O vídeo abre, mas não reproduz.** O navegador não conseguiu decodificar o codec. Baixe e use um reprodutor que aceite mais codecs, como o VLC.

**Um arquivo Office fica em Preparando prévia… e mostra a alternativa.** Aguarde um pouco e tente mais uma vez. Se ainda falhar, use **Abrir no editor** ou **Baixar**. Ao contatar o suporte, informe o tipo, o tamanho aproximado, o horário e o erro com dados sensíveis ocultos.

**A prévia parece incompleta ou diferente do app original.** Use o app original para aprovações que dependam do leiaute, edição, macros, objetos incorporados ou outros comportamentos específicos do app.

**O visualizador pede senha de bloqueio.** Digite a senha de bloqueio do arquivo ou da pasta fornecida pelo processo do seu espaço de trabalho. Não envie a senha em um chamado.

## Perguntas frequentes

### Ver a prévia baixa o arquivo para minha pasta Downloads?

Não. O navegador busca os dados necessários para exibir a prévia, mas só cria um download local normal se você escolher **Baixar**.

### Posso ver prévias de PDFs, vídeos e arquivos compactados ZIP?

Sim. PDFs usam o leitor de PDF do dosya, vídeos que o navegador aceita são reproduzidos na página e ZIPs usam o navegador de arquivos compactados. Codecs de mídia e conteúdos compactados ainda podem exigir a alternativa.

### Posso editar pela prévia?

O visualizador serve principalmente para leitura. Algumas imagens, vídeos, textos e arquivos Office compatíveis têm ações de edição. Editar é um fluxo de trabalho separado que salva uma nova versão.

## Guias relacionados

- [Pesquisar arquivos no espaço de trabalho correto](/files/search-files)
- [Baixar um ou vários arquivos](/uploading/download-files)
- [Restaurar uma versão anterior de arquivo](/files/version-history)
- [Contatar o suporte com informações úteis](/troubleshooting/contact-support)
