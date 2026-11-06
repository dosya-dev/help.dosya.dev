---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "pt-br",
  "revision": 1,
  "title": "Permita acesso às fotos para fazer backup no celular",
  "summary": "Permita acesso total ou só às fotos selecionadas para o backup no celular. Entenda o que cada opção expõe e atualize o dosya após mudar a configuração do sistema.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx e testes de permissões e varredura. Nenhuma biblioteca de aparelho nem backup em produção foi aberto.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "permitir acesso às fotos no celular",
    "configuração e permissões no celular",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
A permissão de fotos controla quais fotos e vídeos locais o dosya encontra para backup. Só permitir acesso não envia nada. A execução do backup e suas configurações de destino continuam definindo o que sai do aparelho.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de permissão da biblioteca de fotos com acesso total, seleção limitada, recusa e a tela Backup atualizada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A permissão define quais mídias locais o dosya pode examinar. Ela não inicia um envio por si só. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Na primeira configuração, leia **Ativar backup de fotos** e escolha **Continuar**. Essa ação abre a janela real de permissão do iOS ou Android. O dosya não pede acesso às fotos só por mostrar a explicação.
2. Escolha acesso total para considerar todas as fotos e vídeos elegíveis. Escolha acesso só às fotos selecionadas ou acesso limitado para que o dosya só veja as mídias que você escolher.
3. Conclua a configuração do backup ou abra a aba **Backup** depois. Se negar acesso, aparece **Permitir acesso às fotos** com a explicação de que a permissão é necessária para os originais em resolução total.
4. Se a página de Backup mostrar **Acesso limitado às fotos**, toque nessa opção para abrir as configurações do aparelho. Amplie ou substitua ali a seleção permitida.
5. Volte a **Backup**. Sempre que volta a ficar em foco, a tela confere se o acesso está permitido e se é limitado. Depois, recalcula a contagem da biblioteca com os filtros atuais de fotos, vídeos, pastas e datas.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência de disponibilidade do dosya para celular e permissões de backup da biblioteca de fotos no iOS e Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>As duas plataformas móveis compatíveis podem permitir acesso total ou só às mídias selecionadas. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O iOS atual chama o acesso parcial de **Limited**. O Android 14 mostra **Select photos**. O módulo da biblioteca trata ambos como acesso limitado. A varredura pede lotes de **100 itens**, dos mais novos aos mais antigos. Lê IDs e metadados antes de obter os dados do arquivo. Um item inacessível do iCloud ou da seleção limitada é ignorado como ilegível, ficando para uma nova tentativa em outra execução.

Alterar o acesso não exclui nada do armazenamento na nuvem. Remover a permissão impede novas varreduras e pode deixar os totais de cobertura indisponíveis. Os originais já enviados permanecem no espaço de trabalho de destino, a menos que você os exclua lá.

## Resultado esperado

A tela de Backup deixa de mostrar **Permitir acesso às fotos**. Com acesso total, ela pode contar toda a biblioteca permitida. O acesso limitado continua funcionando, mas mostra **Só as fotos selecionadas têm backup. Toque para permitir acesso total nas configurações.**

## Solução de problemas

**A janela do sistema não reaparece.** O iOS e o Android podem mostrar a solicitação só uma vez. Abra as configurações do app dosya.dev no aparelho e altere Photos/Photos and videos ali.

**Algumas mídias permitidas ainda falham.** Um original do iCloud pode não baixar, uma URI local pode ser ilegível ou um arquivo pode informar zero bytes. O Android espera **1,5 segundo** e confere mais uma vez o item de tamanho zero. Itens não resolvidos ficam para outra execução.

**Nada fica selecionado após conceder a permissão.** Confira **Escolher o conteúdo do backup**. Um filtro de pastas no modo de inclusão, sem nenhuma pasta escolhida, é uma seleção vazia válida. É preciso incluir ao menos uma pasta para que a execução encontre mídias.

## Guias relacionados

- [Instale uma versão compatível com backup de fotos](/account/mobile-install)
- [Compare todas as permissões do celular](/account/mobile-permissions)
