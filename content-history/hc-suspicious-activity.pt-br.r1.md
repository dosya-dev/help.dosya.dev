---
{
  "articleId": "hc-suspicious-activity",
  "locale": "pt-br",
  "revision": 1,
  "title": "Responder a atividades suspeitas na conta",
  "summary": "Contenha um login ou uma mudança desconhecida na conta: proteja o e-mail, mude a senha, revogue sessões e chaves, revise as atividades e contate o suporte.",
  "category": "account",
  "articleSlug": "suspicious-activity",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Os controles atuais de senha, sessões, chaves de API, atividades do espaço de trabalho e suporte privado foram revisados no app local atual e nos testes automatizados pertinentes em 2026-10-12. É um fluxo de trabalho de contenção, sem garantia de investigação forense completa. Os elementos visuais e o texto repetido foram revisados conforme as instruções existentes da tarefa e o tema da captura de tela deste guia. Migração: apps/help/scripts/rewrite-task-copy.mjs. Nenhum comportamento do produto ou arquivo de imagem mudou. Correção pontual do texto original conferida em 2026-10-23 em apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts e src/pages/contact.astro. Foram qualificados a propagação do cache e o vínculo de credenciais preservadas, quando aplicável. As instruções de revogação web e contato sem login foram alinhadas. A janela TOTP de três intervalos foi distinguida da tolerância de diferença no relógio. A data da revisão integral e as capturas existentes mantêm seu escopo original. Nenhuma ação foi executada em conta de produção.",
  "related": [
    "hc-sessions",
    "hc-api-key",
    "hc-workspace-activity",
    "hc-contact-support"
  ],
  "keywords": [
    "atividade suspeita",
    "conta comprometida",
    "dispositivo perdido",
    "revogar sessão",
    "trocar chave de API",
    "incidente de segurança"
  ],
  "sourceRevision": 3,
  "sourceHash": "e1097eb6903dc69f2f57cdeeeab9931bdc7ffcc2d459b334d2db03c0e0cdcd11"
}
---
Se não reconhecer um login, uma mensagem de redefinição de senha, uma ação de API ou uma mudança no espaço de trabalho, proteja a conta em um dispositivo confiável. Preserve detalhes úteis sem atrasar a contenção nem expor segredos.

## Antes de começar

- Use um dispositivo confiável e proteja a conta de e-mail conectada ao dosya.
- Registre o horário, a ação visível e o espaço de trabalho ou recurso afetado. Não copie senhas, códigos de uso único, códigos de recuperação, segredos de chaves de API nem links privados.
- Se não conseguir entrar, use primeiro os guias de recuperação de senha e segundo fator.

## Passos: conter o acesso à conta

1. Mude a senha do dosya em **Perfil → Senha e 2FA**. Se estiver sem acesso, peça uma redefinição de senha.
2. Confirme que a verificação em duas etapas está ativa e substitua os códigos de recuperação se puderem ter sido expostos.
3. Abra **Perfil → Sessões** e identifique **Atual**. A página web não tem controle de revogação individual. Use **Encerrar todas as outras sessões** para encerrar outras credenciais, preservando a credencial de quem faz a requisição e suas credenciais locais diretamente vinculadas. Após a invalidação do cache se propagar, atualize a lista. Se houver outro dispositivo sob seu controle, confira nele a recusa de uma nova requisição autenticada.
4. Abra **Perfil → Chaves de API**. Revogue primeiro chaves desconhecidas ou possivelmente expostas, inclusive as salvas em um dispositivo perdido. Crie um acesso substituto só para integrações ainda confiáveis. Caches de autorização da API podem reter brevemente o acesso antigo enquanto a invalidação se propaga.
5. Revise integrações conectadas e apps de IA. Desconecte o que não reconhecer.
6. Em cada espaço de trabalho importante, abra **Atividade** e filtre pelo horário, membro e ação relevantes.
7. Confira membros, links de convite, links de compartilhamento e solicitações de arquivos em busca de acesso inesperado.
8. Se a origem ou o impacto não estiverem claros, contate o suporte privado com os indícios após ocultar dados sensíveis.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Lista de sessões ativas do dosya com o dispositivo atual, outros conectados e controles para revisar o acesso à conta." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Revise primeiro os dispositivos conectados e revogue sessões que não reconhecer. Revogar sessões não substitui a troca de chaves de API. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de chaves de API do dosya com credenciais nomeadas e controles para revisar e revogar acesso por programação." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Revise as chaves de API separadamente. Revogue e substitua qualquer credencial que possa ter sido copiada do dispositivo ou serviço afetado. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Após a invalidação do cache se propagar, as sessões e credenciais revogadas não autorizam novas requisições. O login com senha exige a senha alterada, e o segundo fator configurado continua obrigatório. Os métodos OAuth vinculados seguem separados. As atividades do espaço de trabalho e o estado atual dos recursos dão uma visão limitada das ações registradas para incluir em um chamado.

## Limites e escopo da investigação

- Revogar sessões não revoga chaves de API. Revogar chaves de API não encerra sessões de navegador.
- Mudar a senha não desfaz mudanças já concluídas em arquivos, links, membros ou configurações.
- As atividades registram os eventos e metadados previstos. Não são uma ferramenta de inspeção de conteúdo de arquivos nem garantem uma investigação forense completa.
- A geolocalização por IP pode refletir uma VPN, proxy, operadora ou gateway corporativo.
- As chaves e o estado de desbloqueio do Vault têm limites próprios de recuperação e destruição.
- Nunca publique indícios de incidentes que contenham URLs privadas, endereços IP ou identificadores de conta.

## Solução de problemas

**Não consigo acessar a conta.** Proteja a caixa de e-mail, redefina a senha e use um código de recuperação salvo se a verificação por app de autenticação estiver ativa.

**Perdi um dispositivo.** Em um dispositivo confiável, revogue outras sessões e chaves salvas no aparelho perdido que possam ter sido expostas. Desconecte integrações desconhecidas e revise as atividades recentes do espaço de trabalho. Confira se a credencial revogada não aparece mais na lista atualizada. Não é preciso testar o aparelho perdido.

**Um membro desconhecido entrou.** Revogue links de convite ativos, remova o membro, revise mudanças de função e pastas e preserve as datas e horas das atividades.

**Arquivos ou configurações mudaram.** Use o fluxo de trabalho de restauração ou administração adequado. As atividades, por si só, não desfazem mudanças.

**O suporte precisa de indícios.** Informe horário aproximado, e-mail da conta, nome do espaço de trabalho, ação, resultado e IDs de requisição ou sessão pelo [suporte privado](https://app.dosya.dev/support). Não inclua segredos no chamado.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Gerenciar chaves de API](/developers/api-key)
- [Ler atividades e detalhes de auditoria do espaço de trabalho](/workspaces/activity)
- [Contatar o suporte com informações úteis](/troubleshooting/contact-support)
