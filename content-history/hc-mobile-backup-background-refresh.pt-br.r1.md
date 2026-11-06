---
{
  "articleId": "hc-mobile-backup-background-refresh",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retomar o backup do celular em segundo plano",
  "summary": "Retome o backup automático na nuvem quando o dosya parar de avançar em segundo plano. Confira configurações de backup, regras de rede, condições de energia e envios com a tela do iPhone bloqueada.",
  "category": "files",
  "articleSlug": "mobile-backup-background-refresh",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual em 2026-10-14: regras do backup automático, registro de tarefas em segundo plano, transporte com tela bloqueada no iOS, mensagens de status do Backup e comportamento dos alertas.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "retomar backup do celular em segundo plano",
    "backup automático na nuvem",
    "envio de fotos em segundo plano",
    "backup com iPhone bloqueado",
    "backup do Android em segundo plano"
  ],
  "sourceRevision": 2,
  "sourceHash": "d7a8aebd4f48d5eb71e9fa4a187e359686b0bed3ec6f1a92f81e7c1c7f1b6ff0"
}
---
O backup automático no celular ocorre quando você está conectado ao dosya, **Backup automático** está ativo e o aparelho atende às regras de rede e energia escolhidas. O sistema decide quando ceder tempo ao trabalho em segundo plano. Por isso, o progresso pode vir em lotes, em vez de começar logo após cada foto.

<figure class="help-screenshot"><a href="/screenshots/mobile-background-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-background-backup-map-2026-10-14.webp" alt="Mapa da interface de configurações de backup automático, rede, energia e tela bloqueada do iPhone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: o backup automático depende das regras de rede e energia escolhidas. O iPhone inclui Upload while locked. <a href="/screenshots/mobile-background-backup-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

1. Abra o dosya e selecione **Backup**.
2. Leia o status ao redor do anel de progresso e os itens em **Things need attention**.
3. Se aparecer **Aguardando Wi-Fi**, conecte-se ao Wi-Fi ou abra **Ajustes → Ajustes do backup** e desative **Somente Wi-Fi**.
4. Se o status indicar espera pelo carregador, conecte a energia ou desative **Somente carregando**.
5. Se aparecer **Backup pausado**, toque nessa linha ou no botão de backup. Uma execução manual limpa a pausa salva e tenta processar a fila de novo.
6. Confirme que **Conteúdo do backup** inclui ao menos uma pasta do aparelho e os tipos de foto ou vídeo esperados.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página móvel do dosya sobre backup automático de fotos e disponibilidade do app para celular." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O backup do dosya no celular foi projetado para continuar após a configuração. A página Backup continua sendo a referência para conferir pausas e progresso. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos: retomar o backup em segundo plano

Abra **Ajustes → Ajustes do backup** e confirme:

- **Backup automático** está ativo.
- **Somente Wi-Fi** corresponde à rede em uso.
- **Somente carregando** corresponde ao estado de energia do celular.
- No iPhone, **Enviar bloqueado** está ativo se você quiser que o serviço nativo de transferência em segundo plano envie os arquivos já preparados com o celular bloqueado.

No iPhone, mantenha o dosya no seletor de apps e conecte o celular à tomada para um primeiro backup grande. Quando há tarefas nativas em segundo plano ativas, a página Backup mostra **Uploading in the background**. Forçar o fechamento pode impedir que o app receba as oportunidades normais de trabalho em segundo plano.

Nas duas plataformas, confira as configurações do sistema para o dosya se a atividade em segundo plano tiver sido restringida. Permita atividade em segundo plano e acesso a dados. Remova restrições de bateria que suspendam explicitamente o dosya. Os nomes dos controles variam conforme o fabricante do celular e a versão do sistema.

## Fazer um teste controlado

1. Adicione uma foto nova e não confidencial a uma pasta incluída.
2. Abra o dosya, volte a **Backup** e toque uma vez no botão de backup.
3. Espere o item ser incluído na varredura ou começar a ser enviado e saia do dosya sem forçar seu fechamento.
4. Reabra o app e confira a contagem de cobertura e a atividade mais recente.

O teste dá certo quando o item novo é marcado como enviado e continua disponível no espaço de trabalho ativo do dosya. Se funcionar só com o app visível, confira de novo as permissões de segundo plano do sistema e a opção **Enviar bloqueado** no iPhone.

## Solução de problemas

Bateria fraca pode impedir o início automático. Perda de rede, limite de armazenamento do espaço de trabalho, participação revogada nesse espaço ou falta de permissão de envio também podem pausar o mecanismo. O dosya mostra pausas fatais na página Backup e pode enviar a notificação **Backup pausado**. Abra a notificação, corrija a causa indicada e tente de novo manualmente uma vez.

## Resultado esperado

Um item novo de teste é enviado depois que o app sai do primeiro plano. A página Backup deixa de mostrar pausas por regras ou falhas fatais.

## Limites e detalhes importantes

O sistema controla os horários exatos em segundo plano. O dosya pode preparar e registrar esse trabalho, mas não promete uma execução imediata após cada foto nova.

## Guias relacionados

- [Tentar de novo os itens de backup com falha](/files/mobile-backup-retry-failed)
- [Resolver problemas de backup em segundo plano](/troubleshooting/mobile-background-backup)
