---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "pt-br",
  "revision": 1,
  "title": "Autorizar um serviço para importação da nuvem",
  "summary": "Para serviços que exigem token, execute rclone authorize uma vez no seu computador e cole o token no formulário.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Rascunho em português do Brasil preparado em 08-11-2026 com base na revisão 1 do guia em inglês. As verificações do comportamento do produto estão registradas no campo de verificação do guia em inglês. Esta tradução não foi testada com uma conta real nem em um dispositivo físico e ainda precisa de revisão humana por falante nativo.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "rclone authorize",
    "token de importação",
    "autorizar Box e pCloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Algumas origens exigem que você execute **rclone authorize** uma vez no seu computador para entrar na conta e obter um token. A cópia posterior ainda ocorre nos servidores do dosya. Não é preciso manter o rclone aberto durante a importação.

Essa autorização é diferente de [executar a transferência com rclone](/integrations/rclone), quando o computador faz a cópia.

## Serviços que exigem token

O formulário de importação mostra o comando exato para o serviço selecionado.

| Serviço | Comando |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Etapas: obtenha e use o token

1. Abra **Importar de outra nuvem** e escolha o serviço marcado com **Token**.
2. Se ainda não estiver instalado, instale o rclone no computador pelo link do [guia de configuração](/integrations/rclone).
3. Use **Copiar** ao lado do comando e execute-o no terminal do computador.
4. Conclua o login e a autorização do serviço. Confirme que entrou na conta cujos arquivos deseja importar.
5. Copie todo o token JSON mostrado pelo rclone e cole no campo **Token** do formulário. Não cole as instruções do terminal nem só o valor do token de acesso.
6. Preencha os demais campos obrigatórios e selecione **Testar conexão**. Verifique se a lista pertence à conta esperada.
7. Continue em [Iniciar uma importação da nuvem](/integrations/remote-import-start).

Mantenha o token privado. Não o inclua em capturas de tela ou mensagens ao suporte. Se for recusado, autorize novamente, substitua o campo e teste outra vez. O token não substitui outros campos pedidos pelo serviço, como host ou região.

## Resultado esperado

**Testar conexão** lista os arquivos da conta autorizada. Você pode escolher um destino e iniciar a cópia no servidor sem manter o rclone local em execução.

## Guias relacionados

- [Iniciar uma importação](/integrations/remote-import-start)
- [Escolher um serviço compatível](/integrations/remote-import-services)
- [Executar rclone no computador](/integrations/rclone)
