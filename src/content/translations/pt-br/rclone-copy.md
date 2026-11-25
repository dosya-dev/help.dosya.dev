---
{
  "articleId": "hc-rclone-copy",
  "locale": "pt-br",
  "revision": 2,
  "title": "Copiar arquivos com rclone por WebDAV",
  "summary": "Configure o WebDAV no rclone com uma chave de API do espaço de trabalho, simule uma cópia de teste, confira os arquivos enviados e entenda caminhos de raiz e limites de substituição.",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Código revisado em 2026-10-14: src/pages/developer/rclone.astro, apps/web/src/pages/integrations/webdav.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/xml.ts, apps/api/src/lib/versioned-write.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/usage/plan-limits.ts e apps/api/src/lib/plans.ts. Referências externas oficiais: https://rclone.org/webdav/, https://rclone.org/commands/rclone_copy/, https://rclone.org/commands/rclone_sync/, https://rclone.org/commands/rclone_obscure/ e https://rclone.org/docs/. Verificação de 2026-10-11 preservada: soma de verificação do rclone oficial 1.75.2 macOS ARM64 e configuração nativa, ambiente isolado HTTPS com o código atual, seis coleções na raiz, envio real de 56 bytes preservando arquivo exclusivo remoto, download separado com bytes iguais à origem e simulação com saída zero e nenhuma alteração. As capturas mantêm essa amostra. Acrescentadas regras de limites/substituição verificadas no código. Exclusão por sync e produção não verificadas. Correção da revisão: aquisição de vaga de uso por GET conferida em apps/api/src/lib/webdav/methods/get.ts, arquivos paralelos versus fluxos de intervalos por arquivo conferidos em https://rclone.org/docs/#multi-thread-streams-int e #multi-thread-cutoff-sizesuffix. Interpretação das opções e conteúdo do comando de download serial verificados em ambiente local temporário, não em conexão remota de produção. Distinção entre os fluxos adicionada em 2026-11-08 após consultar apps/web/src/components/rclone-import/remote-import-wizard.tsx e apps/rclone-worker/src/args.ts. Nenhuma importação nos servidores foi executada.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-remote-import"
  ],
  "keywords": [
    "configuração WebDAV no rclone",
    "cópia com rclone",
    "conexão remota dosya",
    "chave de API WebDAV",
    "coleção All",
    "simulação",
    "envio ao armazenamento na nuvem"
  ],
  "sourceRevision": 4,
  "sourceHash": "188ab6fdc47edb487adddce0572cfe1c636427289fa81d62eec91e319a12988e"
}
---
Este guia executa rclone no seu computador, que precisa permanecer disponível durante a cópia. Para copiar de outra nuvem nos servidores do dosya, use [Importar de outra nuvem](/integrations/remote-import).

Crie uma conexão remota rclone com **WebDAV**, o endereço HTTPS copiado do espaço de trabalho, seu e-mail e uma chave de API. Em uma conexão comum, envie a primeira amostra para **All** ou uma subpasta. Simule com `--dry-run`, execute `copy` e confira o destino e uma cópia baixada separadamente.

## Antes de começar

- Instale o rclone para seu sistema pela [página oficial de downloads](https://rclone.org/downloads/) e confirme que `rclone version` funciona no terminal. Este passo a passo foi conferido na versão 1.75.2 no macOS. Os prompts podem variar entre versões.
- Entre no dosya e selecione o espaço de trabalho desejado. Sua função deve permitir WebDAV e as operações que pretende usar.
- Prepare uma pasta local `sample-source` com uma amostra inofensiva, não vazia e de nome único. Guarde o original. Execute os comandos no diretório que contém essa pasta ou use o caminho real da origem.
- Escolha um destino de teste separado. Este guia usa uma pasta existente `rclone-checks` no espaço de trabalho. Crie-a em **Arquivos** se necessário.
- Este fluxo acessa arquivos comuns do espaço de trabalho. O Vault tem um fluxo próprio.

## Etapas: prepare a chave e o endereço

1. **Crie uma chave dedicada em Perfil → Chaves de API.** Use um nome reconhecível, como **rclone neste Mac**. Escolha **Acesso total** para este teste de envio. Essa permissão também permite mover e excluir no alcance permitido à conta. **Somente leitura** basta para listar e baixar. **Somente envio** não permite navegar nas pastas.
2. **Restrinja o alcance.** Abra **Restrições e validade**, escolha **Somente os que eu escolher** em **Protocolos**, marque **WebDAV** e selecione o **Espaço de trabalho** desejado. Confira outros limites antes de gerar a chave.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="Formulário de chave de API rclone com WebDAV selecionado como protocolo e o espaço de trabalho fixado em rclone help samples." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Para esta conexão WebDAV, selecione <strong>WebDAV</strong> e o espaço de trabalho desejado. Permissão, protocolo e restrições de espaço de trabalho são configurações independentes. <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


3. **Guarde a chave completa em sigilo.** Selecione **Gerar chave** e copie-a antes de fechar o resultado. Você a informará no prompt de senha do rclone. O nome ou prefixo salvo não autentica o cliente. Consulte [Gerenciar chaves de API](/developers/api-key).
4. **Copie o endereço WebDAV do espaço de trabalho.** Abra **Integrações → WebDAV** e copie a URL completa em **Endpoint e credenciais**, incluindo caminho de montagem, espaços codificados e barra final.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="Página de integração WebDAV do espaço de trabalho de exemplo com endereço de montagem completo e credenciais de e-mail da conta/chave de API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copie o endereço em <strong>Integrações → WebDAV</strong> do espaço de trabalho atual. O e-mail da conta é o nome de usuário, e a chave de API é a senha. <a href="/screenshots/rclone-endpoint-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


## Etapas: configure a conexão remota

1. **Inicie o assistente.** Execute `rclone config`, escolha **New remote** e use o nome `dosya-webdav`. Se ele já existir, escolha outro e use-o em todos os comandos abaixo.
2. **Escolha o módulo de acesso e as credenciais.** Digite os valores textuais em vez de copiar o número do provedor da captura de tela, pois ele pode mudar. Siga a [configuração WebDAV do rclone](https://rclone.org/webdav/) com estes valores:

| Prompt | O que informar |
| --- | --- |
| Storage | `webdav` |
| URL | Endereço HTTPS de montagem do dosya completo que você copiou |
| Vendor | `other` |
| User | E-mail da conta proprietária da chave de API |
| Password | Escolha informar sua própria senha, digite a chave de API completa e confirme |
| Bearer token | Deixe vazio |
| Edit advanced config? | No nesta primeira conexão |
| Keep this remote? | Yes, depois saia do assistente |


Use os prompts ocultos de senha. Mantenha o arquivo de configuração em sigilo. A senha ofuscada pelo rclone é reversível e não protege o arquivo como um cofre criptografado. Consulte a [explicação do rclone](https://rclone.org/commands/rclone_obscure/). Não coloque a chave em argumentos de comando, trechos de configuração compartilhados ou capturas de tela.

3. **Confira a conexão remota e a listagem das pastas.** Execute:

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

Em uma conexão remota comum ao espaço de trabalho, espere **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Os dois-pontos separam o nome da conexão remota do caminho. Uma chave restrita a uma pasta tem outra raiz. Veja os limites abaixo.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="Saída real do Terminal com a conexão remota WebDAV, credenciais ocultas pelo rclone e as seis coleções da raiz dosya." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>O cliente real lista seis coleções. Esta captura de diagnóstico usa <strong>rclone config redacted</strong>, que oculta usuário e senha. Substitua a URL local de exemplo pelo endereço HTTPS dosya que você copiou. <a href="/screenshots/rclone-config-list-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


## Etapas: simule e copie a amostra

1. **Confira os dois caminhos.** A pasta local `./sample-source` deve existir no diretório atual do terminal. `dosya-webdav:All/rclone-checks` é a pasta `rclone-checks` na coleção gravável **All**. Coloque caminhos com espaços entre aspas.
2. **Simule a operação.** Execute:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Confira os nomes e a direção. A simulação pode mostrar totais de transferência previstos ou progresso de 100%. A mensagem **Skipped copy as --dry-run is set** indica uma simulação, não comprova que um arquivo chegou.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="Saída nativa da simulação rclone informa que a cópia da amostra de 56 bytes foi ignorada porque a simulação está ativa." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong> identifica a simulação. A amostra consta no plano, mas este comando não a enviou. <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


3. **Execute a cópia.** Com os caminhos e a simulação corretos, remova `--dry-run`:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

Espere o comando terminar e confira os erros. `copy` pode atualizar nomes correspondentes no destino, mas não exclui os demais arquivos. Coloca o conteúdo de `sample-source` no destino escolhido, sem criar outra pasta `sample-source` ali. A [referência copy do rclone](https://rclone.org/commands/rclone_copy/) explica esse comportamento.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="Cópia real rclone com saída zero e listagem da amostra enviada e de um arquivo exclusivo remoto que já existia." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Após a cópia concluída da amostra, aparece a listagem do destino. <strong>existing-remote-only.txt</strong> permanece ao lado da nova amostra. <a href="/screenshots/rclone-copy-complete-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


4. **Confira no dosya.** Abra **Arquivos → rclone-checks** no mesmo espaço de trabalho e atualize se necessário. Confira o nome e o tamanho da amostra. A coleção WebDAV **All** corresponde à árvore comum do espaço de trabalho em Arquivos.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="Arquivos dosya em rclone-checks com a amostra enviada de 56 bytes e o arquivo preservado existing-remote-only.txt." width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>A amostra aparece na pasta desejada do espaço de trabalho como <strong>rclone-upload-check.txt</strong>, com 56 bytes. O arquivo remoto existente permanece ao lado dela. <a href="/screenshots/rclone-destination-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


5. **Confira uma cópia baixada separadamente.** Escolha uma nova pasta local vazia e copie da conexão remota para ela:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Essa direção baixa os arquivos da pasta remota. Abra a amostra que você baixou e confirme que é o arquivo esperado. Guarde a origem original durante a conferência.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Download real rclone da pasta de teste do espaço de trabalho para sample-download, concluindo duas transferências com saída zero." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Agora a origem é a pasta remota, e o destino é um diretório local separado. O exemplo baixa os dois arquivos de <strong>rclone-checks</strong>. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>


## Resultado esperado

A amostra aparece na listagem do destino no rclone e em **Arquivos** no dosya. Arquivos do destino ausentes na origem permanecem após `copy`, e a amostra baixada corresponde ao original.

## Limites e escolha de outra operação

- **Copy e sync têm efeitos diferentes.** `sync` iguala o destino à origem, incluindo exclusões necessárias. Simule e confira direção e destino antes de usá-lo. Este guia usa `copy`. Consulte a [referência sync](https://rclone.org/commands/rclone_sync/) antes de fazer espelhamento.
- **A raiz comum é um diretório de coleções.** Envie para **All** ou uma subpasta. A raiz da conexão e **Documents**, **Videos**, **Images**, **Shared** e **Deleted** são visualizações somente de leitura.
- **Raízes restritas a pasta diferem.** Com uma chave ancorada, os itens da pasta permitida aparecem diretamente, sem coleção **All**. Não acrescente `All/` às cegas. Veja as [restrições de pasta WebDAV](/integrations/webdav#folder-restricted-keys-and-other-limits).
- **O suporte a metadados varia.** Com Vendor `other`, o rclone usa WebDAV básico, sem seus recursos completos de comparação de hash/data de modificação. O dosya fornece datas dos arquivos, ETags e uma propriedade SHA-256 salva, quando disponível. Isso não significa que este módulo de acesso os use para conferir todo o conteúdo. Compare uma amostra baixada antes de confiar em decisões de reenvio.
- **Outros módulos de acesso têm outras configurações.** **Integrações → rclone** no dosya descreve a configuração nativa. Este guia usa `webdav`. Uma conexão `dosya`, S3 ou SFTP usa outras credenciais/opções e caminhos.
- **O comando de cópia não se agenda.** Tarefas automáticas, montagens e sincronização bidirecional precisam de configuração própria. Este fluxo não vincula pastas do computador para sincronização.


## Regras do espaço de trabalho, limites e substituições

Uma chave não concede permissões ausentes na sua participação como membro. Listar exige acesso a arquivos. Baixar exige também permissão de download. Enviar e criar pastas exigem permissões próprias da função. Chave e função devem permitir **WebDAV**. Fixar um espaço de trabalho não dá acesso a outro. A restrição de pasta limita a conexão remota àquela subárvore. Arquivos ou ancestrais bloqueados podem retornar HTTP **423 Locked**, mesmo com permissão comum da função.

Na conexão restrita a uma pasta, use `rclone lsf dosya-webdav:` primeiro. Se `rclone-checks` for um item dessa raiz, acesse como `dosya-webdav:rclone-checks`, sem `All/`. Uma chave cuja raiz é a própria pasta de teste acessa o conteúdo como `dosya-webdav:`. Coleções inteligentes são visualizações virtuais numa montagem comum. Não tente sincronizar sua raiz como sistema de arquivos gravável.

Enviar um arquivo cujo nome já existe na pasta real escolhida substitui o conteúdo atual por uma **nova versão desse arquivo**. Versões anteriores consomem armazenamento e seguem limites de histórico: o teto padrão do espaço de trabalho é **10 versões**, e um teto configurado em zero ou menos elimina esse limite de quantidade. Versões antigas de proprietários no plano grátis também podem ser removidas após **7 dias**, mantendo a mais recente. Copiar é mais seguro que espelhar para itens exclusivos remotos, mas não garante preservar nomes correspondentes.

Regras de extensão, tamanho máximo de arquivo do espaço de trabalho, limites de tamanho da credencial/função e armazenamento disponível valem para WebDAV. A requisição deve incluir `Content-Length`. Enviar fluxo de tamanho desconhecido pode retornar **Content-Length header is required** em vez de um envio utilizável. Downloads também consomem a cota diária de saída de dados. O padrão interno do plano grátis é **100 GiB por dia**. O catálogo do plano ativo ou limites explícitos de chave/função podem definir outro teto. Restrições explícitas de requisições e transferências simultâneas ainda valem, embora tetos de chamadas/simultaneidade impostos pelo plano não se apliquem ao tráfego WebDAV.

O rclone usa **4 arquivos em paralelo** por padrão. `--transfers 1` reduz a quantidade, mas não serializa sozinho um download grande. Acima do limiar padrão de **256 MiB**, downloads da nuvem para o computador podem abrir **4 fluxos de intervalos para um arquivo**. O dosya usa uma vaga de transferência simultânea por fluxo GET. Assim, um arquivo pode exceder o limite de uma vaga da chave ou função. Para repetir um download de forma controlada, desative também os fluxos paralelos por arquivo:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

Veja as opções de [arquivos em paralelo](https://rclone.org/docs/#transfers-int) e [fluxos por arquivo](https://rclone.org/docs/#multi-thread-streams-int) do rclone. Elas reduzem downloads simultâneos, mas não contornam limites de frequência de requisições ou saída de dados. HTTP **429** inclui orientação de nova tentativa quando a política de uso a fornece. Reler o arquivo baixado para verificação consome mais saída de dados. Mantenha a amostra pequena.

Confira o status de saída imediatamente após a cópia: `echo $?` num shell POSIX ou `$LASTEXITCODE` no PowerShell. A saída **0** indica ausência de erros restantes do comando, mas também pode significar que nada precisava de transferência. Em saída diferente de zero, confira o registro de erros antes de considerar a tarefa agendada concluída. Veja os [códigos de saída do rclone](https://rclone.org/docs/#exit-code) e [controles de transferência](https://rclone.org/docs/#transfers-int).

## Solução de problemas

**Comando não encontrado.** Confira a instalação do executável e o PATH pelas instruções oficiais. Abra outro terminal se o PATH tiver mudado.

**Conexão remota desconhecida ou arquivo de configuração não encontrado.** Execute `rclone listremotes` e `rclone config file` na conta e no ambiente do comando. Confira nome, dois-pontos e caminho `--config` personalizado. Outro shell, tarefa agendada ou contêiner pode usar outra configuração.

**Diretório de origem não encontrado.** Confira o diretório atual do terminal e o caminho da pasta local. Caminhos relativos como `./sample-source` partem do diretório atual. Coloque caminhos com espaços entre aspas.

**Sem autorização ou falhas repetidas de autenticação.** Use o e-mail do proprietário e a chave de API completa no prompt de senha. Confira validade/revogação e atualize a conexão se a chave foi substituída. Colar a chave diretamente no campo `pass` da configuração não equivale a completar o prompt de senha.

**Acesso ou envio recusado.** **This API key is not permitted to use WebDAV**, **This role is not permitted to use WebDAV**, **Upload not allowed** e **API key scope 'read' cannot upload files** indicam restrições diferentes. Confira a configuração pertinente em vez de trocar uma senha válida. Em conexão comum, use **All**, não uma visualização inteligente. Restrições de endereço, horário, uso e destino ainda valem.

**Erro de certificado.** Confira o endereço HTTPS copiado e o host desejado. Não desative a verificação de certificados para ocultar um erro de produção sem explicação. Envie o erro ao suporte em particular.

**A simulação mostra 100%, mas não aparece arquivo.** Ela só planejou a transferência. Execute a cópia conferida sem `--dry-run` e verifique o destino real.

Se persistir, envie ao [suporte privado](https://app.dosya.dev/support) a versão do rclone, o módulo de acesso, a operação e o erro. Remova credenciais e caminhos privados dos diagnósticos. Revise mesmo uma configuração com dados ocultos antes de compartilhar.

## Perguntas frequentes

### WebDAV é o mesmo módulo de acesso nativo do dosya?

São módulos de acesso diferentes do rclone. Este guia usa `type = webdav`, o endereço WebDAV do espaço de trabalho e **All** na raiz comum.

### Copy exclui arquivos que só estão no dosya?

`copy` mantém os demais arquivos do destino, mas pode atualizar um nome correspondente. `sync` faz exclusões. Confira essa operação separadamente.

### Onde enviar se All não aparece?

Confira se a chave ou sua participação no espaço de trabalho tem restrição de pasta. A pasta permitida é a raiz, e seus itens aparecem diretamente.

## Guias relacionados

- [Conectar ao dosya com WebDAV](/integrations/webdav)
- [Gerenciar chaves de API](/developers/api-key)
- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Configurar sincronização no computador](/desktop/sync-folder)

