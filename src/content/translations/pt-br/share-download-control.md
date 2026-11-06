---
{
  "articleId": "hc-share-download-control",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha o acesso a downloads de um link de compartilhamento",
  "summary": "Escolha o acesso normal a downloads, só visualização ou um limite de downloads ao criar um link dosya. Depois, teste o resultado para o destinatário.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Diálogo Share web atual, controles de só visualização e limite de downloads, lista Shared, painel de estatísticas, aplicação de regras ao destinatário e API de criação conferidos no código local e testes relevantes em 2026-10-14. Links web existentes não são editáveis na mesma URL. Mudar regras exige revogar e substituir. A captura de tela usa um arquivo de exemplo isolado. Correção pontual conferida em 2026-10-23 com base em apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corrigidos campos atuais de criação de conjunto e comportamento ZIP. Instruções genéricas de download foram qualificadas para não prometer controles ignorados em conjuntos nem versões derivadas universais de imagens. Data da revisão integral e capturas mantêm seu escopo original. Nenhuma ação de compartilhamento em produção foi feita.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "controle de downloads de arquivos compartilhados",
    "link de compartilhamento só para visualizar",
    "limitar downloads de arquivos",
    "compartilhar arquivos sem download",
    "compartilhamento seguro de arquivos na nuvem"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
O dosya permite escolher como o destinatário recebe um arquivo ou uma pasta compartilhados. Defina a política de download antes de gerar o link e teste a página final. O app web atual não edita a política de um link ativo na mesma URL. Mudar um link existente exige outro endereço.

## Antes de começar

- Confirme o espaço de trabalho ativo e o arquivo ou a pasta que deseja. Os controles de download deste fluxo de trabalho de criação não valem para conjuntos: o endpoint atual ignora só visualização e contagem de downloads. Use um link de arquivo ou pasta ou edite o conjunto criado no celular e confira os controles salvos antes da entrega.
- Decida se o destinatário precisa do original, de pré-visualização ou de downloads limitados.
- Use conteúdo não confidencial para testar uma política de entrega nova.
- Não inclua senhas nem URLs de compartilhamento não publicadas em capturas de tela ou mensagens ao suporte.

## Escolha o controle adequado

| Configuração | Comportamento do destinatário | Quando usar |
| --- | --- | --- |
| Link normal | Pode usar os controles de download disponíveis. | Precisa de uma cópia local original. |
| **Só visualização.** | Abre conteúdo compatível sem botão de download. Imagens variam por formato: decodificadores compatíveis geram pré-visualizações reduzidas. Alguns formatos são servidos como bytes originais na página. | Basta revisar, e você não quer oferecer o original como download no dosya. |
| **Download limit** | Downloads funcionam até o limite inteiro definido. | A entrega deve terminar após um número configurado de sessões de leitura de bytes. Pré-visualizações permitidas também podem ocupar vaga. |

Você pode combinar um limite de downloads com outras configurações da criação. Não combine **Só visualização.** com a expectativa de baixar o original.

## Etapas: defina o acesso a downloads de um link novo

1. Em **Arquivos**, confirme o espaço de trabalho ativo e selecione o arquivo ou a pasta que deseja.
2. Escolha **Compartilhar** e **Por link** ou **Por e-mail**.
3. Defina a validade e os destinatários necessários.
4. Abra **Opções avançadas**.
5. Para só pré-visualizar, selecione **Só visualização.** A explicação abaixo deve informar que não há botão de download e que o conteúdo visível ainda pode ser capturado.
6. Para permitir downloads até uma contagem fixa, deixe **Só visualização.** desativado e digite um inteiro de ao menos 1 em **Download limit**. Deixe vazio para não configurar limite de contagem.
7. Confira as configurações de senha, metadados, título e mensagem. Depois, gere ou envie o link.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Diálogo Share do dosya com Advanced options expandido, Password e opção View only antes de gerar o link." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Expanda <strong>Advanced options</strong> antes de gerar o link. Selecione <strong>View only</strong> se o dosya deve omitir o controle de download do destinatário. <a href="/screenshots/share-password-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Teste a experiência do destinatário

1. Abra o link pronto em uma janela privativa, sem sessão de proprietário iniciada.
2. Digite a senha ou conclua a verificação de destinatário definido, se houver.
3. Para **Só visualização.**, confirme que o item abre sem botão de download.
4. Em um link limitado, faça um teste inofensivo só se puder consumir uma unidade do limite. Confirme a conclusão e confira as estatísticas do link.
5. Volte a **Compartilhado**, abra o link exato e confira o painel **Controles do link** à direita. Deve mostrar **Downloads: Só leitura** ou **Downloads: Permitido**, conforme o caso.

## Resultado esperado

O link pronto abre para o destinatário desejado e segue a política da criação. Só visualização omite o controle de download. Um link permitido serve o arquivo até atingir o limite configurado, se houver. Os detalhes do link informam o status de download correspondente.

## Mude um link existente

O app web registra a política de download na criação. Para mudar um link ativo:

1. Abra **Compartilhado → Meus** e identifique o link por recurso, horário de criação e URL.
2. Registre os controles a preservar: destinatários, senha, validade, remoção de metadados, limite de downloads e título.
3. Revogue o link antigo.
4. Crie outro a partir do item original com a política nova e os controles necessários.
5. Teste as duas URLs. A antiga deve indicar indisponibilidade ou revogação. A substituta deve mostrar o comportamento desejado.
6. Envie a URL nova aos destinatários e avise que a anterior foi retirada.

## Limites e detalhes importantes

- **Só visualização.** remove os caminhos de download compatíveis do dosya. Não impede capturas de tela, fotografia, gravação da tela nem cópia manual do que aparece.
- O limite conta sessões lógicas de leitura de bytes, incluindo pré-visualizações permitidas. Não prova que o destinatário salvou um arquivo local completo. Seu teste como destinatário pode consumir parte do limite.
- Pré-visualizações e formatos compatíveis variam. Sem pré-visualização, um link só para visualizar pode ser menos útil que o esperado.
- Revogar e substituir gera outra URL. Favoritos e mensagens com o endereço antigo não são atualizados automaticamente.
- Políticas do espaço de trabalho, bloqueios de arquivos, validade, restrições de destinatários e limites de plano podem impor mais controles.

## Solução de problemas

**Só visualização não aparece.** Confirme que está criando um link novo no app web atual e expanda **Opções avançadas**. Confira sua função e a política de compartilhamento do espaço de trabalho se o controle continuar indisponível.

**O destinatário ainda vê Download.** Confira se abriu a URL substituta, não um link anterior. Abra o link em **Compartilhado** e confirme o status de **Downloads**.

**O download parou antes do esperado.** Confira o limite configurado e as estatísticas do link. Testes do proprietário ou atividade repetida dos destinatários podem ter consumido a contagem disponível.

**Não é possível pré-visualizar o arquivo.** Crie um link de teste com um arquivo inofensivo do mesmo formato. Se não houver pré-visualização compatível, escolha uma entrega adequada à necessidade, sem prometer que revisar só por visualização funcionará.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Desative downloads de um link existente](/sharing/share-disable-downloads)
- [Teste um link de compartilhamento em janela privativa](/sharing/share-preflight-private-window)
