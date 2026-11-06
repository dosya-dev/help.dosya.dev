---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "pt-br",
  "revision": 1,
  "title": "Troque de celular sem perder as cópias na nuvem",
  "summary": "Confirme que o celular antigo concluiu os envios, revogue a sessão, entre no novo aparelho e refaça as configurações locais de backup sem duplicatas.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado em 2026-10-14: apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts e API de sessões. Nenhuma migração real de celular nem espaço de trabalho em produção foi testado.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "trocar celular backup na nuvem",
    "mover dosya para um novo iPhone",
    "migrar backup de fotos no Android",
    "manter fotos na nuvem",
    "revogar sessão do celular antigo"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
Os arquivos que chegaram a um espaço de trabalho do dosya pertencem à conta, não ao celular que os enviou. Após o login, o novo aparelho pode acessar essas cópias na nuvem. A fila de envios, o registro de backup, as permissões, as pastas selecionadas e os controles de backup do aparelho antigo são dados locais. Eles não comprovam que o servidor recebeu todos os itens.

Conclua a conferência antes de apagar ou entregar o celular antigo na troca. Excluir um original local que nunca ficou com o status **Com backup** pode ser irreversível se não houver outra cópia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de troca de celular com conclusão do backup, conferência na nuvem, configuração do novo aparelho e revogação da sessão antiga." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira primeiro as cópias remotas, configure a nova biblioteca com cuidado e só revogue o celular antigo depois que o novo funcionar. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Mantenha os dois celulares ligados e conectados até conferir os arquivos importantes na nuvem por outro app com a conta conectada.
- No celular antigo, abra **Backup** e resolva as pausas por armazenamento, rede, permissões ou participação no espaço indicadas no status do mecanismo.
- Deixe **Excluir originais após o backup** desativado durante a conferência, a menos que já entenda e queira a confirmação de exclusão do sistema operacional.
- Saiba qual conta e espaço de trabalho do dosya recebem os backups. Outra conta ou um espaço com nome parecido mostrará outros arquivos.

## Passos

1. No aparelho antigo, abra **Backup** e aguarde o fim da varredura e dos envios. Confira na atividade mais recente as contagens de **com backup**, **já tinham backup**, **falharam** e **skipped large**.
2. Abra vários arquivos recentes e importantes no app web ou em outro app confiável do dosya. Confira os nomes, as prévias e o espaço de trabalho correto, sem depender só da porcentagem de conclusão.
3. Instale o dosya no novo celular pelo canal compatível com a plataforma e entre na mesma conta. Conclua a verificação em duas etapas, se solicitada.
4. Em **Arquivos**, selecione o espaço de trabalho original e abra os mesmos itens de amostra. O conteúdo na nuvem deve estar disponível antes de permitir acesso às fotos no novo celular.
5. Abra **Backup** e escolha o acesso às fotos do novo aparelho. A biblioteca, os álbuns ou o conjunto de fotos selecionadas podem ser diferentes dos do antigo.
6. Abra **Ajustes → Backup**. Refaça **Fotos**, **Vídeos**, **Pastas do aparelho**, **A partir de**, **Ignorar arquivos grandes**, **Backup automático**, **Somente Wi-Fi**, **Somente carregando** e os espaços de destino conforme necessário. Essas configurações não acompanham a conta.
7. Faça um pequeno backup manual e confira a atividade. O dosya compara impressões digitais dos arquivos em cada espaço de destino. Um arquivo correspondente entra na contagem **já tinham backup** e é vinculado sem reenviar os dados.
8. Quando o novo celular acessar os arquivos e fizer backup corretamente, abra **Ajustes**, toque no cartão da conta com nome e e-mail e escolha **Sessões**. Encontre a sessão do celular antigo pelo nome do aparelho e pela última atividade. Use o ícone de sair. A sessão atual é identificada por **Este aparelho** e não pode ser revogada nessa linha.
9. Se ainda tiver o celular antigo, use **Ajustes → Sair** nele também. Só apague o aparelho depois de conferir a nuvem e encerrar as sessões.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Referência de disponibilidade por plataforma para instalar o dosya em um novo iPhone ou celular Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Instale a versão correta para a plataforma no novo aparelho e use a conta do dosya já verificada. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O novo celular abre os arquivos conferidos na nuvem, usa permissões e configurações de backup recém-revisadas e registra sua própria sessão. O celular antigo perde o acesso futuro à conta após a revogação da sessão. Os arquivos no servidor permanecem nos espaços de trabalho durante todo o processo.

## O que não é transferido automaticamente

- O registro e o histórico de backup de cada espaço de trabalho ficam no celular. O novo aparelho reconstrói a cobertura ao examinar a biblioteca e conferir impressões digitais no servidor.
- Miniaturas em cache, arquivos baixados, envios preparados, estado do backup de contatos, espaço ativo e itens pendentes na fila são locais.
- A preferência de bloqueio biométrico vale para o aparelho inteiro. Configure-a no novo celular. Desinstalar o app antigo ou apagar o celular antigo remove a preferência local daquele aparelho.
- As permissões de fotos e notificações pertencem a cada instalação do sistema operacional. Uma permissão em um celular não dá acesso ao outro.
- Revogar uma sessão bloqueia aquela credencial. Isso não exclui a conta nem o armazenamento na nuvem. **Sair dos outros dispositivos** encerra todas as outras sessões de navegador e celular, mantendo conectado o celular que executa a ação.

## Solução de problemas

**Fotos recentes não aparecem na nuvem.** Volte ao celular antigo e confira tarefas com falha, ignoradas ou pendentes. Não apague o aparelho até conseguir abrir os itens ausentes em outro app.

**A nova varredura encontra milhares de candidatos.** Confira **A partir de**, os tipos de mídia e as pastas do aparelho antes de continuar. É normal ter um registro local novo. A comparação de impressões digitais no servidor impede o reenvio de conteúdo existente já verificado.

**Mesmo assim aparece uma duplicata.** O original pode ter mudado, perdido dados legíveis ou ido para outro espaço de trabalho. Compare o tamanho do arquivo e o destino. Use a revisão de duplicatas em vez de excluir sem conferir.

**O celular antigo ainda abre conteúdo em cache.** Revogar a sessão remotamente impede requisições autenticadas ao servidor. Apague o aparelho antigo ou desinstale o app para remover os dados já armazenados no cache local.

## Guias relacionados

- [Acompanhe o progresso do backup no celular](/files/mobile-backup-progress)
- [Confira e revogue sessões](/account/sessions)
- [Revise arquivos duplicados](/files/review-duplicates)
