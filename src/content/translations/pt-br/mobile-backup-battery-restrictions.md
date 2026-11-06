---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir restrições de bateria que pausam o backup",
  "summary": "Investigue o backup no celular sob restrições de bateria. Diferencie as condições de início do dosya, o agendamento do sistema, as pausas em execução e as exceções manuais.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx e apps/mobile/app/backup-settings.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Conferência pontual de rótulo em 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx usa common.action.startBackup (Start backup) para o início manual. Comportamento inalterado.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "restrições de bateria no backup do celular",
    "detalhes de recuperação do backup no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
O dosya verifica suas regras de energia. O iOS e o Android decidem separadamente quando permitir trabalho em segundo plano. Investigue essas camadas à parte, sem esperar que uma opção de bateria force um backup imediato.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro passos: Backup settings, permissão de segundo plano, teste com app aberto e carregando e conferência da fila." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo de trabalho abre Backup settings, permite a operação em segundo plano, mantém o app aberto e o aparelho carregando e confere se a fila volta a avançar. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Condições de energia do dosya**

Uma execução automática não começa fora da tomada com bateria abaixo do mínimo interno de 20%. Esse limite não é ajustável nas configurações. **Somente carregando** acrescenta uma exigência separada de carregamento. Depois do início, cair abaixo de 20% não pausa a execução. As verificações de pausa durante a execução consideram a conexão e as regras de só Wi-Fi e só carregando.

## Passos

1. Abra a aba **Backup** e leia o estado atual antes de mudar as configurações do sistema. Confirme o espaço de trabalho ativo e se o app indica espera por carregador, Wi-Fi ou conexão.
2. Em **Ajustes do backup** no celular, confira **Backup automático**, **Somente Wi-Fi**, **Somente carregando** e **Enviar bloqueado**. Anote os valores originais.
3. Confira as configurações de segundo plano e bateria do sistema para o dosya. Os nomes variam conforme o sistema e o fabricante. Use os rótulos do sistema instalado, sem presumir um caminho de menu universal.
4. Para um teste controlado, mantenha o dosya aberto, conecte a energia e faça backup de um item sem dados sensíveis. **Iniciar backup** inicia uma execução manual: ignora a exigência de carregamento nessa execução. Confirmar o uso de dados móveis pode dispensar temporariamente a regra de só Wi-Fi, sem alterar as preferências salvas.
5. Confira a cópia na nuvem em **Arquivos** antes de excluir algo do celular. Reative as restrições desejadas após o teste.


**Limites em segundo plano**

O dosya solicita um intervalo mínimo de 15 minutos em segundo plano, mas o sistema define os horários reais. O iOS dá à tarefa agendada cerca de 120 segundos para a preparação temporária. **Enviar bloqueado** ativa o transporte nativo com o aparelho bloqueado onde há suporte. Ele não está disponível no Expo Go. O Android usa um serviço em primeiro plano durante o trabalho ativo.

Não espere um reinício imediato após mudar as configurações de bateria. Ainda são necessários uma janela permitida, rede, acesso à biblioteca de fotos, acesso ao espaço de trabalho e armazenamento.

## Resultado esperado

O item de teste avança com o app aberto e o aparelho ligado à energia. O trabalho automático posterior retoma quando as regras salvas do dosya e o agendador do sistema permitirem.

## Guias relacionados

- [Tentar de novo os itens de backup com falha](/files/mobile-backup-retry-failed)
- [Resolver problemas de backup em segundo plano](/troubleshooting/mobile-background-backup)
