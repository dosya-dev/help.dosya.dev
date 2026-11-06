---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar uma mudança da chave do host SFTP",
  "summary": "Verifique a mudança da chave do host SFTP por um canal confiável do dosya, substitua a chave salva só após confirmar a igualdade exata e reconecte com confiança.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do código em 2026-10-14 com base em apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts e apps/help/src/content/articles/sftp-connect.md. Não foram verificadas a impressão digital da chave do host em produção nem uma rotação real.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "verificar mudança da chave do host SFTP",
    "detalhes de confiabilidade da conexão SFTP",
    "ajuda dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** significa que a chave apresentada pelo servidor difere da salva pelo cliente para esse host e porta. Pode decorrer de rotação legítima, um endereço alternativo desatualizado ou conexão ao servidor errado. Também pode indicar interceptação. Não exclua o registro salvo até uma comparação confiável explicar a mudança.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Fluxo em quatro etapas: cancelar a sessão com chave alterada, solicitar separadamente a impressão digital da chave do host em produção, comparar cada caractere e substituir só o registro verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo em quatro etapas: cancelar a sessão com chave alterada, solicitar separadamente a impressão digital da chave do host em produção, comparar cada caractere e substituir só o registro verificado. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O destino documentado do dosya é `sftp.dosya.dev` na porta `2222`. Registros de hosts conhecidos em portas não padrão costumam usar tanto o nome do host quanto a porta. Confirme qual entrada o cliente questiona. O repositório contém a configuração de inicialização do servidor, mas nenhuma impressão digital certificada da chave do host em produção.

## Etapas

1. Cancele a conexão antes de enviar a chave de API usada como senha com o e-mail da conta. Salve o aviso, algoritmo e impressão digital apresentados, nome do host, porta, versão do cliente e horário.
2. Confira se o site salvo usa endereços alternativos, IPs diretos, proxies ou porta 22. Corrigir um endpoint errado é mais seguro que mudar a confiança no host errado.
3. Solicite ao suporte do dosya ou ao administrador a impressão digital atual da chave do host em produção por um canal separado desta conexão SFTP. Pergunte se houve rotação planejada e qual tipo de chave deve ser apresentado.
4. Compare a impressão digital confiável com o novo valor, caractere por caractere. Algoritmo diferente ou um só caractere alterado significa falha na conferência. Mantenha o registro antigo e a conexão fechada.
5. Só após confirmar a igualdade exata, remova ou substitua a única entrada salva para `sftp.dosya.dev:2222` pelo gerenciador de chaves do host do cliente. Não limpe todo o banco de hosts conhecidos nem ative confiança automática.
6. Reconecte-se, confira se o prompt mostra a chave confirmada, autentique-se com a chave de API dedicada e liste o espaço de trabalho sem gravar. Informe imediatamente qualquer segunda mudança.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Visão geral do SFTP dosya com o endpoint documentado na porta 2222, conferido antes de mudar o registro salvo da chave do host." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do SFTP dosya com o endpoint documentado na porta 2222, conferido antes de mudar o registro salvo da chave do host. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Mudar o registro da chave SSH do host não afeta a validade, o escopo, a restrição a um espaço de trabalho ou as permissões da função da chave de API. Da mesma forma, revogar uma chave de API não atualiza o registro de confiança SSH. São verificações independentes de identidade.

Não envie ao suporte o segredo `dos_…`, a configuração completa do cliente nem o banco privado de hosts conhecidos. As impressões digitais públicas antiga e nova, algoritmo, endpoint, data e hora e nome do cliente bastam para decidir sobre a verificação.

## Resultado esperado

O registro de confiança salvo só muda depois que a nova impressão digital corresponde ao valor do dosya confirmado separadamente. A conexão seguinte chega a `sftp.dosya.dev:2222`, apresenta a chave verificada e conclui uma listagem inofensiva do espaço de trabalho.

## Guias relacionados

- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Resolver problemas de SFTP](/troubleshooting/sftp)
