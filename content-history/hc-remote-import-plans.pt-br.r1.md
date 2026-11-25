---
{
  "articleId": "hc-remote-import-plans",
  "locale": "pt-br",
  "revision": 1,
  "title": "Consultar planos e cotas de importação",
  "summary": "Veja a exigência de plano pago, a cota do proprietário do espaço de trabalho, a renovação mensal e o limite do teste grátis.",
  "category": "integrations",
  "articleSlug": "remote-import-plans",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "cota de importação",
    "plano pago",
    "limite do teste grátis"
  ],
  "sourceRevision": 1,
  "sourceHash": "5d4b874801a739609ef1b78dbcf95949dbd7374b2b67485f484944dde033b10b"
}
---
A importação remota está disponível em planos pagos. Vale o plano do proprietário do espaço de trabalho de destino. Comprar um plano para outro membro não altera a cota de importação do proprietário.

Essas cotas se aplicam a cópias feitas nos servidores do dosya. [Transferências feitas com rclone no computador](/integrations/rclone) seguem outro procedimento e seus próprios limites de armazenamento e transferência.

## Etapas: confira sua cota mensal

Abra **Importar de outra nuvem** no espaço de trabalho de destino. A faixa **Este mês** mostra o uso atual e quantas importações podem ocorrer ao mesmo tempo.

A cota regular de importação é renovada no começo de cada mês calendário em UTC. Ela é separada do armazenamento necessário para manter os arquivos importados. O uso e os trabalhos em execução contam em todos os espaços de trabalho da mesma pessoa. Uma importação em outro espaço pode afetar a cota ou vaga disponível aqui.

Quando a cota acabar, espere o próximo mês antes de iniciar outra importação. Arquivos já copiados permanecem no destino. Confira-os antes de repetir o trabalho.

## Testes grátis

Um teste grátis tem um limite pequeno para todo o período, mostrado como **Cota do teste grátis**. Não recebe uma nova cota mensal durante o teste. Se acabar, confira a situação de pagamento do proprietário antes de tentar de novo.

## Se o início estiver bloqueado

- **Ver planos** significa que o proprietário precisa de um plano pago elegível.
- **Atualizar pagamento** significa que o pagamento precisa ser corrigido antes de novos trabalhos.
- Um aviso de importação em andamento significa que é preciso esperar uma vaga. Você pode preparar e testar a próxima conexão enquanto isso.
- Se não foi possível conferir o plano, tente novamente mais tarde. Isso não confirma necessidade de upgrade.

Consulte a [solução de problemas](/integrations/remote-import-troubleshoot) para cada recusa. Quando houver acesso, siga [Iniciar uma importação](/integrations/remote-import-start).

## Resultado esperado

A página indica se o proprietário pode iniciar outra cópia e mostra o período de uso. O início bloqueado permanece indisponível até resolver plano, pagamento, cota ou trabalhos em execução.

## Guias relacionados

- [Importar de outra nuvem](/integrations/remote-import)
- [Corrigir uma importação com erro](/integrations/remote-import-troubleshoot)
- [Executar rclone no computador](/integrations/rclone)
