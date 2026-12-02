---
{
  "articleId": "hc-webdav-connect",
  "locale": "pt-br",
  "revision": 2,
  "title": "Conecte-se ao dosya por WebDAV",
  "summary": "Configure o WebDAV do dosya no Cyberduck com telas verificadas, chave de API e caminho do espaço de trabalho. Teste bytes e resolva limites de acesso, transferência e recuperação.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisado em 2026-10-14 com base na implementação e testes locais do repositório. Verificadas a criação de chave na interface web atual e a versão nativa Cyberduck 9.5.4 no macOS em 2026-10-11, com API/D1/R2 isolados de código-fonte atual por transporte HTTPS local. Uma chave Acesso total fixada a um espaço de trabalho e limitada a WebDAV listou as seis coleções, criou uma pasta de exemplo, enviou uma amostra de 58 bytes a All e a baixou pelo cliente nativo. Os downloads pela API/nuvem e pelo cliente corresponderam aos bytes originais. Testes de protocolo verificaram recusas na raiz e visualizações inteligentes só de leitura, rejeição de chave inválida e exclusão de REST. Quatro suítes de integração existentes passaram em 37 testes sem repetir, cobrindo métodos, funções, pastas de acesso restrito e montagens com rótulo. O certificado conhecido do ambiente local foi aceito a cada conexão, sem confiança permanente instalada. Os certificados de produção não foram verificados. Finder, Windows Explorer, montagens Linux, outras versões de clientes, montagens nativas restritas a pasta/só de leitura e produção continuam sem verificação. Capturas de tela usam contas de exemplo e controles reais. Visual e texto repetido revisados conforme instruções existentes e tema das capturas deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento ou imagem do produto alterado. Revisão complementar de código-fonte atual: src/pages/developer/webdav.astro, apps/web/src/pages/integrations/webdav.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/lib/files/purge.ts e apps/cron/src/index.ts. Referência oficial: https://docs.cyberduck.io/protocols/webdav/. Comandos externos derivados do código-fonte e conferidos em ambientes locais temporários onde informado. Nenhuma credencial em produção ou gravação remota usada. Capturas de tela existentes mantêm o escopo de verificação original. Evidências de restauração/revogação de compartilhamentos: apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/folder-trash.ts e apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "protocolo WebDAV",
    "cliente Cyberduck",
    "conectar armazenamento",
    "chave de API",
    "pasta All",
    "unidade de rede",
    "endereço do espaço de trabalho"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Abra **Integrações → WebDAV** no espaço de trabalho desejado e copie o endereço. Conecte-se usando **WebDAV over HTTPS**, o e-mail da conta como usuário e a chave de API `dos_…` completa como senha. Numa conexão comum com o espaço de trabalho, abra **All** antes de enviar. As outras coleções na raiz são visualizações só de leitura.

## Antes de começar

- Entre no dosya e selecione o espaço de trabalho desejado. Sua função deve permitir WebDAV e as operações de arquivos pretendidas.
- Use um cliente WebDAV com HTTPS e autenticação por usuário/senha. O passo a passo usa Cyberduck no macOS. Os campos de outros clientes podem ter nomes diferentes.
- Decida se o cliente só precisa listar e baixar ou também enviar e gerenciar arquivos. Use uma chave separada para esse cliente, para poder substituí-la ou revogá-la de forma independente.
- Prepare um arquivo de exemplo inofensivo com nome exclusivo para o primeiro teste. Guarde a cópia original local enquanto confere o destino.
- Esta conexão serve para arquivos comuns do espaço de trabalho. O Vault tem fluxo próprio e não é exposto por WebDAV.

## Etapas: crie a chave do cliente

1. **Abra Perfil → Chaves de API.** Selecione **Criar chave de API**. Digite um nome reconhecível em **Para que serve?**, por exemplo, o cliente e o computador.
2. **Escolha O que ela pode fazer?** Selecione **Somente leitura** para listar e baixar. O passo a passo de envio exige **Acesso total**, que também permite mover e excluir no alcance permitido da conta. **Somente envio** não lista pastas e não serve para este fluxo de navegação.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Formulário New API key com nome de exemplo para cliente WebDAV e opções Read only, Upload only e Full access." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Escolha a permissão para a tarefa. Esta amostra usa <strong>Full access</strong> para testar envio. <strong>Read only</strong> basta para listar e baixar. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

3. **Limite os protocolos e o espaço de trabalho.** Abra **Restrições e validade**. Em **Até onde ela alcança? → Protocolos**, selecione **Somente os que eu escolher** e marque **WebDAV**. Escolha o **Espaço de trabalho** desejado. Confira validade, endereços, horários ou limites de uso configurados. Essas restrições continuam valendo no cliente.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="Restrições de chave de API com Only the ones I pick selecionado, WebDAV marcado e espaço de trabalho de exemplo selecionado." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Esta chave de exemplo permite <strong>WebDAV</strong> num espaço de trabalho. Restrição de protocolo e de espaço de trabalho são escolhas separadas. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

4. **Gere e guarde em privado.** Confira o resumo do formulário e selecione **Gerar chave**. Copie a chave completa na janela de resultado antes de selecionar **Fechar**, porque ela é mostrada uma única vez. O nome e o prefixo que ficam salvos na lista não servem para autenticar um cliente. Veja o passo a passo completo em [Gerenciamento de chaves de API](/developers/api-key).

## Etapas: conecte-se ao espaço de trabalho

1. **Copie o endereço do espaço de trabalho.** Volte a **Integrações → WebDAV** e copie a URL em **Endpoint e credenciais**. Copie tudo, com caminho e barra final. O ID seleciona o espaço de trabalho. O segmento de nome fornece o rótulo da conexão. Preserve espaços codificados como `%20` ao copiar a URL.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Página de integração WebDAV do dosya com endpoint do espaço de trabalho de exemplo e instruções de autenticação por e-mail da conta e chave de API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copie o endereço do <strong>espaço de trabalho atualmente selecionado</strong>. O e-mail da conta é o usuário. A chave de API é a senha. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

2. **Abra o diálogo de conexão do cliente.** No Cyberduck, selecione **Open Connection** e escolha **WebDAV (HTTPS)**. Se a versão mostrar **WebDAV (HTTP/SSL)**, essa é a opção segura. A [documentação WebDAV do Cyberduck](https://docs.cyberduck.io/protocols/webdav/) explica a autenticação HTTPS.
3. **Digite endereço e credenciais.** Se o cliente aceitar URL completa, cole o endereço copiado. Se separar as configurações, use os campos abaixo. No Cyberduck, digite o caminho em **Path**, separado de **Server**.

| Campo | O que digitar |
| --- | --- |
| Protocol | WebDAV por HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Tudo após o host na URL copiada, incluindo `/webdav/mount/…/` |
| Username | E-mail da conta proprietária da chave de API |
| Password | Chave de API `dos_…` completa |

Deixe **Anonymous Login** desativado. Use a chave de API no campo de senha, não a senha da conta nem a de um link de compartilhamento. Só salve a chave no armazenamento privado de credenciais do cliente se for adequado para esse computador.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Diálogo de conexão HTTPS WebDAV do Cyberduck com campos separados Server, Port, Username, Password mascarado e Path." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>O diálogo nativo separa <strong>Server</strong> de <strong>Path</strong>. Esta captura usa servidor local de exemplo. Para o endereço do dosya, use <strong>api.dosya.dev</strong>, porta <strong>443</strong> e o caminho copiado. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

4. **Conecte e confira o resultado.** Selecione **Connect** e use o mesmo e-mail e a mesma chave de API se outro diálogo de login aparecer. Numa conexão comum com o espaço de trabalho, a raiz lista **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Abra **All** para navegar pela árvore real de pastas e escolher o destino do envio.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cliente nativo Cyberduck conectado, listando All, Deleted, Documents, Images, Shared e Videos na raiz do espaço de trabalho de exemplo." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>A raiz comum da conexão lista seis coleções. Abra <strong>All</strong> para a árvore de pastas gravável. As outras cinco coleções são visualizações só de leitura. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

## Etapas: confira uma transferência de teste

1. **Escolha o destino em All.** Use **All** para a raiz comum do espaço de trabalho ou abra a pasta desejada abaixo dela. Crie uma pasta de teste se a chave e a função permitirem. A raiz da conexão e as cinco visualizações inteligentes não são destinos de envio.
2. **Envie a amostra.** No Cyberduck, use **File → Upload…** e escolha a amostra local de nome exclusivo. Aguarde terminar a transferência. Evite substituir um nome existente neste primeiro teste.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck em All com a amostra enviada webdav-upload-check.txt, tamanho de 58 bytes e uma pasta WebDAV checks separada." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>A amostra enviada aparece na raiz de <strong>All</strong> como <strong>webdav-upload-check.txt</strong>, com tamanho de 58 bytes ao lado do nome. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

3. **Confira no dosya.** Abra **Arquivos** no mesmo espaço de trabalho e na mesma pasta. Atualize se necessário e confirme o nome e o tamanho da amostra. A coleção **All** do WebDAV corresponde à árvore comum do espaço de trabalho. Não é uma pasta extra que você precise procurar no app web.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Página de arquivos do dosya com a mesma amostra webdav-upload-check.txt enviada pelo cliente WebDAV nativo." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Confira o <strong>mesmo espaço de trabalho e destino</strong> na página de arquivos do dosya. Esta amostra foi enviada à raiz comum do espaço de trabalho pela coleção All do WebDAV. <a href="/screenshots/webdav-destination-2026-10-11.webp">Abrir captura de tela em tamanho original</a>.</figcaption>
</figure>

4. **Confira uma cópia baixada.** Baixe a amostra pelo cliente para outro local no dispositivo e abra sua cópia. Confirme que é o arquivo esperado antes de confiar na conexão para outros trabalhos.

## Resultado esperado

O cliente mostra as pastas do espaço de trabalho desejado. Com as permissões exigidas, a amostra aparece na árvore **All** do cliente e na lista **Arquivos** do dosya. A cópia baixada corresponde à origem.

Desconectar o cliente encerra essa conexão. Não remove arquivos na nuvem nem revoga a chave. Reconecte com endereço e credencial salvos quando precisar. Uma conexão WebDAV sozinha não configura vinculação de pastas no computador nem garante cópias offline. Veja [Sincronização de pastas no computador](/desktop/sync-folder) se esse for o objetivo.

## Chaves restritas a uma pasta e outros limites

Se você selecionar **Escolher pasta…** ao criar uma chave fixada a um espaço de trabalho, essa pasta será a raiz da conexão. O conteúdo dela aparece diretamente, sem **All** nem coleções de visualização inteligente normais. Use o endereço de montagem copiado do espaço de trabalho. Não acrescente o nome da pasta restrita como se estivesse acima da nova raiz. Chaves restritas a uma pasta funcionam por WebDAV e gateway S3, mas são recusadas por API REST e SFTP. Enviar a pasta restrita à lixeira torna a conexão indisponível até que ela seja restaurada.

Permissões da chave não concedem permissões extras à função do espaço de trabalho. Um login bem-sucedido não garante que você possa enviar, criar pastas, mover ou excluir. Validade da chave, protocolos selecionados, endereços permitidos, horários ativos, limites de uso e armazenamento do espaço de trabalho também se aplicam.

O passo a passo acima é para Cyberduck. Montagens no Finder ou Explorer usam controles e comportamento específicos do cliente. Veja o [tutorial de montagem WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) e a [referência do protocolo](https://dosya.dev/developer/webdav/) para essas alternativas.


## Transferência e limites de recuperação

Um PUT WebDAV novo bem-sucedido retorna **201**. Substituir o mesmo caminho retorna **204** e cria uma versão de arquivo do dosya. Ambos trazem ETag. O envio com um nome já existente não serve só para verificar duplicatas: confirme o destino antes de aceitar a substituição no cliente. O histórico guarda 10 versões por padrão, a menos que as configurações do espaço de trabalho tenham sido alteradas. Versões antigas de proprietários no plano grátis passam por limpeza de retenção de sete dias. O histórico de versões não substitui uma cópia independente permanente.

Envios WebDAV precisam de **Content-Length**. Sem tamanho, retornam **411** com **Content-Length header is required**. Corpo com tamanho diferente retorna 400. A pasta pai deve existir, senão PUT informa **409 Parent folder does not exist**. A política de extensões e tamanho máximo de arquivo do espaço de trabalho e a cota de armazenamento se somam aos limites explícitos de bytes da chave/função. Uma recusa por tamanho pode retornar 413, e armazenamento insuficiente, 507. Esses números vêm da política atual. Além disso, um único envio WebDAV não pode passar de cerca de 100 MB, qualquer que seja o plano. Envie arquivos maiores pelo app web ou pelo [endpoint S3](/integrations/s3-connect).

Para baixar, GET aceita um intervalo de bytes com **206** e **Content-Range**. Intervalo inválido produz **416**. GET verifica permissões de acesso/download e bloqueios antes de retornar bytes. Cada fluxo de download pode ocupar uma vaga de transferência simultânea e consumir a cota diária de saída. HEAD ou 304 sem corpo não é download de arquivo. Se o cliente abrir vários fluxos por intervalo em paralelo para um arquivo, reduzir só os arquivos simultâneos pode não reduzir a simultaneidade de fluxos. Reduza transferências paralelas/requisições de intervalos no cliente se um limite explícito as recusar.

Planos grátis e pagos usam este protocolo. Limites do plano para contagem de requisições e simultaneidade não são impostos na entrada WebDAV. Limites explícitos da chave/função continuam valendo e a saída diária do plano ainda importa. Há limites independentes de **600 requisições/minuto por usuário** e **1.200 por IP**. Um 429 pode incluir **Retry-After**. Respeite-o antes de tentar de novo, sem reconectar rapidamente. Autenticar com sucesso não contorna condições de horário ativo ou endereço.

Excluir pelo cliente com acesso total é uma ação na nuvem: arquivos elegíveis e subárvores de pastas vão à lixeira e seus links são revogados. Sua função pode permitir excluir apenas os seus próprios arquivos. Pastas de vários proprietários podem ser recusadas. Bytes na lixeira ocupam armazenamento até a exclusão permanente. O plano efetivo do proprietário define a retenção automática: sete dias no plano grátis ou 30 nos demais, com processamento pelo cron após o prazo. Excluir permanentemente é irreversível. Restaurar não recria URL de compartilhamento revogada. A visualização **Deleted** do WebDAV é só de leitura. Use a lixeira do dosya para restaurar ou excluir permanentemente.

## Recusas exatas de conexão

| Status e resposta | O que conferir |
| --- | --- |
| 401 **Unauthorized**, com `WWW-Authenticate: Basic realm="dosya.dev"` | Basic ausente/malformado, e-mail errado do proprietário da chave, chave inválida/expirada/revogada ou de site WordPress. A comparação do e-mail ignora maiúsculas. A senha completa deve começar com `dos_`. |
| 500 **Internal Server Error** ao autenticar | Indisponibilidade do armazenamento de credenciais é diferente de senha errada. Aguarde antes de substituir uma chave válida. |
| 403 **This API key is not permitted to use WebDAV** | A lista de protocolos exclui esse acesso. |
| 403 **This API key is pinned to a different workspace** | O espaço de trabalho montado não corresponde ao fixado na chave. |
| 403 **Not a member of this workspace** | É preciso ser membro do espaço de trabalho, além de ter a chave. |
| 403 **This API key is anchored outside your permitted folder** | A raiz da chave e a restrição mais estreita do membro não são compatíveis. |
| 403 **This API key's anchor folder is no longer available** | A pasta selecionada foi removida ou enviada à lixeira. Restaure a pasta restrita permitida ou crie uma substituta com o escopo correto. |
| 403 **This role is not permitted to use WebDAV** | Peça acesso WebDAV ao proprietário ou administrador do espaço de trabalho. |
| 403 **API key scope 'read' cannot upload files** | Mantenha esta chave só de leitura ou crie um cliente de envio separado com escopo adequado. |
| 423 **Locked** | Arquivo, pasta ancestral ou destino bloqueado. Resolva no dosya em vez de repetir uma substituição. |

A entrada verifica caminho/configuração e limite por IP. Depois, autenticação, protocolo da chave, condições/uso da chave, limite por usuário, espaço de trabalho/participação/pasta restrita e função. Por fim, permissões de arquivos específicas do método. Corrigir um erro pode revelar outra restrição válida. Recursos ocultos e descendentes aparecem como ausentes para quem não pode vê-los. Adivinhar um caminho não amplia a montagem.

## Solução de problemas

**O cliente pede senha repetidamente ou informa Unauthorized.** Use o e-mail da conta do proprietário da chave e a chave de API completa. Confira validade ou revogação. Nome ou prefixo copiado não basta. Substitua a chave perdida em Perfil → Chaves de API, atualize o cliente e revogue a credencial antiga conforme o caso.

**O cliente informa Forbidden.** Confira **Permissão**, **Protocolos** e **Alcance** da chave e se a função do espaço de trabalho permite WebDAV. Uma chave fixada a um espaço de trabalho não permite conexão com outro. Restrições de endereço e horário também podem recusar credencial válida. Se precisar mudar a função, peça ao proprietário ou administrador do espaço de trabalho.

**Listar funciona, mas enviar falha.** Use **All** ou uma pasta abaixo dela numa conexão comum. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** são visualizações só de leitura. Confira se a chave é Somente leitura, se a função permite enviar e se o destino está bloqueado ou atingiu limite. Se a pasta pai não existir, crie-a antes.

**Só aparecem filhos de uma pasta, sem All.** Confira se a chave ou sua participação no espaço de trabalho é restrita a uma pasta. A pasta é a raiz da conexão. É normal que ela não apareça na própria listagem.

**Servidor ou espaço de trabalho não encontrado.** Copie o endereço atual da integração do espaço de trabalho desejado. Preserve ID e caminho completo. Não use só o host nem adivinhe um nome de espaço de trabalho. Se houver manutenção temporária ou limite de requisições, aguarde o intervalo informado.

**O cliente mostra aviso de certificado.** Pare e confira o endereço HTTPS copiado e o host desejado. Não ignore um aviso de certificado sem explicação só para se conectar à produção. Anote a mensagem para o suporte privado.

**O cliente parece concluir, mas falta o destino.** Confira espaço de trabalho e pasta ativos nas duas interfaces, atualize as listas e veja o resultado da transferência no cliente. Confirme destino real e cópia baixada, sem confiar só numa mensagem de conexão ou conclusão.

Se o problema persistir, contate o [suporte privado](https://app.dosya.dev/support) com cliente/versão, protocolo, operação e mensagem de erro. Omita chave de API completa, campo de senha, cabeçalhos de autorização e nomes privados de arquivos das capturas compartilhadas.

## Perguntas frequentes

### Uso a senha da minha conta no dosya?

Não. Use o e-mail da conta como usuário e a chave de API completa como senha. A chave deve permitir WebDAV.

### Posso enviar para Documents ou Images?

Essas coleções da raiz são visualizações só de leitura numa conexão comum do espaço de trabalho. Envie para **All** ou para a pasta desejada abaixo dela.

### Posso restringir este cliente a uma pasta?

Sim. Escolha o espaço de trabalho e a pasta ao criar a chave. A pasta será a raiz da conexão. As coleções de todo o espaço de trabalho não aparecem.

### Isto conecta meu Vault?

Não. WebDAV expõe arquivos comuns do espaço de trabalho. Use o fluxo do Vault do dosya para conteúdo do Vault.

## Guias relacionados

- [Gerenciamento de chaves de API](/developers/api-key)
- [Envie arquivos e pastas](/uploading/files-and-folders)
- [Restaure uma versão anterior de arquivo](/files/version-history)
- [Referência do protocolo WebDAV](https://dosya.dev/developer/webdav/)
- [O que é WebDAV e quando usar](https://dosya.dev/blog/what-is-webdav/)
