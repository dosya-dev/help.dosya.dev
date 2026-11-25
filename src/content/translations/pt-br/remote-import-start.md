---
{
  "articleId": "hc-remote-import-start",
  "locale": "pt-br",
  "revision": 1,
  "title": "Iniciar uma importação da nuvem",
  "summary": "Conecte a origem, escolha as pastas de origem e destino, teste a conexão e inicie a importação.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "iniciar importação",
    "pasta de origem",
    "pasta de destino"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Este assistente copia arquivos nos servidores do dosya. Ele não transfere dados no seu computador como o [guia de rclone local](/integrations/rclone). Para serviços marcados com **Token**, conclua a [autorização](/integrations/remote-import-tokens) antes.

## Etapas: conecte a origem

1. Acesse o espaço de trabalho que receberá os arquivos.
2. Abra **Integrações → Importar de outra nuvem**. Em **Nova importação**, procure o serviço ou use o filtro por categoria.
3. Selecione o serviço e preencha os campos de conexão exibidos. Os campos com asterisco são obrigatórios. Para armazenamento compatível com S3, escolha **Provider** primeiro para mostrar os campos corretos.
4. Em **Pasta a importar**, informe o caminho de origem quando necessário, como um bucket e uma pasta. Deixe em branco para começar pela raiz se o serviço permitir.
5. Selecione **Testar conexão**. Aguarde a lista de arquivos e a confirmação de que a conexão funciona. Corrija credenciais ou caminho se o teste falhar.
6. Abra uma pasta na lista para importar seu conteúdo. Use **Subir um nível** para voltar. Confira o caminho acima da lista antes de continuar.

## Escolha o destino e inicie

1. Ao lado de **Importar para**, selecione o botão de pasta. A raiz do espaço de trabalho é o destino inicial. Escolha a pasta desejada. Um membro com acesso limitado a uma pasta deve permanecer na área permitida.
2. Confira novamente os caminhos de origem e destino. Use uma pasta separada se quiser inspecionar o resultado antes de juntá-lo aos arquivos existentes.
3. Selecione **Importar**. O botão fica disponível após um teste de conexão bem-sucedido e quando o plano permite outra importação.
4. Aguarde **Importação iniciada** e a nova linha em **Importações**. Agora você pode fechar a página. Sair antes dessa confirmação não comprova que a cópia começou.

A importação inclui o conteúdo e as subpastas da pasta de origem selecionada. Arquivos concluídos aparecem no destino durante o trabalho. Abrir uma pasta de origem para inspecionar também altera a pasta a importar. Confira o caminho mostrado após navegar.

Consulte [Acompanhar ou cancelar](/integrations/remote-import-monitor) para saber se todos os arquivos chegaram. Para início recusado ou arquivos com erro, use [Corrigir uma importação com erro](/integrations/remote-import-troubleshoot).

## Resultado esperado

**Importação iniciada** aparece e o trabalho é listado em **Importações** com a origem e o destino escolhidos. Os arquivos concluídos começam a aparecer no destino.

## Guias relacionados

- [Importar de outra nuvem](/integrations/remote-import)
- [Acompanhar ou cancelar uma importação](/integrations/remote-import-monitor)
- [Executar rclone no computador](/integrations/rclone)
