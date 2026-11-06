---
{
  "articleId": "hc-storage-usage",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender o uso do armazenamento e as recusas por cota",
  "summary": "Confira o armazenamento do espaço de trabalho ativo, considere versões e lixeira e escolha uma forma segura de limpar dados ou ampliar a capacidade.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão do código em 2026-10-14 com base em apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts e seus testes de cota e retenção. As capturas de tela usam dados fictícios isolados de 5 GB. Não houve acesso a dados de cobrança de produção.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "armazenamento cheio",
    "uso do armazenamento",
    "cota excedida",
    "armazenamento da lixeira",
    "armazenamento de versões",
    "limite do espaço de trabalho",
    "limite de armazenamento por membro",
    "espaço livre"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
O indicador de armazenamento mostra o espaço de trabalho ativo. Já os direitos de uso do proprietário formam uma cota comum a todos os espaços de trabalho dele. O servidor só aceita novos bytes se houver espaço tanto na conta quanto no espaço de trabalho ativo. O limite de **Armazenamento por membro** pode restringir ainda mais o envio.

Cada versão de arquivo mantida conta pelo tamanho total armazenado. Os itens em **Excluídos** também consomem cota para permitir a restauração. A retenção automática na lixeira é de **7 dias** para um proprietário cujo plano efetivo é o Free e **30 dias** para um proprietário com plano pago. Usar **Excluir permanentemente** manualmente encerra a recuperação antes.

## Antes de começar

- Confirme o nome do espaço de trabalho ativo. Trocar de espaço de trabalho muda os valores da barra lateral e do painel.
- Guarde uma cópia de tudo de que possa precisar. A restauração não desfaz a exclusão permanente nem recupera dados cuja retenção expirou.
- Registre o erro exato do envio antes de limpar sua linha da fila.
- Consulte o plano, adicionais e concessões em **Cobrança**. O valor padrão do código para o Free é **5 GB**, mas o catálogo atual e os direitos de uso da conta determinam o valor exibido.
- Se não puder ver as configurações do espaço de trabalho, pergunte ao proprietário ou administrador sobre **Limites máximos**.

## Etapas: examinar o espaço de trabalho ativo

1. Leia **Armazenamento** no fim da barra lateral. O indicador mostra a capacidade usada e o total efetivo do espaço de trabalho ativo.
2. Abra o **Painel** e encontre **Armazenamento usado** e **Distribuição do armazenamento**.
3. Anote qualquer valor explícito **na lixeira**. Os itens excluídos podem ser restaurados porque ainda ocupam armazenamento.
4. Compare as barras por categoria com o total. Elas agrupam bytes atuais e da lixeira por tipo. Versões antigas mantidas podem elevar o total acima da soma estimada pelos nomes dos arquivos atuais.
5. Se o espaço de trabalho for de uma equipe, confira **Uso da equipe** e regras de armazenamento por membro. Seus arquivos visíveis podem não ser o único consumo da cota comum.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Painel do dosya no espaço de trabalho fictício Storage review: 5 GB usados, 1 GB na lixeira e barras por categoria." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Este exemplo controlado está cheio com 5 GB e identifica 1 GB na lixeira. Uma versão antiga mantida do arquivo compactado explica o uso além dos dois arquivos atuais. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: identificar o limite que recusou o envio

1. Leia o erro completo da linha em **Envios → Fila de envios**.
2. Se disser que a capacidade do plano foi usada **em todos os seus espaços de trabalho**, confira todos os espaços de trabalho de sua propriedade. Um espaço de trabalho ativo quase vazio pode ser bloqueado pelo uso da conta em outros.
3. Se citar **este espaço de trabalho** e um limite de armazenamento, peça ao proprietário ou administrador que confira **Configurações → Limites máximos → Limite total de armazenamento do espaço de trabalho**.
4. Se citar um limite por membro, confira **Armazenamento por membro** e qual membro enviou os dados mantidos.
5. Se citar tamanho máximo de arquivo ou tipo bloqueado, limpar o armazenamento não resolve essa outra regra. Siga a regra indicada.
6. Após corrigir o limite aplicável, tente reenviar uma vez o arquivo da linha com falha enquanto o arquivo original ainda estiver disponível.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Fila de envios do dosya com recusa exata por armazenamento de toda a conta para um ZIP fictício new-export em uma conta cheia de 5 GB." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>O erro cita o limite de toda a conta: <strong>5 GB of 5 GB across all your workspaces</strong>. Leia a mensagem atual, pois o plano sugerido e os valores podem mudar. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Etapas: liberar armazenamento com segurança

1. **Confira primeiro os arquivos atuais.** Baixe ou preserve de outra forma tudo que sua política de retenção exigir.
2. **Confira o histórico de versões.** Abra o menu do arquivo e escolha **Histórico de versões**. Por padrão, o espaço de trabalho mantém no máximo **10 versões por arquivo**, salvo se a configuração definir outro limite positivo ou modo ilimitado. Versões do plano Free com mais de **7 dias** também podem ser removidas. A versão mais recente é sempre mantida.
3. **Confira Excluídos.** Abra **Arquivos → Excluídos**. A ação Excluir comum moveu esses itens para a lixeira e não liberou seus bytes.
4. **Restaure exclusões por engano antes de eliminar dados.** Restaurar não exige cota extra de armazenamento, pois os bytes da lixeira nunca saíram da contagem.
5. **Exclua permanentemente só os itens verificados.** Use **Excluir permanentemente** nos itens selecionados da lixeira se quiser removê-los agora. Isso remove as versões armazenadas e libera seus bytes medidos. Não é possível desfazer pelo dosya.
6. Atualize os valores do espaço de trabalho após a limpeza terminar. Se a política exigir manter os dados, amplie a capacidade ou peça ao proprietário que ajuste uma cota mais restritiva do espaço de trabalho em vez de excluí-los.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Janela de histórico de versões do dosya com versões mantidas de um arquivo de exemplo, seus números, tamanhos e ações." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Confira as versões mantidas antes da limpeza. O arquivo mais recente e todas as versões antigas ainda dentro da política consomem armazenamento. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Resultado esperado

Você consegue conciliar arquivos atuais, versões mantidas e lixeira do espaço de trabalho ativo com o total de armazenamento. Assim, identifica se o envio foi bloqueado pela capacidade da conta, limite do espaço de trabalho, limite por membro ou outra regra de arquivo.

Após uma exclusão permanente ou mudança de capacidade bem-sucedida, o espaço disponível correspondente aumenta e um envio permitido pode começar. Downloads normais podem continuar disponíveis com envios bloqueados, pois ler um arquivo existente não acrescenta bytes armazenados.

## Limites e regras de contagem

- Os direitos de uso do plano do proprietário valem para a conta e são compartilhados por todos os espaços de trabalho dele. Um limite explícito restringe mais aquele espaço de trabalho. Não cria armazenamento extra no plano nem reserva bytes dos demais espaços de trabalho.
- Toda versão mantida conta. Enviar uma versão nova acrescenta seu tamanho total, e não só a diferença em relação à anterior.
- Arquivos e pastas na lixeira contam até a exclusão permanente. Assim, restaurá-los não exige capacidade que possa ter sido reutilizada nesse intervalo.
- A retenção programada remove versões do plano Free com mais de 7 dias, sempre mantendo a mais recente. Itens da lixeira podem ser removidos após 7 dias no Free ou 30 dias em planos pagos. A rotina diária não garante a exclusão em um minuto exato.
- Indicações de armazenamento e registros de cota podem ficar em cache por até **60 segundos**. Atualize após a exclusão permanente terminar, mas não duplique ações de limpeza nesse intervalo.
- Prévias em cache e fragmentos de transferência são detalhes internos. Use o valor de armazenamento do produto e a recusa exata, em vez de estimar só pelos nomes locais.
- A capacidade de armazenamento é separada das cotas diárias de transferência ou requisições. Limites de protocolo e de links de compartilhamento do plano Free podem pausar transferências sem indicar armazenamento cheio.

## Solução de problemas

**O total do painel é maior que meus arquivos atuais.** Confira versões mantidas, Excluídos, outros membros da equipe e outras categorias de arquivo. Versões antigas e lixeira podem explicar bytes ausentes da lista principal de arquivos ativos.

**Excluí arquivos, mas o armazenamento não diminuiu.** A ação **Excluir** comum os move para Excluídos, onde continuam contando. Use **Excluir permanentemente** só após verificar. Aguarde o prazo do cache de cota terminar antes de concluir que o contador está desatualizado.

**O espaço de trabalho ativo parece vazio, mas o erro cita todos eles.** O plano do proprietário é comum a seus espaços de trabalho. Alterne entre eles e examine armazenamento, versões e lixeira.

**Consigo baixar, mas não enviar.** Um download lê um objeto existente. Um envio exige nova capacidade e passa pelas verificações das regras do espaço de trabalho. Leia a recusa do envio para identificar a condição que o limita.

**O arquivo é menor que o espaço livre exibido, mas é recusado.** Confira o espaço disponível na conta, o limite total do espaço de trabalho, armazenamento por membro, tamanho máximo de arquivo e regras de tipo. Vale o menor espaço disponível aplicável.

**A exclusão permanente terminou, mas o valor parece errado.** Atualize uma vez após a operação terminar e confirme o espaço de trabalho ativo. Registre horário, espaço de trabalho, itens excluídos e valores atuais. Depois, [fale com o suporte](/troubleshooting/contact-support) sem enviar conteúdo privado dos arquivos.

**A recusa diz que o espaço de trabalho tem um limite.** A forma exata é `This workspace has a N GB storage limit and this doesn't fit.` O proprietário ou quem tem uma função com **Alterar limite total de armazenamento** pode aumentá-lo só dentro dos direitos de uso ainda não alocados do proprietário.

**A mensagem cita todos os seus espaços de trabalho.** Isso identifica a cota comum da conta do proprietário. Excluir dados do espaço de trabalho ativo ajuda, mas os bytes de outros espaços de trabalho dele, suas versões e Excluídos consomem os mesmos direitos de uso.

## Perguntas frequentes

### Versões antigas contam no armazenamento?

Sim. Cada versão mantida conta pelo tamanho total armazenado até ser removida pela limpeza de versões ou exclusão permanente do arquivo.

### Arquivos excluídos contam no armazenamento?

Sim, enquanto estiverem em Excluídos. Seus bytes são liberados na exclusão permanente dos itens, por uma ação autorizada ou pelo processo de retenção aplicável.

### Por que consigo baixar arquivos, mas não enviar mais?

Baixar lê dados já armazenados. Um envio acrescenta bytes e é recusado se exceder as regras da conta, do espaço de trabalho, do membro ou do arquivo.

### Restaurar um arquivo excluído exige espaço livre?

Não é preciso reservar armazenamento extra para restaurar, pois o arquivo na lixeira continuou contando enquanto estava excluído.

### Quando os dados excluídos deixam de contar?

Logo após uma exclusão permanente autorizada atualizar o uso medido, ou quando a rotina de retenção remover um item elegível. Só mover um arquivo para Excluídos não reduz a contagem.

## Guias relacionados

- [Entender as cotas do plano Free](/account/free-plan-allowances)
- [Enviar arquivos grandes com o armazenamento disponível](/uploading/large-files)
- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Usar o histórico de versões](/files/version-history)
- [Restaurar um arquivo ou pasta excluído](/files/restore-deleted)
