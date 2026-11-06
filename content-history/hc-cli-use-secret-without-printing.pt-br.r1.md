---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Passe uma credencial à CLI sem exibi-la",
  "summary": "Forneça a chave de API do dosya pela entrada padrão ou variável secreta de ambiente. Mantenha permissões privadas nos arquivos e revogue credenciais salvas sem registrá-las.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts e apps/cli/tests. Credenciais de produção não foram criadas nem revogadas.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "usar segredo na CLI sem exibir",
    "detalhes de automação da CLI do dosya",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
As chaves de API do dosya começam com `dos_`. Evite argumentos com segredos literais. A lista de processos e o histórico do shell podem expor a chave. A CLI avisa quando ela é passada direto na linha de comando.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Quatro painéis: carregar a chave de forma privada, passar fora dos argumentos, limpar o segredo temporário e escolher logout local ou revogação no servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como carregar a chave de forma privada, passar fora dos argumentos, limpar o segredo temporário e escolher logout local ou revogação no servidor. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Busque a chave num gerenciador de segredos aprovado durante a execução.
- Defina `XDG_CONFIG_HOME` para um diretório privado ao salvar. Diretórios e arquivos de configuração devem manter modos 0700 e 0600.
- `config get` oculta a chave. Não crie fluxos de trabalho que tentem lê-la de volta.

## Etapas

1. Carregue o segredo numa variável temporária de ambiente sem exibi-lo. Desative o rastreamento de comandos ao buscar o segredo e chamar a CLI.
2. Para um comando, exporte `DOSYA_API_KEY` só para esse processo. Para autenticação salva, passe o segredo por pipe à entrada padrão usando a opção compatível `--key -`.
3. Execute `dosya whoami --json` e valide a identidade esperada. Capture stdout e stderr sem exibir o ambiente.
4. Remova a variável do shell assim que o processo terminar. Confira se registros da tarefa, relatórios de falha e ferramentas de depuração que envolvem a execução não despejam o ambiente.
5. Use logout local para remover só a credencial salva na máquina. Use `logout --revoke` se precisar invalidar também a chave no servidor.
6. Confira o resultado da revogação. Se falhar no servidor, a chave local é mantida para tentar de novo. Um 401 remove uma credencial local já inutilizável. Verifique se a saída da configuração continua ocultando a chave.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Visão geral da CLI do dosya com referências de instalação e comandos para passar credencial à CLI sem exibir." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da CLI fornece as referências de instalação e comandos usadas em “Passe uma credencial à CLI sem exibi-la”. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A CLI autentica sem pôr a chave nos argumentos nem nos registros. O arquivo salvo continua privado. A opção de logout corresponde à intenção escolhida: remover só localmente ou também revogar no servidor.

## Resolva problemas

**A CLI avisa sobre uma chave literal.** Substitua a credencial exposta e passe a usar entrada padrão ou injeção secreta de ambiente.

**Revogar falha com erro de rede.** A chave local é mantida para tentar a ação no servidor de novo. Proteja o arquivo de configuração até lá.

**Um registro de CI contém o ambiente.** Remova etapas que despejam o ambiente e substitua a chave. A ocultação em `config get` não limpa outras ferramentas de registro.

## Guias relacionados

- [Autentique a CLI do dosya](/developers/cli-authenticate)
- [Use a saída JSON da CLI](/developers/cli-json-output)
