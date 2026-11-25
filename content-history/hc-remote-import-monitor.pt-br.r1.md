---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "pt-br",
  "revision": 1,
  "title": "Acompanhar ou cancelar uma importação",
  "summary": "Confira o andamento, verifique resultados parciais e cancele um trabalho quando necessário.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "status da importação",
    "cancelar importação",
    "resultado parcial"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
Uma importação remota continua nos servidores do dosya após você fechar a página. A saída de terminal dos [guias de rclone local](/integrations/rclone) não acompanha esse trabalho.

## Etapas: acompanhe o andamento

1. Veja o anel de progresso junto a **Integrações** na barra lateral enquanto houver importação ativa. Passe o cursor sobre ele para ver os trabalhos. Antes de saber o total, ele pode mostrar um indicador giratório no lugar de porcentagem.
2. Abra **Integrações → Importar de outra nuvem** no mesmo espaço de trabalho e vá até **Importações**. A tabela mostra origem, status, progresso e horário de início.
3. Confira quantidade e tamanho transferido além do status. Uma porcentagem não confirma que todos os arquivos chegaram.

| Status | O que conferir |
| --- | --- |
| Aguardando | A cópia está na fila e ainda não transferiu arquivos. |
| Copiando | Os arquivos estão chegando. A barra pode não mostrar porcentagem até conhecer o total. |
| Concluída | Abra o destino e confira os arquivos. |
| Concluída com erros | Alguns arquivos falharam. Veja a contagem e **Detalhes**, se disponível. |
| Erro | Leia o motivo e **Detalhes** antes de repetir. Arquivos já copiados podem permanecer. |
| Cancelada | O trabalho parou. Verifique arquivos que chegaram antes do cancelamento. |

Em **Concluída** ou **Concluída com erros**, **Abrir pasta** aparece quando houve cópia. Use-o para verificar o destino. Em outros estados, abra o destino em **Arquivos**.

## Cancele uma cópia

Selecione **Cancelar** na linha em espera ou em cópia. Um trabalho ativo pode mostrar **Cancelando…** enquanto para. Aguarde o status final antes de considerá-lo interrompido.

Cancelar não desfaz cópias concluídas nem remove arquivos que já chegaram. Também não exclui os arquivos de origem. Confira o destino antes de remover qualquer arquivo por conta própria.

## Trate um resultado parcial

Mantenha os arquivos copiados com sucesso enquanto investiga o erro. Confira caminho de origem, credenciais e cota disponível. Siga [Corrigir uma importação com erro](/integrations/remote-import-troubleshoot). **Concluída com erros** não significa que toda a origem foi importada.

## Resultado esperado

A linha de **Importações** chega ao estado final e informa o que foi copiado. Um trabalho cancelado não copia novos arquivos, mas os concluídos permanecem no destino.

## Guias relacionados

- [Iniciar uma importação](/integrations/remote-import-start)
- [Corrigir uma importação com erro](/integrations/remote-import-troubleshoot)
- [Executar rclone no computador](/integrations/rclone)
