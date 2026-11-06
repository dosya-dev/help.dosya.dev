---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpe com segurança um cache desatualizado do Vault",
  "summary": "Limpe só o estado local do Vault com segurança: termine transferências, use Bloquear, entenda os dados de referência dos Espaços e evite destruir o Vault de forma irreversível.",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx, apps/api/src/pages/api/e2ee/user-keys.ts e packages/e2ee-client/src/file.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "limpar cache do dispositivo no Vault",
    "recuperação e diagnóstico do Vault",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Segredos do Vault ficam só na memória. O navegador salva dados não secretos dos Espaços: IDs, nomes, vínculos de propriedade, grupos por espaço de trabalho e status compartilhado. Não guarda senha do Vault, chave de recuperação, chave privada, sessão nem bytes de arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Mapa de quatro etapas adaptado ao tema: terminar transferências do Vault, escolher Bloquear, limpar dados do site dosya e baixar um arquivo conhecido do Espaço esperado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O procedimento de cache usa controles existentes do navegador e do Vault, sem inventar um botão de redefinição no app. <a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Aguarde até o Vault parar de mostrar a estrutura de carregamento e qualquer envio produzir **Enviado** ou **Erro ao enviar.**. Não há fila persistente de transferências para retomar após limpar o estado do navegador.
2. Escolha **Bloquear** no cabeçalho do Vault. Isso descarta de imediato a sessão na memória, o Espaço aberto, as entradas descriptografadas, a lista de membros e o erro atual.
3. Recarregue o Vault e desbloqueie de novo. Use primeiro esse procedimento de redefinição disponível no app. Ela preserva a lista local não secreta de Espaços e busca o estado criptografado com uma sessão nova.
4. Se os nomes de Espaços continuarem desatualizados, saia da conta e limpe os dados do site do dosya nas configurações do navegador. Isso remove o registro `dosya_e2ee` do localStorage e outros estados do site. Será preciso entrar de novo.
5. Volte a **Vault** e desbloqueie com a senha do Vault ou **Usar chave de recuperação**. Aguarde o dosya listar os Espaços disponíveis para a identidade no servidor.
6. Abra o Espaço e a pasta esperados e baixe um arquivo pequeno conhecido. A descriptografia bem-sucedida comprova que os dados na nuvem e a identidade atual ainda correspondem.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Tela de desbloqueio do Vault do dosya por chave de recuperação com os controles Recovery key, Unlock, Use passphrase e Destroy vault and start over." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Após limpar o estado local, use a senha do Vault ou a chave de recuperação salva para reconstruir a sessão na memória. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Evite o controle errado.** **Destruir o Vault e recomeçar** não limpa o cache. Exclui para sempre a identidade do Vault, as concessões de acesso e a participação do solicitante em Espaços após a confirmação da senha da conta. Outros membros mantêm suas identidades e acesso aos dados de Espaços compartilhados. A verificação em duas etapas por app de autenticação também exige um código atual. Uma conta com essa verificação por código de email deve trocar para um app de autenticação antes de poder destruir.

## Resultado esperado

Uma sessão nova na memória carrega metadados e arquivos de Espaços criptografados sem excluir conteúdo do servidor. Se limpar os dados do site, só os dados de referência não secretos do navegador se perdem. A identidade do Vault fica intacta.

## Guias relacionados

- [Recupere o acesso ao Vault com credenciais salvas](/files/vault-recovery)
- [Resolva erros de desbloqueio do Vault](/troubleshooting/vault-unlock)
