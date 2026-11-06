---
{
  "articleId": "hc-contacts-source",
  "locale": "pt-br",
  "revision": 1,
  "title": "Controlar quais contatos do celular entram no backup do dosya",
  "summary": "Entenda quais contatos entram no backup do dosya, confira a agenda do celular antes de exportar e crie uma cópia vCard verificada no espaço de trabalho ativo na nuvem.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código-fonte local atual da tela Contatos, do fluxo de permissões, da leitura paginada da agenda, da exportação vCard, do caminho de pastas no espaço de trabalho e da restauração em 2026-10-14.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "escolher conta para backup de contatos",
    "backup dos contatos do celular na nuvem",
    "backup vCard",
    "backup de contatos no celular",
    "contatos do dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
O dosya faz backup dos contatos que o celular disponibiliza pela permissão de acesso à agenda do sistema. O app para celular atual não tem seletor de contas Google, iCloud, Exchange, SIM nem de contatos apenas locais. Ao tocar em **Fazer backup dos contatos**, o dosya lê todos os contatos disponíveis para o app e os grava num só arquivo `.vcf`.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Mapa da interface para permitir acesso aos contatos e criar um backup vCard." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa da interface: confirme o espaço de trabalho, permita acesso aos contatos, inicie o backup e confira o arquivo vCard datado. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

### Confira a origem antes do backup

1. Abra o app de contatos do celular e confira os contatos disponíveis no aparelho.
2. Se o app permitir filtrar por conta ou lista, use essa visualização para entender de quais contas vêm os registros. Uma lista filtrada no app de contatos não muda necessariamente o que outros apps podem ler.
3. Mescle ou remova duplicatas indesejadas da agenda antes do backup, se não quiser incluí-las.
4. No dosya, confirme o espaço de trabalho ativo. Os backups de contatos são gravados nele, em **Mobile Backup → [device name] → Contacts**.
5. Abra **Ajustes → Contatos** no dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opções de download do dosya para iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Use a versão atual lançada do app para celular para fazer backup dos contatos. O fluxo de trabalho de Contatos roda no celular porque precisa da permissão de acesso à agenda do aparelho. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos: permitir acesso e criar o backup vCard

1. Leia a explicação da permissão na tela **Contatos**.
2. Toque em **Permitir acesso aos contatos** e aprove a solicitação do sistema operacional. O dosya faz o pedido nesta tela para você entender a necessidade do acesso antes de aparecer a caixa de diálogo do sistema.
3. Toque em **Fazer backup dos contatos**.
4. Aguarde a confirmação com o número de contatos na fila e o nome do arquivo gerado, como `contacts-2026-10-14.vcf`.
5. Confira **Last backup** na tela Contatos. Depois, navegue pelo espaço de trabalho ativo para confirmar que o novo arquivo está na pasta **Contacts**.

O vCard contém os nomes dos contatos e os números de telefone e endereços de e-mail disponíveis. Fotos e metadados do provedor da conta não entram nessa exportação. O dosya lê a agenda em páginas, mas mesmo uma lista grande é exportada em um único arquivo.

## Fazer backup de uma só conta

Como o dosya não tem seletor de origem, não presuma que uma lista filtrada no app de contatos do celular limite a exportação. Se precisar do backup de um só provedor, exporte os contatos dessa conta pelo provedor ou pelas ferramentas de gerenciamento de contatos do celular em um `.vcf` separado. Depois, envie esse arquivo ao dosya. Assim, você mantém o escopo desejado sem excluir temporariamente contatos do aparelho.

## Solução de problemas

### Se faltar acesso aos contatos

Se o acesso foi recusado, a tela do dosya orienta você a ativá-lo nas configurações do aparelho. Abra as configurações do sistema para o app dosya, permita acesso aos contatos, volte ao dosya e reabra **Contatos**. A tela confere a permissão de novo sempre que você volta a ela.

Antes de usar **Restaurar do último backup**, lembre-se de que a restauração adiciona registros ao celular sem mesclá-los aos contatos existentes. Confira o último `.vcf` primeiro, pois restaurar o mesmo backup duas vezes pode criar duplicatas.

## Resultado esperado

A tela Contatos mostra um horário recente em **Last backup**, e o espaço de trabalho ativo contém um vCard datado em **Mobile Backup → [device name] → Contacts**.

## Limites e detalhes importantes

O dosya exporta todos os contatos disponibilizados pelo sistema operacional e não tem seletor por conta. A restauração adiciona registros sem mesclar. Por isso, pode haver contatos duplicados.

## Guias relacionados

- [Gerenciar permissões no celular](/account/mobile-permissions)
- [Escolher as configurações de backup no celular](/files/mobile-backup-settings)
