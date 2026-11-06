---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a prévia de um arquivo de contatos vCard",
  "summary": "Veja na prévia um ou vários contatos vCard, confira os campos analisados, edite os valores compatíveis com segurança e preserve dados não exibidos ao salvar uma nova versão.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts e apps/mobile/src/contacts/vcardFile.ts. Arquivos de contatos em produção não foram modificados e nenhuma ação foi realizada em produção.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "prévia de contato vCard",
    "prévias de documentos e dados",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
O dosya reconhece arquivos terminados em VCF ou vCard antes de recorrer ao visualizador de texto geral. A tela de contatos web analisa um ou vários cartões e pode exibir nomes, organização, cargo, telefones, e-mails, endereços, URLs, aniversário, notas e foto incorporada.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia vCard com busca de contatos, campos analisados, Edit, Save e confirmação de nova versão." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira os campos analisados antes de escolher Edit, pois Save envia uma nova versão do arquivo de contatos. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confira o espaço de trabalho ativo, o nome do arquivo e a versão selecionada. Apenas visualizar não altera os dados, mas **Salvar** no editor de contatos substitui o conteúdo atual por uma nova versão.
- Trate telefones, endereços, notas, aniversários e fotos incorporadas como dados pessoais. Abrir links pode passar informações aos apps de telefone, e-mail, mapas ou navegador.
- No celular, a interface de contatos só analisa vCards de até 5 MiB. Arquivos maiores não passam pela análise síncrona. O visualizador web busca o conteúdo do vCard e não aplica esse limite do celular.

## Passo a passo

1. Abra o arquivo VCF ou vCard em **Arquivos** e aguarde **Carregando contato…** desaparecer.
2. Para vários contatos, use **Pesquisar contatos**. A busca considera nome exibido, e-mail, telefone ou organização e mostra **Sem resultados** se o filtro não retornar contatos.
3. Selecione um contato e compare o nome, a organização ou o cargo, os telefones, os e-mails, o endereço, a URL, o aniversário, a nota e a foto visíveis com a origem esperada.
4. Só use um link de telefone, e-mail, mapa ou URL após conferir o destino. Passe o ponteiro sobre um campo e escolha **Copiar** se precisar do valor literal.
5. Para alterar campos compatíveis, selecione **Editar**. Na web, é possível editar linhas de **Nome**, **Telefone** e **E-mail**. Os tipos de telefone são **mobile**, **home**, **work**, **main**, **fax** ou **other**. Os de e-mail são **home**, **work** ou **other**.
6. Selecione **Salvar**. As mensagens **Salvo** e **Contato salvo como nova versão.** confirmam o sucesso. Endereço, organização, notas, foto e outras propriedades não alteradas são preservados no vCard serializado.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador de arquivos do dosya para conferir nome e versão do vCard selecionado antes de editar os dados do contato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Use a identificação ao redor do visualizador para não alterar um backup de contatos com o mesmo nome, mas de outra pasta ou versão. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Erros e recuperação

A mensagem **Não foi possível ler este arquivo de contato.** aparece se o download falhar ou a análise não reconhecer nenhum contato vCard. Baixe o original e procure `BEGIN:VCARD`. O `END:VCARD` correspondente é padrão, mas não é obrigatório neste visualizador: um cartão iniciado sem fechamento é aceito se tiver ao menos uma propriedade delimitada por dois-pontos. Um bloco fechado e vazio `BEGIN:VCARD`/`END:VCARD` é reconhecido como cartão sem nome.

O início do salvamento pode mostrar **Não foi possível salvar** com **Não foi possível iniciar o envio**. A etapa de envio pode mostrar **Erro ao salvar**. O contato exibido fica intacto se qualquer uma das requisições falhar. Após salvar com sucesso, use **Versões** se precisar conferir ou restaurar a versão anterior do arquivo.

## Resultado esperado

O dosya mostra os contatos e campos esperados sem importá-los para a agenda do dispositivo. Uma edição bem-sucedida cria uma nova versão recuperável na nuvem e preserva os campos que o editor não exibia.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Examine um arquivo compactado](/files/archive-preview)
