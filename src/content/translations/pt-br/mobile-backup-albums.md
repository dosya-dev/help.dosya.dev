---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher álbuns para backup no celular",
  "summary": "Selecione pastas do Android ou álbuns do iPhone, entenda o acesso parcial à biblioteca e confira quais mídias do aparelho entram nas próximas varreduras de backup.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código-fonte local em apps/mobile/app/backup-folders.tsx e apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts, settings.ts e nos testes unitários correspondentes. Esta revisão do artigo ainda não foi para produção.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "álbuns de backup no celular",
    "backup de pastas do aparelho",
    "seleção de álbuns de fotos",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
A opção **Pastas do aparelho** restringe a parte da biblioteca de fotos avaliada nas próximas varreduras. O Android mostra grupos de mídia como Camera, Screenshots, Downloads e pastas de apps de conversa. O iPhone mostra álbuns que podem ter itens em comum.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Fluxo de seleção de álbuns e pastas do aparelho com cobertura de todas as pastas, lista de inclusão e aviso de seleção vazia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha as origens acessíveis cujas fotos e vídeos podem entrar nas próximas varreduras de backup. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Acesse **Ajustes → Backup → Pastas do aparelho**. A tela lê a biblioteca e mostra **Lendo sua biblioteca…** enquanto carrega os dados dos álbuns.
2. Confira o nome de cada pasta ou álbum e a contagem **N itens**. Origens vazias não aparecem. As maiores aparecem primeiro.
3. Em **Pastas do aparelho**, ative só as origens que você quer incluir. O rodapé informa o número de itens selecionados em relação ao total acessível.
4. Mantenha todas as opções ativas para usar **Todas as pastas**. Nesse modo, novas pastas do Android e álbuns criados depois entram automaticamente.
5. Se você desativar todas as opções, o app salva uma lista de inclusão vazia e mostra **Nenhuma pasta selecionada, então não haverá backup. Ative ao menos uma.** Ative ao menos uma origem antes de esperar outro envio.
6. Volte à aba Backup. Alterar os filtros remove as linhas de varredura pendentes e redefine o marco de varredura. Na próxima execução, a biblioteca acessível é reavaliada com a nova seleção. O trabalho já na fila ou enviado permanece como está.

Numa instalação nova no Android, o dosya procura grupos Camera ou DCIM e os seleciona por padrão. Se não encontrar um grupo de câmera reconhecível, inclui todas as pastas e pede que você confira a seleção uma única vez, em vez de excluir mídias sem avisar. Instalações anteriores aos filtros também mantêm a cobertura ampla até você escolher.

No iPhone, o padrão é toda a biblioteca acessível. Os álbuns podem ter itens em comum. Uma mídia pode pertencer a vários álbuns ou a nenhum. Ao varrer álbuns selecionados, o app usa um conjunto por execução para impedir que a mesma mídia seja incluída duas vezes. Selecionar dois álbuns com a mesma foto não cria duas cópias na nuvem.

O acesso permitido pelo sistema é o limite máximo. Com Limited Photos no iOS ou acesso a fotos selecionadas no Android 14, o dosya só lista os itens liberados para o app, mesmo com **Todas as pastas**. A aba Backup mostra **Acesso limitado às fotos** e pode abrir as configurações do aparelho para ampliar esse acesso. Se o app não conseguir ler nenhum álbum, a tela mostra **Nenhuma pasta encontrada. Permita acesso às fotos para escolher o conteúdo do backup.**

A seleção de pastas não define o caminho na nuvem. Os itens elegíveis continuam em `Mobile Backup/<device name>/Camera Roll/YYYY/MM`, dentro de cada espaço de trabalho configurado. Retirar uma pasta do aparelho da cobertura não exclui suas cópias na nuvem nem os originais no celular.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opções de instalação do app para celular para testar a seleção de pastas no Fotos do iPhone ou no MediaStore do Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>O funcionamento dos álbuns segue o modelo da biblioteca de mídia do app instalado para iOS ou Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A cobertura na tela Backup reflete as origens selecionadas e liberadas pelo sistema. Um item novo e elegível numa origem ativa entra na fila na próxima execução permitida. Um item novo presente só numa origem desativada fica fora do escopo do backup.

Para conferir, use dois itens inofensivos recém-criados, em vez de arquivos antigos na nuvem: coloque um numa origem incluída e o outro apenas numa origem excluída. Os envios existentes continuam visíveis, seja qual for a seleção atual.

## Guias relacionados

- [Começar a copiar a biblioteca do celular](/files/mobile-photo-backup)
- [Configurar regras de mídia e destino](/files/mobile-backup-settings)
