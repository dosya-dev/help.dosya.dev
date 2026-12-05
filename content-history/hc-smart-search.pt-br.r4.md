---
{
  "articleId": "hc-smart-search",
  "locale": "pt-br",
  "revision": 4,
  "title": "Encontrar arquivos com Smart Search",
  "summary": "Ative a pesquisa de texto e conteúdo de fotos, gerencie a indexação, escolha quais pastas ficam fora dela e consulte as informações de privacidade e os limites por plano.",
  "category": "files",
  "articleSlug": "smart-search",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-search-files",
    "hc-plan-choose",
    "hc-personas"
  ],
  "keywords": [
    "Smart Search",
    "Pesquisa com IA",
    "pesquisa de conteúdo",
    "indexação",
    "pesquisar fotos",
    "unidades de processamento"
  ],
  "sourceRevision": 1,
  "sourceHash": "d0db9aa8399580e1826889067e67be774af2874fed8b4360ab0974959d014551"
}
---
Smart Search encontra arquivos pelo texto de documentos, palavras em imagens e conteúdo de fotos. Nas configurações e no painel, aparece como **Pesquisa com IA**. Funciona junto com a [busca por nome](/files/search-files).

## Etapas: ative Smart Search

O plano do proprietário precisa incluir Smart Search. A página de configurações informa que é recurso de plano pago e mostra **Ver planos** se indisponível. Você deve ser proprietário ou ter permissão para alterar a pesquisa com IA.

1. Selecione o espaço de trabalho e abra **Configurações → Pesquisa com IA**.
2. Decida sobre **Indexar também os arquivos existentes**. Deixe ligado para incluir os arquivos atuais. Desligue para começar só com novos arquivos adicionados depois da ativação.
3. Em **Ignorar pastas**, selecione **Adicionar pasta** para pastas que deseja deixar de fora. As subpastas também ficam excluídas.
4. Ative **Pesquisar dentro de arquivos e fotos**. As mudanças são salvas automaticamente.
5. Selecione **Ver o status da indexação no painel** para acompanhar.

Se a página disser que a pesquisa com IA está indisponível neste espaço, não será possível usá-la aqui. Espaços de trabalho Vault ficam de fora.

## Aguarde a indexação

A indexação torna o conteúdo elegível pesquisável. O cartão **Pesquisa com IA** do painel mostra **Indexados**, **Aguardando** e o uso de **Imagens** e **Documentos** frente aos limites.

São aceitos documentos PDF e DOCX, arquivos de texto (TXT, Markdown, CSV, TSV, JSON, LOG, YAML e XML) e imagens JPEG, PNG, WebP, HEIC e HEIF. Uma extensão aceita não garante que todo arquivo desse tipo possa ser lido. Documentos acima de 25 MiB não são indexados, e documentos longos podem ser indexados só em parte. Vídeo e áudio não têm o conteúdo pesquisado por esse recurso.

Você pode pesquisar durante a indexação. Um arquivo em espera pode aparecer pelo nome antes de aparecer pelo conteúdo.

## Pesquise o conteúdo

1. Abra **Pesquisar** no espaço selecionado.
2. Digite pelo menos dois caracteres. Tente uma frase do documento, texto de recibo ou descrição como `bicicleta vermelha`.
3. Veja **No conteúdo dos arquivos** além dos resultados por nome.
4. Para documentos, use o trecho de texto e número da página quando aparecerem.

Se aparecer **Pesquisa no conteúdo sobrecarregada, tentando de novo**, aguarde. Se a seção de conteúdo não aparecer, confira se o recurso está ligado, se os arquivos foram indexados e se a consulta tem dois caracteres. A falta da seção não comprova ausência de correspondências.

Para encontrar alguém pelo nome atribuído, use [Personas](/files/personas).

## Privacidade e exclusões

Smart Search processa conteúdos elegíveis nos servidores do dosya. O índice permanece na região do espaço de trabalho. Resultados respeitam seu acesso atual, regras de arquivos ocultos e bloqueios por senha.

Use **Ignorar pastas** para impedir a indexação. Ocultar um arquivo de alguém não equivale a excluir a pasta do índice. Conteúdo do Vault não é indexado.

Desligar **Pesquisar dentro de arquivos e fotos** desativa a busca de conteúdo e remove o índice do espaço. Os arquivos permanecem. Reativar exige nova indexação.

## Limites por plano

Free inclui busca por nome, mas não Smart Search. Starter, Plus, Pro e Business têm as cotas básicas abaixo. Tamanhos de 4 TB, 6 TB, 8 TB, 10 TB e 20 TB usam as mesmas cotas do Business.

Limites de fotos e documentos são por espaço de trabalho. As capacidades de texto são aproximações em palavras inglesas e variam conforme o conteúdo.

| Plano | Fotos | Documentos | Texto de documentos |
| --- | ---: | ---: | ---: |
| Free | Não incluído | Não incluído | Não incluído |
| Starter | 10.000 | 2.000 | Cerca de 6 milhões de palavras |
| Plus | 50.000 | 10.000 | Cerca de 15 milhões de palavras |
| Pro | 150.000 | 20.000 | Cerca de 30 milhões de palavras |
| Business e tamanhos maiores | 250.000 | 25.000 | Cerca de 45 milhões de palavras |
| Teste grátis com cartão | 200 | 100 | Cerca de 600.000 palavras |

Cotas de processamento pertencem à conta pagadora e são compartilhadas entre seus espaços. A cota inicial cobre arquivos existentes; a mensal serve para indexação contínua.

| Plano | Unidades iniciais | Unidades por mês |
| --- | ---: | ---: |
| Free | Não incluído | Não incluído |
| Starter | 45.000 | 6.000 |
| Plus | 150.000 | 20.000 |
| Pro | 375.000 | 50.000 |
| Business e tamanhos maiores | 600.000 | 80.000 |
| Teste grátis com cartão | 2.200 | Sem cota mensal |

Um teste com cartão usa os limites do teste, independentemente do plano pago escolhido. Uma imagem usa uma unidade. Um documento pode usar várias, conforme o texto.

Essas são as cotas básicas. Os adicionais comprados para o Smart Search podem ampliá-las: uma unidade de fotos comporta mais 10.000 fotos, uma de documentos comporta mais 2.000 documentos. Esses adicionais também aumentam as cotas de processamento. Consulte os números atuais em Painel e Cobrança, incluindo os adicionais e as mudanças no catálogo.

## Confira uso e pausas

O painel mostra os limites de imagens e documentos do espaço. **Cobrança → Processamento com IA** mostra **Restante para arquivos existentes**, **Este mês** e a data de renovação quando há cota mensal. As cotas são compartilhadas entre os espaços de trabalho de propriedade da conta. **Cota da família** indica compartilhamento com a família.

Em **Pausado: limite atingido**, compare os limites do painel com a cota em Cobrança. A cota mensal pode ser renovada na data mostrada; índice cheio exige capacidade ou alteração do plano. Revise [opções de plano](/account/choose-plan) antes de mudar assinatura.

**Pausada pelo dosya** indica pausa do serviço. Mudar de plano não a resolve.

## Resultado esperado

Arquivos elegíveis passam de **Aguardando** a **Indexados**. Correspondências aparecem em **No conteúdo dos arquivos**, conforme seu acesso e as exclusões.

## Guias relacionados

- [Buscar no espaço certo](/files/search-files)
- [Escolher um plano](/account/choose-plan)
- [Encontrar pessoas com Personas](/files/personas)
