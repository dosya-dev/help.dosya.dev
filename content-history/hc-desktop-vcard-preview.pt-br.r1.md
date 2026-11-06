---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pré-visualize um vCard no app para computador",
  "summary": "Confira um ou vários contatos na pré-visualização VCF, pesquise campos interpretados, copie valores exatos e entenda quando links externos de contatos compartilham dados.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts e apps/desktop/src/main/index.ts. Conferidos roteamento VCF/VCard, interpretação no processo da interface, campos de pesquisa em vários contatos, confirmação de cópia por 1,2 segundo, política de links externos HTTP/HTTPS e estados exatos de carregamento e erro. Não foi encontrado teste específico de vCard no computador. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "pré-visualização vcard no computador",
    "visualizador de arquivos no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
O visualizador vCard busca um arquivo `.vcf` ou `.vcard` e interpreta os contatos no processo da interface do app para computador. Conferir ou pesquisar é somente leitura e não importa contatos para uma agenda.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="Pré-visualização vCard com busca em vários contatos, detalhes interpretados, ações de cópia e links externos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Os cartões de contato interpretados são somente leitura. Ações da área de transferência e de links externos têm efeitos distintos na privacidade. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra um arquivo de contatos que você tenha permissão para visualizar. Trate os dados como sensíveis: copiar põe o valor exato na área de transferência do sistema. Abrir um mapa ou site pode revelar esse valor a um serviço externo.

## Etapas

1. Abra o arquivo e aguarde enquanto a tela mostra **Carregando contato…**.
2. Confira o nome, o cargo, a organização, os telefones, os e-mails, os endereços postais, os sites, o aniversário, a nota e a foto incorporada do cartão selecionado, quando existirem.
3. Se houver vários contatos no arquivo, use **Pesquisar contatos**. A busca confere o nome completo, o e-mail, o telefone e a organização. Um resultado vazio mostra **Sem resultados**.
4. Selecione um endereço para abrir seu destino HTTP/HTTPS no Google Maps, ou um site para abri-lo no navegador do sistema. A política de navegação do app bloqueia destinos `tel:` e `mailto:`. Use o botão de cópia do campo de telefone ou e-mail em vez de esperar que um discador ou um app de e-mail seja aberto.
5. Use o botão de cópia de um campo para obter o valor literal. O sinal de sucesso fica por cerca de **1,2 segundo**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navegador de arquivos do dosya no computador para escolher a origem VCF sem importá-la como contatos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Conferir este arquivo não cria registros na agenda de contatos nem uma nova versão no dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O Google Maps recebe o endereço incorporado na URL. Os sites recebem uma visita comum do navegador. Limpe a área de transferência depois, se os dados copiados não devem continuar disponíveis a outros aplicativos locais.

## Resultado esperado

O visualizador separa cada contato interpretado e mostra só os campos presentes no arquivo. A pré-visualização não cria arquivo no dosya, registro de contato nem versão.

## Solução de problemas

**“Não foi possível ler este arquivo de contato.”** indica falha na requisição dos dados brutos ou na interpretação do vCard. Confira se o arquivo armazenado é texto vCard válido e se sua sessão pode acessá-lo. Reabra a pré-visualização.

Se faltarem detalhes esperados, examine a origem em outra ferramenta vCard. O visualizador não pode mostrar um campo ausente ou malformado no cartão enviado.

Se nada acontecer ao selecionar um telefone ou e-mail, é a restrição de navegação externa do app para computador. Passe o cursor sobre a linha e selecione **Copiar** para usar o valor em outro aplicativo.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Pré-visualize arquivos](/files/preview-files)
