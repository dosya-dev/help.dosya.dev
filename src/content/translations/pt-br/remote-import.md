---
{
  "articleId": "hc-remote-import",
  "locale": "pt-br",
  "revision": 1,
  "title": "Importar de outra nuvem",
  "summary": "Copie arquivos de um serviço compatível para um espaço de trabalho do dosya e entenda a diferença entre a importação no servidor e o rclone local.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "importação de outra nuvem",
    "cópia no servidor",
    "importação de arquivos"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Importar de outra nuvem** copia arquivos de um serviço compatível para uma pasta do seu espaço de trabalho no dosya. A cópia é feita nos servidores do dosya. Depois que começa, você pode fechar a página e desligar o computador. Os arquivos aparecem no destino conforme chegam.

## Escolha o procedimento

Use [Importar de outra nuvem](https://app.dosya.dev/integrations/remote-rclone) quando os arquivos já estão em outro serviço de nuvem ou servidor acessível. Não é preciso instalar um aplicativo para fazer a cópia. Alguns serviços exigem uma [autorização de token feita uma vez](/integrations/remote-import-tokens) com rclone no computador antes de começar.

Use [rclone no seu computador](/integrations/rclone) para executar sua própria cópia, download ou tarefa agendada. Nesse caso, o computador executa o rclone e precisa permanecer disponível durante a transferência. É um procedimento diferente da importação no servidor.

A importação remota copia os arquivos. Ela não é um backup agendado nem uma sincronização contínua nos dois sentidos e não exclui os arquivos de origem.

## Quem pode usar

A importação remota está incluída nos planos pagos, com uma pequena cota durante o teste grátis. O plano do proprietário do espaço de trabalho de destino determina o acesso, mesmo quando outro membro inicia a importação. Sua função precisa permitir adicionar arquivos e usar S3. Se uma permissão for recusada, procure um administrador do espaço de trabalho.

Se a página informa que a importação ainda não está disponível para sua conta, não é possível iniciá-la. Resolva solicitações de upgrade ou atualização do pagamento antes de começar. Consulte [planos e cotas](/integrations/remote-import-plans).

## Etapas: escolha e inicie a importação

1. Confira os [serviços compatíveis](/integrations/remote-import-services) e prepare as credenciais da origem.
2. Siga [Iniciar uma importação da nuvem](/integrations/remote-import-start) para testar a conexão e escolher as pastas.
3. Use [Acompanhar ou cancelar uma importação](/integrations/remote-import-monitor) para conferir o resultado. Se alguns arquivos falharem, consulte [Corrigir uma importação com erro](/integrations/remote-import-troubleshoot).

## Resultado esperado

A importação iniciada aparece em **Importações** e continua nos servidores do dosya. Confira o estado final e a pasta de destino antes de considerar a origem copiada.

## Guias relacionados

- [Iniciar uma importação da nuvem](/integrations/remote-import-start)
- [Escolher um serviço compatível](/integrations/remote-import-services)
- [Consultar planos e cotas](/integrations/remote-import-plans)
