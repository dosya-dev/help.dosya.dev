---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mapeie o WebDAV do dosya no Windows",
  "summary": "Mapeie a URL HTTPS WebDAV copiada no File Explorer do Windows, confira limites do WebClient e verifique a árvore remota correta sem presumir compatibilidade testada.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte local revisado em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/path-resolver.ts, apps/api/src/lib/webdav/methods/propfind.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts e apps/api/src/lib/repo/repo-d1/files.ts. Mapeamento nativo do Windows não testado. O mapa de processo ilustra etapas baseadas em fontes, não a interface do Windows. Referências oficiais: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector, https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows, https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features e https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "mapear WebDAV no Windows",
    "operações de unidade montada WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
O File Explorer do Windows pode mapear um endereço HTTPS WebDAV quando o serviço **WebClient** e o redirecionador estão disponíveis. Use a URL completa de montagem do dosya e uma chave de API como senha. A Microsoft considera o WebClient obsoleto. Esse caminho integrado depende da instalação e política do Windows. [Cyberduck](/integrations/webdav-cyberduck) é uma alternativa se o redirecionador estiver indisponível.

Este procedimento combina o mapeamento WebDAV documentado pela Microsoft com controles atuais do File Explorer do Windows. Não foi testado com o dosya num computador Windows. O diagrama abaixo é um mapa de processo, não uma captura de diálogo do Windows.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="Processo WebDAV no Windows: conferir WebClient, mapear a URL HTTPS copiada, autenticar com email e chave de API e verificar a árvore All." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mapear cria uma conexão com unidade remota. Teste o destino All antes de abrir arquivos importantes na nuvem. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Prepare a conexão do Windows

Abra **Integrações → WebDAV** do dosya no espaço de trabalho correto. Copie toda a URL em **Endpoint e credenciais**, com caminho de montagem e barra final. Use `https://api.dosya.dev/…`, não página de marketing, link de compartilhamento nem só o host.

Crie uma chave dedicada em **Perfil → Chaves de API → Criar chave de API**. Para navegar, escolha **Somente leitura**. Para enviar e gerenciar, escolha **Acesso total**. Selecione **Restrições e validade → Protocolos → Somente os que eu escolher → WebDAV** e fixe o **Espaço de trabalho** desejado. Copie o segredo completo após **Gerar chave**. Sua função no espaço de trabalho deve permitir WebDAV e as ações solicitadas nos arquivos, de forma independente.

No Windows, abra **Services** e confira **WebClient**. Se existir e estiver parado, um administrador pode iniciá-lo se a política da organização permitir. Se não existir ou a política o desativar, use outro cliente HTTPS WebDAV. Não presuma que toda edição atual do Windows o oferece. A Microsoft lista WebClient como obsoleto no [aviso de recursos do Windows](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Etapas: mapeie uma letra de unidade no File Explorer

1. Abra **File Explorer → This PC**. Escolha **More (…) → Map network drive** ou clique com o botão direito em **This PC** para esse comando. As [instruções de unidade de rede da Microsoft](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows) descrevem esses controles atuais.
2. Em **Drive**, selecione uma letra livre. Em **Folder**, cole a URL HTTPS WebDAV completa. O [procedimento do redirecionador WebDAV da Microsoft](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) documenta uma URL web nesse assistente.
3. Use **Connect using different credentials** se aparecer. Decida se quer **Reconnect at sign-in**. Isso pede ao Windows para reconectar depois, mas chave expirada, rede indisponível ou política ainda podem impedir.
4. Selecione **Finish**. Quando o Windows pedir credenciais, use o email exato do proprietário da chave como usuário e a chave de API `dos_…` completa como senha. Não use senha da conta do Windows nem de login do dosya. Evite salvar a credencial num computador compartilhado.
5. Abra a unidade. Na montagem normal, entre em **All** para a árvore real. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** são visualizações só de leitura. Uma chave restrita a uma pasta mostra os filhos da pasta permitida diretamente.

**Add a network location** cria um local nomeado, não esse mapeamento por letra. Não é necessário para **Map network drive**. Não alterne entre os dois presumindo que uma letra foi atribuída. Se o assistente do Windows não aceitar a URL HTTPS copiada, pare e use Cyberduck em vez de adivinhar um endereço de compartilhamento SMB.

## Resultado esperado: verifique o local remoto

Abra primeiro um arquivo pequeno conhecido e baixe uma cópia para outro diretório local. Compare o tamanho em bytes e o conteúdo. Com Acesso total e permissão de envio, copie um arquivo de texto descartável com nome exclusivo para **All** ou a pasta permitida. Aguarde terminar, atualize **Arquivos** no espaço de trabalho correspondente do dosya e confira o nome, o tamanho e o conteúdo da cópia baixada ali.

O Explorer acessa arquivos na nuvem. Mapear uma unidade, por si só, não cria sincronização offline. Abrir um editor e salvar num nome remoto existente pode substituir o conteúdo. Antes, teste como seu app salva usando um arquivo descartável. Versões têm limites de retenção. Guarde originais independentes para recuperar. Excluir itens na nuvem pode enviá-los à lixeira do dosya e revogar links de compartilhamento. Cópias excluídas permanentemente não podem ser restauradas.

## Limites e erros do Windows

A Microsoft documenta os padrões do WebClient: **FileSizeLimitInBytes** de **50.000.000 bytes** para transferências e **FileAttributesLimitInBytes** de **1.000.000 bytes** para propriedades de uma coleção. São configurações do cliente Windows, não cotas de armazenamento do dosya. Um teste pequeno funcionar não comprova o funcionamento com arquivos nem listagens grandes. Use Cyberduck nesses casos antes de considerar mudanças no registro por um administrador.

O padrão documentado de **BasicAuthLevel**, **1**, só permite autenticação Basic por HTTPS. **0** a desativa. Mantenha HTTPS para autenticar o dosya por email/chave de API. **2** também permitiria HTTP sem criptografia e é desnecessário neste endpoint. A política local pode diferir dos padrões documentados.

| Sintoma | O que conferir |
| --- | --- |
| **System error 67** / **The network name cannot be found** | Confira a disponibilidade do WebClient e a URL HTTPS completa. Isso não comprova que a chave está errada. |
| **System error 5** / **Access is denied** ou login repetido | Redigite o email do proprietário e a chave completa e confira validade, permissão WebDAV e acesso da função. |
| Só funciona com arquivos pequenos | Confira limites de transferência/coleção do Windows e repita a tarefa num cliente dedicado. |
| Navega, mas não copia na raiz da unidade | Entre em All ou no destino restrito. Visualizações só de leitura recusam gravações. |
| **429**, **413**, **423** ou **507** do dosya | Respeite o intervalo entre tentativas, política de tamanho, bloqueios ou recusa de armazenamento, sem mudar autenticação do Windows. |

A documentação do redirecionador da Microsoft trata de versões antigas do Windows. Nomes atuais de controles do File Explorer e aviso de obsolescência têm fontes separadas. Nenhuma dessas informações comprova compatibilidade testada do dosya no seu dispositivo. Registre o erro local exato e o horário se precisar de mais diagnóstico.

## Desconecte sem excluir arquivos na nuvem

Em This PC, desconecte a unidade mapeada ao terminar. `net use Z: /delete` é uma alternativa para um mapeamento criado como Z:. Se o Windows salvou o login, remova a entrada correspondente em **Credential Manager → Windows Credentials**. Revogue a chave dedicada no dosya para impedir uso futuro. Remover essas conexões não apaga arquivos enviados. Excluir na nuvem é uma ação separada.

## Guias relacionados

- [Configure WebDAV no Cyberduck](/integrations/webdav-cyberduck)
- [Limites e recuperação completos do WebDAV](/integrations/webdav)
