---
{
  "articleId": "hc-revoke-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revogue um link de compartilhamento",
  "summary": "Encontre um link em Compartilhado, revogue-o e confira se a URL antiga não está mais disponível aos destinatários.",
  "category": "sharing",
  "articleSlug": "revoke-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revogação verificada no app web real com API local isolada em 2026-10-10: confirmação concluída e link mostrado como Revogado em Compartilhado. Capturas mostram confirmação e status resultante. Regras de acesso e permissão conferidas no comportamento atual do produto. Fluxo em produção não testado.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-password-link"
  ],
  "keywords": [
    "revogar",
    "compartilhamento",
    "link de compartilhamento",
    "parar de compartilhar",
    "remover acesso",
    "compartilhado"
  ],
  "sourceRevision": 1,
  "sourceHash": "0d793c3ddda2615806f5ca62d4c5ca749d74ae6ebe7e327cc866a513493059a5"
}
---
Abra **Compartilhado**, encontre o link em **Meus** e selecione **Revogar link de compartilhamento**. Confirme com **Revogar**. O link é revogado, e destinatários não podem mais usar aquela URL para novos acessos.

## Antes de começar

- Entre no [app do dosya](https://app.dosya.dev) e selecione o espaço de trabalho do link.
- Você precisa de permissão para gerenciar o link. Com uma função que só permite ver os próprios compartilhamentos, você pode revogar links que criou. Uma função que permite ver todos também permite gerenciar outros links do espaço de trabalho, dentro do acesso a pastas.
- Identifique o link exato. Um arquivo ou uma pasta pode ter vários, e revogar um não revoga os outros.
- A revogação é irreversível. Para compartilhar o item depois, crie outro link e envie a nova URL aos destinatários.

## Etapas

1. Abra **Compartilhado** na navegação principal ou vá a [Compartilhado](https://app.dosya.dev/shared). Essa página gerencia links. O filtro **Compartilhado** em Arquivos é outra visualização dos seus arquivos.
2. Selecione **Meus**. **Comigo** lista compartilhamentos recebidos e não oferece a ação Revogar do remetente.
3. Use **Ativa** ou **Expira em breve** para limitar a lista ou **Filtrar por nome ou pessoa…** para buscar o item. Escolha **Tudo** se não souber o status.
4. Confira o nome do arquivo ou da pasta, o status e a validade. Se vários links apontarem para o mesmo item, identifique qual corresponde à URL enviada. **Copiar link de compartilhamento** numa linha ativa permite comparar antes de revogar.
5. Passe o cursor na linha ou leve o foco do teclado aos controles. À direita, escolha o botão em X com rótulo acessível **Revogar link de compartilhamento**. Clicar no nome abre os detalhes do compartilhamento.
6. Na caixa de diálogo **Revogar link**, confira o nome. Selecione **Revogar** para confirmar ou **Cancelar** para manter o link funcionando.
7. Espere **Link revogado**. Use o filtro **Revogado** para localizar a linha e confirmar o status.
8. Abra a URL antiga numa nova janela privada e confirme que está indisponível. Para parar de compartilhar o item por completo, confira e revogue os outros links ativos também.

<figure class="help-screenshot">
  <a href="/screenshots/revoke-confirm-2026-10-10.webp">
    <img src="/screenshots/revoke-confirm-2026-10-10.webp" alt="Confirmação de revogação do link de compartilhamento de project-notes.txt, com indicação 1 no botão Revoke ao lado de Cancel." width="439" height="222" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Confira o nome do item e escolha Revoke para encerrar o link. <a href="/screenshots/revoke-confirm-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/revoked-links-2026-10-10.webp">
    <img src="/screenshots/revoked-links-2026-10-10.webp" alt="Página Shared após revogar, com indicação 1 no filtro Revoked e 2 no status Revoked de project-notes.txt." width="1160" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Selecione o filtro Revoked. <strong>2.</strong> Confira se o status é Revoked. <a href="/screenshots/revoked-links-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Resultado esperado

O link escolhido fica **Revogado** e não concede novos acessos pela URL antiga. O arquivo ou a pasta original permanece no espaço de trabalho. Você ainda pode criar outro link se sua função e a política permitirem.

A revogação afeta o acesso por aquele link. Não remove membros do espaço de trabalho nem recupera cópias que o destinatário já baixou, salvou ou capturou.

## Limitações

- Não há ação para desfazer a revogação nem para reativar um link revogado. Mudar configurações ou reenviar a URL não o restaura.
- O controle Revogar da linha aparece em links ativos ou perto de vencer. Linhas vencidas e revogadas já estão indisponíveis e não o mostram aqui.
- Destinatários não podem revogar o link de outra pessoa em **Comigo**. Contate o proprietário para mudar esse acesso.
- Revogar não garante interromper um download em andamento nem remover uma página ou cópia já no dispositivo do destinatário. Confira o resultado com uma nova requisição.

## Resolva problemas

**Não encontro o link.** Confira o espaço de trabalho, selecione **Meus**, limpe a busca e use **Tudo**. Sua função pode mostrar só seus links. Se só recebeu o compartilhamento, contate o remetente.

**O botão Revogar não aparece.** Passe o cursor na linha ou leve o foco do teclado aos controles. As ações aparecem à direita. Confira o status: links vencidos e revogados não oferecem Revogar na lista. Pergunte ao proprietário do espaço de trabalho se suas permissões ou acesso a pastas mudaram.

**O app mostra Erro ao revogar.** Atualize a página Compartilhado e confira o status antes de tentar de novo. Outra pessoa autorizada pode ter revogado, ou o recurso associado pode estar indisponível. Se ainda estiver ativo e a falha persistir, contate o [suporte privado](https://app.dosya.dev/support) informando o espaço de trabalho, o horário e o erro. Compartilhe URLs confidenciais só pelo suporte privado, quando necessário.

## Perguntas frequentes

### Revogar um link exclui o arquivo original?

Não. A revogação muda o acesso daquele link. O arquivo ou a pasta permanece no espaço de trabalho.

### Posso fazer a mesma URL funcionar de novo?

Não. Crie um [novo link de compartilhamento](/sharing/create-link) com as configurações desejadas e envie a nova URL.

### Por que alguém ainda acessa o arquivo após eu revogar um link?

Essa pessoa pode ter uma cópia baixada, outro link ativo ou acesso direto ao espaço de trabalho. Confira a URL antiga exata numa nova janela privada e revise os outros caminhos de acesso daquela pessoa.

## Guias relacionados

- [Crie um link de compartilhamento](/sharing/create-link)
- [Compartilhe uma pasta por link](/sharing/folder-link)
- [Adicione uma senha a um link](/sharing/password-link)
- [Veja o tutorial existente de compartilhamento de pasta, incluindo revogação](https://dosya.dev/tutorials/share-a-folder-with-a-link/)
