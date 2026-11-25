---
{
  "articleId": "hc-google-takeout-import",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar fotos e arquivos do Google Takeout",
  "summary": "Importe arquivos ZIP do Takeout, mantenha álbuns, datas e locais e retome uma importação interrompida.",
  "category": "integrations",
  "articleSlug": "google-takeout-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-storage-usage",
    "hc-media-preview"
  ],
  "keywords": [
    "Google Takeout",
    "importação do Google Photos",
    "importação ZIP",
    "álbuns",
    "datas das fotos",
    "retomar importação"
  ],
  "sourceRevision": 1,
  "sourceHash": "700d90827e27a7658d5fec1c24aaf1d63e7ee0cb9309f8e85d0b95615593842d"
}
---
O importador do Google Takeout lê arquivos ZIP do seu computador e envia o conteúdo ao dosya. Álbuns do Google Photos viram pastas, e as fotos podem manter datas e locais fornecidos pelo Google.

## Prepare a exportação

1. Abra Google Takeout e escolha Google Photos, Google Drive ou ambos.
2. Escolha **.zip**. A página recomenda partes de **50 GB** para reduzir a quantidade de arquivos.
3. Baixe todas as partes para o computador. Mantenha os ZIP intactos, inclusive as notas que o Google inclui junto às fotos.
4. Confira [espaço disponível](/uploading/storage-usage) e permissão de envio no espaço de trabalho de destino.

Selecione todas as partes juntas. A foto e suas notas de data ou local podem estar em partes diferentes. O aviso de parte ausente detecta lacunas na numeração, mas não sabe se a última parte está faltando. Compare os arquivos selecionados com a exportação completa baixada.

## Etapas: escolha os arquivos e inicie

1. Escolha o espaço de destino e abra **Integrações → Google Takeout**.
2. Selecione **Escolher arquivos** ou solte todos os ZIP em **Solte seus arquivos do Takeout aqui**.
3. Aguarde a leitura dos arquivos. Revise **Conteúdo** e a estimativa de armazenamento necessário. Use **Adicionar** para uma parte ausente ou **Remover arquivo** na parte errada.
4. Mantenha **Usar a data em que cada foto foi tirada** ligado para importar datas e locais disponíveis nas notas.
5. Mantenha **Salvar fotos de álbum uma só vez** ligado para omitir uma cópia idêntica na pasta anual quando ela também estiver num álbum. Desligue para guardar as duas.
6. Use **Para: Google Takeout** para escolher a pasta superior. O importador cria uma pasta **Google Takeout** dentro dela.
7. Selecione **Importar** e mantenha a aba aberta.

As pastas do arquivo, incluindo as do Drive e os nomes de álbuns, são preservadas sob **Google Takeout**. A remoção de duplicatas compara cópias nos álbuns e nas pastas anuais **Photos from**. Não elimina necessariamente todas as duplicatas da biblioteca ou de álbuns diferentes.

## Datas e locais

A opção de data também controla a importação de locais das notas do Google. Fotos sem notas utilizáveis ainda podem ser enviadas, mas a data ou o local original pode não estar disponível. Os arquivos de notas do Google Photos não são enviados separadamente.

Depois, [abra a prévia de mídia](/files/media-preview-controls) e confira algumas fotos cujas datas e locais você conhece. Um envio concluído não garante que todos os metadados foram aplicados.

## Pause ou continue

Selecione **Pausar** para parar depois que as transferências em andamento terminarem. Use **Retomar** para continuar.

Se a aba fechar ou a importação for interrompida, volte no mesmo navegador, selecione os mesmos ZIP, espaço de trabalho e pasta superior. Inicie de novo para pular os arquivos registrados como concluídos naquela execução. Limpar dados do navegador, usar outro navegador ou mudar o destino pode impedir o aproveitamento desse progresso.

O registro de retomada é limpo quando a importação termina. Selecionar novamente uma exportação concluída inicia um novo trabalho. Confira o destino antes de repetir.

## Confira o resultado

Em **Importação concluída**, veja quantidade importada, datas aplicadas e duplicatas puladas. Se houve falhas, selecione **Ver lista** para ler nomes e motivos. Use **Abrir pasta** para inspecionar ou **Importar mais** para outra exportação.

Se uma parte estiver danificada ou incompleta, baixe-a de novo. Se o trabalho parar por armazenamento, permissões ou sessão perdida, resolva o problema antes de selecionar **Retomar**.

## Resultado esperado

O destino Google Takeout contém o conteúdo escolhido. A tela final informa arquivos importados, datas aplicadas, duplicatas puladas e falhas.

## Guias relacionados

- [Uso de armazenamento e cotas](/uploading/storage-usage)
- [Controles da prévia de mídia](/files/media-preview-controls)
