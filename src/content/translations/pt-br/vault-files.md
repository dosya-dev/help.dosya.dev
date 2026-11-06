---
{
  "articleId": "hc-vault-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie e baixe arquivos criptografados do Vault",
  "summary": "Crie ou selecione um Espaço criptografado, envie arquivos após a criptografia no navegador, baixe e confira os arquivos e respeite os limites atuais do Vault.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Seleção de Espaços do Vault, envio criptografado, listagem e download pelo navegador revisados no app web e API locais atuais em 2026-10-12. A captura de tela usa arquivos representativos isolados. Verificação restrita em 2026-10-23: navegação em pastas criptografadas, envios com currentFolderId e filtragem ao soltar em apps/web/src/components/e2ee/encrypted-browser.tsx, além dos métodos com suporte a pastas em apps/web/src/stores/e2ee.ts. Navegar por pastas existentes é diferente de importar árvores de pastas, sem suporte. Data da revisão completa original mantida. Nenhuma ação no Vault em produção.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "envio no Vault",
    "download no Vault",
    "arquivos criptografados",
    "Espaço criptografado",
    "criptografia no envio",
    "descriptografia no download"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
Arquivos do Vault pertencem a um Espaço criptografado. O navegador criptografa o arquivo antes de enviá-lo e o descriptografa após recebê-lo. Mantenha o Vault desbloqueado até a operação terminar.

## Antes de começar

- Configure e desbloqueie o Vault.
- Escolha o Espaço que guardará o arquivo e confirme seu acesso a ele.
- Mantenha espaço suficiente no disco local para o arquivo original e o download completo.
- Envie arquivos individuais à raiz do Espaço ou a uma pasta criptografada existente. Você pode navegar pelas pastas existentes no navegador, mas não importar uma árvore de pastas solta.
- Para arquivos importantes, guarde a origem até baixar e abrir uma cópia de verificação.

## Etapas: envie um arquivo criptografado

1. Abra **Vault** e desbloqueie-o.
2. Selecione um Espaço existente em **Meus espaços** ou **Compartilhados comigo**, ou crie o Espaço adequado se a opção aparecer. Abra a pasta criptografada existente desejada antes de enviar para ela. Confira o destino no caminho de navegação.
3. Selecione **Enviar** e escolha um ou mais arquivos.
4. Mantenha a aba aberta enquanto o navegador criptografa e envia cada arquivo.
5. Aguarde os arquivos aparecerem no Espaço selecionado sem transferência ativa.
6. Confira os nomes e tamanhos exibidos antes de remover os originais locais.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Lista de arquivos do Vault do dosya desbloqueado com Espaços privados e compartilhados, status criptografado, botão de envio e ações dos arquivos criptografados salvos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Escolha o Espaço criptografado desejado antes de enviar. A captura usa nomes e tamanhos de arquivos representativos e isolados. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: baixe e confira um arquivo

1. Desbloqueie o Vault e abra o Espaço com o arquivo.
2. Abra o menu de ações do arquivo e escolha **Baixar**.
3. Mantenha o Vault desbloqueado e a aba aberta enquanto o navegador recebe e descriptografa o arquivo.
4. Abra a cópia baixada localmente.
5. Para dados críticos, compare tamanho, formato e conteúdo com o original esperado antes de considerar a cópia verificada.

## Resultado esperado

Um arquivo enviado aparece no Espaço selecionado e continua disponível após bloquear e desbloquear o Vault. Um download concluído abre como o arquivo original legível no dispositivo. Os dados criptografados não são o download final.

## Limites e alcance do compartilhamento

- O navegador abre pastas criptografadas existentes. Soltar uma pasta não recria sua estrutura de diretórios nem envia o conteúdo aninhado. Só os arquivos soltos junto dela são enviados à pasta criptografada atual.
- Links de compartilhamento comuns do dosya não dão acesso à descriptografia de um arquivo do Vault. Inclua as pessoas desejadas como membros do Espaço criptografado.
- Fechar a aba, bloquear o Vault ou perder a conexão pode interromper uma operação ativa.
- As ações disponíveis dependem do seu acesso ao Espaço criptografado.
- A criptografia do Vault não verifica nem repara um arquivo de origem danificado. Confira a origem antes do envio e a cópia local após o download.

## Solução de problemas

**O envio parou.** Desbloqueie o Vault se necessário, confirme a conexão de rede e tente de novo com a aba ativa. Confira se o arquivo já aparece antes de criar uma duplicata.

**Só apareceram arquivos soltos após soltar uma pasta.** O navegador aceita arquivos soltos junto da pasta, mas ignora a árvore de pastas e o conteúdo aninhado. Confira a pasta criptografada atual e envie diretamente os arquivos individuais necessários. Não considere a hierarquia ignorada um envio concluído.

**O arquivo baixado não abre.** Aguarde o download do navegador terminar e tente de novo com o Vault desbloqueado. Compare o tamanho baixado com o arquivo listado e confira se um app local adequado aceita o formato.

**Um colaborador não vê o arquivo.** Confirme se ele tem acesso ao mesmo Espaço criptografado. Ser membro de um espaço de trabalho comum ou ter um link de compartilhamento padrão não dá, por si só, acesso à descriptografia do Vault.

## Guias relacionados

- [Entenda o Vault do dosya](/files/vault-overview)
- [Configure e desbloqueie o Vault do dosya](/files/vault-setup)
- [Recupere o acesso ao Vault do dosya](/files/vault-recovery)
- [Baixe arquivos do armazenamento comum](/uploading/download-files)
