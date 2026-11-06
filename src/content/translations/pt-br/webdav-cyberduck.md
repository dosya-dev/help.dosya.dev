---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte o Cyberduck por WebDAV",
  "summary": "Salve um favorito HTTPS no Cyberduck com os campos exatos de montagem do dosya, escolha All ou a raiz restrita e confira transferências nos dois sentidos.",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/integrations/webdav.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/repo/repo-d1/files.ts e src/pages/developer/cyberduck.astro. Figuras nativas e teste de 58 bytes no Cyberduck mantêm a verificação isolada de código-fonte/macOS em 2026-10-11 de hc-webdav-connect. Nenhuma nova verificação em produção ou de cliente Windows. Referências oficiais: https://docs.cyberduck.io/protocols/webdav/, https://docs.cyberduck.io/cyberduck/bookmarks/ e https://docs.cyberduck.io/cyberduck/connection/.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "WebDAV no Cyberduck",
    "fluxos de clientes de protocolo",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Para conectar o Cyberduck ao armazenamento na nuvem do dosya, salve um favorito **WebDAV HTTPS** com o endereço de **Integrações → WebDAV**. O login usa o email da sua conta no dosya e uma chave de API. Uma montagem normal abre a lista de coleções. **All** é a árvore de pastas gravável.

## Prepare a chave e o endereço

Selecione o espaço de trabalho de destino no app web do dosya antes de abrir **Integrações → WebDAV**. Copie todo o endereço em **Endpoint e credenciais**, com caminho `/webdav/mount/…/` e barra final. O ID identifica o armazenamento. O segmento final de nome rotula a montagem. URL de compartilhamento não é endpoint WebDAV.

Em **Perfil → Chaves de API → Criar chave de API**, dê à conexão Cyberduck deste computador um nome reconhecível em **Para que serve?**. Escolha **Somente leitura** para navegar/baixar ou **Acesso total** para o teste de envio abaixo. **Somente envio** não lista pastas. Em **Restrições e validade → Até onde ela alcança? → Protocolos**, escolha **Somente os que eu escolher**, selecione **WebDAV** e fixe **Espaço de trabalho** no espaço de trabalho desejado. Selecione **Gerar chave** e copie o segredo `dos_…` completo antes de **Fechar**. O prefixo salvo não basta e o segredo não pode ser mostrado de novo.

Sua função deve permitir WebDAV e cada ação solicitada nos arquivos. Uma chave Acesso total não amplia permissões do espaço de trabalho de um visualizador. Confira validade, endereços permitidos, horários ativos e limites de uso antes de salvar o favorito.

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Configuração WebDAV do dosya com endereço de montagem de um espaço de trabalho exemplo e orientação de email/chave de API." width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>O caminho copiado pertence ao espaço de trabalho selecionado. Preserve-o ao dividir o endereço nos campos do Cyberduck. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: crie o favorito no Cyberduck

1. Abra a visualização **Bookmarks** do Cyberduck e use **Bookmark → New Bookmark**. Escolha o protocolo seguro **WebDAV (HTTPS)**. Em versões com **WebDAV (HTTP/SSL)**, essa opção significa HTTPS. Não escolha HTTP simples, FTP nem SFTP para esse endereço.
2. Em **Nickname**, digite um nome que identifique o espaço de trabalho e o computador. Preencha os valores abaixo, com **Path** separado de **Server**.

| Campo do favorito | Valor |
| --- | --- |
| Server | `api.dosya.dev` |
| Port | `443` |
| Username | Email da conta do proprietário da chave no dosya |
| Password, quando solicitado | Segredo completo da chave de API |
| Path | Todo o caminho após o host no endpoint copiado |
| Anonymous Login | Desativado |

3. Preserve caracteres codificados e rótulo do espaço de trabalho no caminho copiado. Se a versão aceitar URL completa, confira Server e Path resultantes antes de conectar. Não ponha a chave numa URL nem no nome do favorito.
4. Feche o editor e abra o favorito. Digite a chave de API no pedido de senha. Só salve a credencial se confiar na conta de usuário do computador. O Cyberduck guarda senhas no macOS Keychain ou no Windows Credential Manager. Excluir um favorito não equivale a revogar seu segredo.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Diálogo nativo de conexão do Cyberduck separando servidor HTTPS, porta, usuário e caminho. A senha está mascarada." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Este diálogo verificado usou transporte de teste local. Para o favorito real, troque o servidor de exemplo por api.dosya.dev, use 443 e mantenha o caminho de montagem copiado. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Esta captura é do Cyberduck 9.5.4 no macOS usando uma API dosya isolada com código-fonte atual. O teste local listou seis coleções e transferiu uma amostra de 58 bytes. Não certificou cliente Windows nem certificados em produção. Uma conexão real deve validar o certificado de `api.dosya.dev`. Investigue avisos de certificado ou host antes de fornecer uma chave.

## Escolha a raiz correta

Um favorito comum do espaço de trabalho lista **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Abra **All** e a pasta de destino antes de enviar. A raiz e as outras cinco coleções são só de leitura, mesmo com Acesso total. **All** é a árvore real do espaço de trabalho, não uma pasta extra na página de arquivos do dosya.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck conectado à montagem de exemplo com coleções All, Deleted, Documents, Images, Shared e Videos listadas." width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>Clique duas vezes em All para chegar às pastas que aceitam envios do Cyberduck. Deleted é uma visualização para navegar, não um controle de restauração. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se a chave também usar **Escolher pasta…**, a pasta selecionada será a raiz e seus filhos aparecerão diretamente. Não há coleção All nesse caso. Use a mesma URL de montagem copiada. Não acrescente o nome da pasta restrita de novo. Enviá-la à lixeira bloqueia a conexão até restaurar. Fixar só o espaço de trabalho não implica restrição a uma pasta.

## Confira um envio e um download

1. Crie um arquivo de texto local pequeno com nome exclusivo, como `cyberduck-check-20261014.txt`. Guarde o original fora do destino do download.
2. Abra uma pasta permitida em **All** ou na raiz restrita. Use **File → Upload…**, selecione a amostra e aguarde a conclusão da transferência no Cyberduck. Pare se pedir para substituir neste primeiro teste.
3. Atualize a lista do navegador. Em **Arquivos** do dosya, abra o mesmo espaço de trabalho e a mesma pasta e compare o nome e o tamanho em bytes. Só concluir a transferência no cliente não identifica o destino desejado.
4. Baixe a amostra remota para outro diretório local. Compare os bytes com o original por ferramenta de comparação de arquivos ou SHA-256. Em favoritos só de leitura, use um arquivo existente conhecido em vez de enviar.
5. Feche a conexão e reabra o favorito salvo para conferir o caminho. É uma conexão online com arquivos, não configuração de sincronização offline de pastas.

## Resultado esperado

O favorito reabre a raiz desejada e o arquivo de teste baixado pelo Cyberduck corresponde ao original. Sua cópia na nuvem fica disponível no mesmo espaço de trabalho do dosya. Salvar o favorito não cria backup offline.

## Limites e consequências

WebDAV está disponível para contas grátis e pagas. Capacidade de armazenamento, política de extensões/tamanho e limites explícitos da função/chave ainda se aplicam. Limites do plano para o protocolo não contam requisições WebDAV nem simultaneidade na entrada, mas a saída diária de downloads ainda importa. Limites separados permitem 600 requisições/minuto por usuário e 1.200 por IP. Em **429**, espere **Retry-After** e reduza transferências paralelas. Reconectar repetidamente não resolve o limite de requisições.

Enviar para caminho novo retorna 201. Substituir caminho existente retorna 204 e grava nova versão do dosya. O histórico tem 10 versões por padrão, salvo mudança pelo espaço de trabalho. Versões de proprietários no plano grátis também passam pela limpeza de retenção de sete dias. Guarde cópia independente antes de substituir de propósito. Excluir no cliente envia itens elegíveis à lixeira e revoga seus links. Os itens da lixeira ocupam armazenamento até serem excluídos permanentemente. A retenção é de sete dias para proprietários no plano grátis e 30 para outros planos. A exclusão permanente não pode ser desfeita e restaurar não recria link revogado.

## Resolva a falha real

| Resposta | Recuperação |
| --- | --- |
| **401 Unauthorized** ou novo pedido de senha | Confira segredo completo, email do proprietário, validade e revogação. Chave de site WordPress não autentica WebDAV. |
| **500 Internal Server Error** no login | Aguarde o serviço de credenciais. Não presuma mudança num segredo válido. |
| **403 This API key is not permitted to use WebDAV** | Selecione WebDAV nos protocolos da chave ou crie substituta para o cliente. |
| **403 This role is not permitted to use WebDAV** | Peça ao proprietário ou administrador do espaço de trabalho para permitir esse acesso. |
| **403 This API key is pinned to a different workspace** | Faça o caminho do favorito corresponder ao espaço de trabalho fixado pela chave. |
| **411 Content-Length header is required** | A requisição de envio precisa do tamanho em bytes. Tente um modo do cliente que o envie. |
| **409 Parent folder does not exist** | Atualize e abra o destino real em All ou na pasta restrita. |
| **423 Locked** | Resolva o bloqueio do arquivo/pasta no dosya antes de tentar de novo. |
| **413** ou **507** | Confira recusa de tamanho exibida ou armazenamento disponível. Mudar o favorito não aumenta limites do espaço de trabalho. |

O Cyberduck pode mostrar a resposta do servidor num diálogo de erro próprio. Anote resposta numérica, nome do arquivo e horário, ocultando a chave. Falhas de envio na raiz exigem entrar em **All**. Visualizações inteligentes só de leitura não ficam graváveis ao reconectar.

## Remova o acesso deste computador

Desconecte a sessão do Cyberduck e remova o favorito quando não precisar mais. Exclua a credencial salva separadamente em Keychain Access ou **Control Panel → User Accounts → Credential Manager → Windows Credentials**, conforme o caso. Em **Perfil → Chaves de API** do dosya, revogue a chave dedicada do Cyberduck para impedir reutilização. Remover o favorito ou a chave mantém arquivos existentes na nuvem. Excluir arquivos é uma ação separada na nuvem.

## Guias relacionados

- [Conexão e comportamento do protocolo WebDAV](/integrations/webdav)
- [Controles de chave de API](/developers/api-key)
