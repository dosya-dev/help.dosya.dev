---
{
  "articleId": "hc-lan-transfer",
  "locale": "pt-br",
  "revision": 2,
  "title": "Enviar arquivos entre dispositivos na mesma rede",
  "summary": "Conecte dois navegadores com um código de sala para enviar arquivos na mesma rede e resolver problemas de conexão.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "transferência LAN",
    "arquivos na mesma rede",
    "código de sala",
    "enviar para dispositivo próximo"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Abra [LAN File Transfer](https://dosya.dev/lan-transfer/) em um navegador em cada dispositivo para enviar arquivos locais pela mesma rede. Não precisa de conta dosya. Os navegadores se conectam por código de sala; não existe lista de dispositivos próximos.

O conteúdo vai diretamente entre os dispositivos. Os servidores do dosya cuidam da sala e da conexão, então mantenha internet enquanto eles se conectam. O arquivo recebido é salvo pelo navegador, não no seu espaço de trabalho.

## Etapas: envie e receba

1. Conecte os dispositivos à mesma rede e abra [LAN File Transfer](https://dosya.dev/lan-transfer/) nos dois navegadores.
2. No dispositivo de envio, selecione **Send Files**.
3. Compartilhe o código da sala com quem receberá. Use **Copy code** se for útil.
4. No receptor, selecione **Receive Files**, informe o código em **Enter Room Code** e selecione **Connect**.
5. Aguarde **Connected** nos dois dispositivos.
6. No remetente, selecione **Drop files here or click to select** e escolha os arquivos. No computador, também é possível arrastá-los até essa área.
7. Mantenha as duas páginas abertas durante a transferência. Quando o receptor mostrar **Done**, confira o pedido de download ou salvamento no navegador e abra o arquivo.
8. Selecione **Disconnect** ao terminar.

O remetente escolhe arquivos do dispositivo. Se eles existirem apenas no espaço de trabalho em nuvem, baixe-os antes.

## Se o outro dispositivo não conectar

**Nenhum dispositivo próximo aparece.** A ferramenta usa código de sala, não descoberta automática. Crie sala em **Send Files** e entre pelo **Receive Files** no segundo dispositivo.

**Room not found. Check the code and try again.** Copie o código completo. Uma sala sem uso expira após cerca de dez minutos; crie outra se necessário. O código pode conter letras e números.

**Someone has already joined this room. Ask the sender for a new code.** A sala aceita um receptor. Crie outra para uma pessoa diferente.

**A sala continua aguardando ou a conexão falha.** Confira se ambos estão na mesma rede, não um no Wi-Fi e outro nos dados móveis. Redes de convidados ou gerenciadas podem bloquear conexão direta. Use rede que permita conexão ou um link de compartilhamento. A página não oferece configuração de retransmissão para contornar o bloqueio.

**A transferência parou ou o download sumiu.** Deixe as páginas abertas, veja os downloads do receptor e tente de novo após reconectar. Arquivos grandes exigem memória do navegador. Se ele não conseguir concluir, tente um arquivo menor ou um link de compartilhamento.

## Resultado esperado

O receptor vê **Done** e abre o arquivo salvo pelo navegador. A transferência LAN não envia nada ao espaço de trabalho.

## Guias relacionados

- [Compartilhar um grupo de arquivos](/sharing/share-file-bundle)
- [Sincronizar uma pasta do computador](/desktop/sync-folder)
