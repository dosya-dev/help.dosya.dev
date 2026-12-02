---
{
  "articleId": "hc-free-browser-tools",
  "locale": "pt-br",
  "revision": 2,
  "title": "Usar as ferramentas gratuitas do dosya no navegador",
  "summary": "Seis ferramentas gratuitas em dosya.dev/tools: remova metadados de fotos, confira uma soma de verificação e calcule RAID, tempo de download e tamanho de vídeos. Sem conta e sem envio.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-11-27, em src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro e src/components/tools/ToolInvite.astro. As ferramentas não foram executadas em um navegador para este guia, e o funcionamento offline não foi testado.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "ferramentas gratuitas para arquivos",
    "removedor de EXIF",
    "calculadora de soma de verificação",
    "calculadora de RAID",
    "conversor de tamanho de arquivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
Mantemos um pequeno conjunto de ferramentas gratuitas em [dosya.dev/tools](https://dosya.dev/tools/). Elas respondem a perguntas rápidas sobre arquivos, fotos e armazenamento. Funcionam sem entrar na conta e não têm limite diário.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Quatro painéis: abrir dosya.dev/tools, usar uma ferramenta na mesma página, os arquivos ficando no navegador e baixar o resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>As ferramentas não pedem conta, e os arquivos que você solta nunca saem do seu navegador. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Seus arquivos ficam no seu dispositivo

Duas ferramentas recebem um arquivo: o EXIF remover e o Checksum calculator, que calcula a soma de verificação. As duas leem o arquivo na aba do navegador. Ele nunca é enviado ao dosya nem a ninguém.

As outras quatro são calculadoras. Você digita números, e nada é enviado. Cada página de calculadora também mostra a fórmula usada, para você conferir a resposta.

## As seis ferramentas

### EXIF remover (removedor de EXIF)

O [EXIF remover](https://dosya.dev/tools/exif-remover/) mostra o que uma foto revela sobre você e depois entrega uma cópia sem essas informações.

- Solte uma ou mais fotos JPEG, PNG ou WebP na página. Fotos HEIC do iPhone ainda não são compatíveis, então exporte-as como JPEG antes.
- Cada foto lista o que foi encontrado, como a câmera, a data e a posição de GPS. Quando há uma posição, **See the location on a map** abre o ponto em um site de mapas público.
- Selecione **Download clean copy**. O novo arquivo mantém o nome original com **-clean** no final. Com várias fotos, **Download all clean copies** baixa todas juntas.
- A imagem não é recodificada, então a qualidade não muda. O perfil de cor e a orientação são mantidos. Miniaturas incorporadas, notas do fabricante e dados extras depois da imagem, como o vídeo de uma foto com movimento, são removidos.
- Cada foto pode ter até 200 MB.

A ferramenta não esconde o que aparece na própria imagem, como uma placa de rua.

### Checksum calculator (calculadora de soma de verificação)

O [Checksum calculator](https://dosya.dev/tools/checksum-calculator/) confirma, pela soma de verificação, que um download está completo e sem alterações.

- Solte qualquer arquivo. A página calcula MD5, SHA-1, SHA-256 e SHA-512.
- Cole a soma de verificação que você recebeu em **Compare with a checksum you were given**. Maiúsculas, minúsculas e espaços não importam.
- Arquivos com mais de 2 GB recebem só o MD5, porque os valores SHA precisam do arquivo inteiro na memória.
- Prefira o SHA-256 quando puder escolher. O MD5 e o SHA-1 detectam um download corrompido, mas podem ser falsificados de propósito.

### RAID calculator (calculadora de RAID)

O [RAID calculator](https://dosya.dev/tools/raid-calculator/) calcula quanto espaço um arranjo oferece. Escolha RAID 0, 1, 5, 6, 10 ou JBOD, o número de discos e o tamanho de cada um. Ele mostra o espaço utilizável, quanto vai para a proteção e quantos discos podem falhar. Os resultados aparecem em TB e em TiB.

O RAID mantém um NAS funcionando quando um disco morre. Ele não substitui um backup em outro local.

### Download time calculator (calculadora de tempo de download)

O [Download time calculator](https://dosya.dev/tools/download-time-calculator/) estima quanto tempo uma transferência leva. Informe o tamanho do arquivo e a velocidade da conexão em kbps, Mbps, Gbps ou MB/s. Funciona para envios e para downloads, e compara velocidades comuns de conexão.

### File size converter (conversor de tamanho de arquivo)

O [File size converter](https://dosya.dev/tools/file-size-converter/) converte o tamanho de arquivos entre bytes, KB, MB, GB, TB e PB, e as unidades binárias de KiB a PiB. Todas as unidades se atualizam enquanto você digita. Ele também explica por que um disco novo de 1 TB aparece com cerca de 931 GB.

### Video file size calculator (calculadora de tamanho de arquivo de vídeo)

O [Video file size calculator](https://dosya.dev/tools/video-file-size-calculator/) estima o tamanho de um arquivo de vídeo. Escolha a resolução, a taxa de quadros, o codec e a duração. Os codecs incluem H.264, H.265, AV1 e ProRes. Você também pode digitar sua própria taxa de bits de vídeo e de áudio para um número mais preciso.

## Etapas: usar uma ferramenta

1. Acesse [dosya.dev/tools](https://dosya.dev/tools/) e selecione **Open tool** no cartão da ferramenta que você precisa.
2. Solte um arquivo ou preencha os campos. Os resultados aparecem na mesma página.
3. No EXIF remover, baixe a cópia limpa antes de sair da página. Nada fica guardado depois que você fecha a aba.

## Resultado esperado

Você recebe a resposta ou o arquivo limpo no navegador. Nada aparece na sua conta do dosya, porque as ferramentas são separadas dela.

## Usar os resultados com o dosya

- **Guarde uma foto limpa.** Envie a cópia limpa como qualquer outro arquivo. Quando você compartilha fotos por link, a opção **Remover metadados das fotos.** também remove esses dados para os destinatários. Veja [como criar um link de compartilhamento](/sharing/create-link).
- **Planeje um envio grande.** Use o Download time calculator e depois leia [envio de arquivos grandes](/uploading/large-files) para saber o que esperar.
- **Faça backup de um NAS.** Depois de dimensionar um arranjo, siga [o guia de backup de NAS](/integrations/nas-backup) para enviar uma cópia para outro local.

Cada página de ferramenta termina com um convite para criar uma conta grátis. É opcional, e as ferramentas funcionam do mesmo jeito sem conta.

## Guias relacionados

- [Criar um link seguro para compartilhar arquivos](/sharing/create-link)
- [Enviar arquivos grandes com o armazenamento disponível](/uploading/large-files)
- [Fazer backup de NAS Synology, QNAP ou ASUSTOR](/integrations/nas-backup)