---
{
  "articleId": "hc-contacts-restore",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar contatos no celular",
  "summary": "Adicione contatos do vCard escolhido ou do último backup. Entenda duplicatas e falhas parciais e confira com segurança a quantidade exata adicionada ao celular.",
  "category": "files",
  "articleSlug": "contacts-restore",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/app/(tabs)/(files)/file/[id].tsx em 2026-10-14. Agendas em produção não foram alteradas. Revisão pontual da busca de pastas em 2026-10-22: apps/mobile/src/backup/folders.ts busca esta instalação, seu nome antigo de aparelho e depois pastas de outros aparelhos. apps/mobile/app/contacts.tsx escolhe o .vcf com maior created_at apenas na primeira pasta Contacts encontrada.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "restaurar contatos",
    "backup de contatos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "ab72c82e2b59b8b5a17782d506c7939524de3868655af3fe1f510a4fed755fbe"
}
---
A restauração adiciona registros de um vCard do dosya. Ela nunca os mescla aos contatos existentes. Por isso, restaurar o mesmo backup duas vezes pode criar duplicatas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" alt="Restauração que adiciona contatos, com seleção do último backup, inserções em sequência, falhas parciais e risco de duplicatas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o vCard antes de adicionar registros: se um contato posterior falhar, as adições anteriores não são desfeitas. <a class="workflow-map-full" href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-restore-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-restore-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolher uma origem

**Restaurar do último backup** busca nas pastas **Mobile Backup** do espaço de trabalho ativo: primeiro as desta instalação, depois as do nome antigo do aparelho e então as de outros aparelhos, por nome. Usa a primeira pasta de aparelho que contém **Contacts**, solicita até 500 itens nela, mantém arquivos .vcf e escolhe o arquivo com o maior valor de created_at dentro dessa pasta. Não compara datas de backup entre aparelhos. Se não encontrar conteúdo, informa **Sem backup de contatos**. Esse caminho exige uma URL para download.

Para um vCard específico, abra-o em Arquivos no celular e selecione **Restaurar no celular**. A ação aparece para extensão .vcf ou tipo MIME text/vcard. Os bytes da prévia no modo só visualização permitem restaurar mesmo quando salvar uma cópia está desativado. Se houver bloqueio completo, desbloqueie primeiro.

## Passos

1. Confira a data do arquivo, alguns nomes e a contagem.
2. Conceda a permissão de contatos para inserir registros.
3. Escolha restaurar do último backup ou a ação **Restaurar no celular** do arquivo selecionado.
4. Mantenha o dosya ativo enquanto as adições ocorrem em sequência.
5. Leia **N contatos adicionados** ou o resultado parcial **N contatos adicionados, M falharam**.
6. Confira nomes, telefones e e-mails no app de contatos do celular.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Página do dosya que identifica o app no celular que insere os registros vCard da nuvem na agenda." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>A restauração ocorre no celular porque cada cartão lido é entregue ao provedor de contatos do aparelho. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada cartão compatível vira um novo contato com os valores de nome, telefone e e-mail lidos. Propriedades desconhecidas são ignoradas, e uma falha de inserção não interrompe os cartões seguintes.

Não há reversão atômica nem função de desfazer no dosya. As adições anteriores ficam no celular, e a origem na nuvem permanece intacta. Remover as adições no app de contatos pode sincronizar essa remoção com o provedor.

## Solução de problemas

- **A permissão foi negada.** Ative o acesso nas configurações do aparelho.
- **Nenhum backup encontrado.** Confira o espaço de trabalho ativo e a pasta do aparelho ou abra um arquivo diretamente.
- **0 contatos adicionados.** Confirme os blocos completos BEGIN:VCARD e END:VCARD.
- **Alguns falharam.** Não há lista de falhas por contato. Compare manualmente.
- **A restauração falhou.** Confira o acesso ao arquivo, o bloqueio, a rede e a permissão para baixar antes de repetir, pois isso pode duplicar os contatos já adicionados.

## Guias relacionados

- [Permissões no celular](/account/mobile-permissions)
- [Configurações de backup no celular](/files/mobile-backup-settings)
