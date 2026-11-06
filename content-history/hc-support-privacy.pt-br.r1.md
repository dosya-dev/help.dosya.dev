---
{
  "articleId": "hc-support-privacy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Compartilhe diagnósticos com o suporte do dosya com segurança",
  "summary": "Prepare etapas reproduzíveis, datas e horários, detalhes do cliente, IDs, registros e capturas de tela sem expor credenciais, links privados nem conteúdo de arquivos.",
  "category": "troubleshooting",
  "articleSlug": "support-privacy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/support.tsx; apps/web/src/pages/support-ticket.tsx; apps/web/src/components/support/attach-images.tsx; apps/web/src/components/support/report-problem-dialog.tsx; apps/api/src/pages/api/support/tickets/index.ts; apps/api/src/pages/api/support/tickets/[id]/reply.ts; apps/api/src/lib/support.ts; apps/help/src/content/articles/contact-support.md; apps/help/src/content/articles/suspicious-activity.md. Nenhum chamado foi enviado. Só evidências do repositório local, sem requisição em produção. Conferência pontual em 2026-10-23: attach-images.tsx usa MAX_BYTES = 5 * 1024 * 1024 e só recusa tamanhos acima disso. O limite inclusivo de 5 MiB difere do texto “under 5 MB” do formulário. Data original da revisão completa mantida.",
  "related": [
    "hc-contact-support",
    "hc-suspicious-activity",
    "hc-vault-recovery"
  ],
  "keywords": [
    "chamado de suporte seguro",
    "ocultar dados sensíveis em registros de diagnóstico",
    "privacidade no suporte do dosya",
    "compartilhar detalhes de erro com segurança"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cc59ea7aac74517f97d3482b72c4a09f0d2986fff3f9f5531c8fe89c4aa6182"
}
---
O suporte precisa de detalhes para reproduzir e correlacionar uma falha, mas não de segredos de autenticação nem de um arquivo privado inteiro. Monte o relato em torno de uma ação, um período e o mínimo de evidências que mostrem o resultado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/support-privacy-workflow-map-2026-10-14.webp" alt="Etapas de um relato seguro ao suporte: reproduzir uma vez, anotar horário e ambiente, copiar o erro exato sem dados sensíveis, recortar anexos, conferir segredos e guardar o ID do chamado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Datas e horários que permitam cruzar registros e IDs sem segredos são mais úteis que registros amplos. Revise cada campo e anexo antes de criar o chamado. <a class="workflow-map-full" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Confira [status.dosya.dev](https://status.dosya.dev/) primeiro se várias áreas falharem juntas. Reproduza a ação uma vez só se isso não puder duplicar pagamento, convite, exclusão, envio, tarefa de webhook, link público nem mensagem externa.

Anote:

- tarefa, etapas em ordem, resultado esperado e obtido;
- data, horário local, fuso e último horário em que funcionou;
- interface e versão do dosya: navegador, celular, computador, CLI, API, S3, SFTP, WebDAV ou integração;
- sistema operacional e versão do cliente ou ambiente de execução relevante;
- nome/ID do espaço de trabalho ativo e ID do recurso afetado sem segredos, se for seguro;
- erro exato, status HTTP/SFTP, código de saída da CLI ou ID de requisição, entrega ou tarefa;
- se ocorre sempre e quais verificações seguras já foram feitas.

Use um item descartável se possível. Se a falha envolve arquivo confidencial, comece por tipo, tamanho aproximado, destino e resultado da política, em vez de anexar o original.

## Remova segredos e meios de acesso privados

Não inclua senha do dosya, código de verificação de e-mail, código do app de autenticação, código de recuperação, cookie de sessão, token Bearer, chave de API, segredo S3, segredo de assinatura de webhook, senha ou chave de recuperação do Vault, número/código de segurança do cartão nem URL privada de compartilhamento ou solicitação de arquivos.

URL de download assinada, código de autorização OAuth e token de link privado dão acesso mesmo sem parecer senha. Oculte os parâmetros de consulta e fragmentos das URLs. Em requisições HTTP, remova `Authorization`, `Cookie`, `X-Dosya-Signature` e outros cabeçalhos de credenciais antes de compartilhar. Substitua segredos por rótulos como `[API KEY REDACTED]`. Não deixe os primeiros nem os últimos caracteres visíveis.

Se uma credencial já foi publicada, substitua ou revogue essa credencial imediatamente. Depois, diga ao suporte que tipo foi exposto e quando. Editar uma mensagem depois não garante que nunca houve cópias fora da conversa visível.

## Recorte registros e capturas de tela

Inclua só linhas próximas à requisição que falhou. Preserve o erro exato, o status, a operação, a data e a hora e o ID, sem segredos. Remova dados completos do ambiente, cabeçalhos de autorização, nomes de usuário locais, caminhos de pastas pessoais, nomes de arquivos sem relação, e-mails e conteúdo de dados ou arquivos.

O campo de anexos aceita PNG, JPEG, WebP e GIF. Cada imagem pode ter até 5 MiB (5.242.880 bytes), com até três por mensagem. O formulário diz “under 5 MB”. Recorte a imagem para mostrar apenas o controle e o erro relevantes antes de enviar. Esse controle de imagens não aceita gravação de tela, arquivo compactado, documento nem o arquivo original envolvido na falha. Descreva o problema e aguarde um método privado de transferência aprovado.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Exemplo de configurações de segurança do espaço de trabalho do dosya. Controles específicos do espaço devem ser recortados e ter dados sensíveis ocultados antes de anexar ao chamado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Configurações do espaço podem expor nomes, políticas e escolhas de acesso. Mantenha só o controle necessário para explicar e oculte valores sem relação com o problema. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Crie e revise o chamado privado

1. No app web com sessão iniciada, abra o menu de perfil e escolha **Obter ajuda**.
2. Selecione **Criar chamado** e a categoria mais próxima, como **Problema técnico**.
3. Use um assunto com a ação e o resultado. O limite é de 200 caracteres.
4. Insira as etapas e evidências. A descrição permite 10.000 caracteres.
5. Anexe até três imagens compatíveis sem dados sensíveis, cada uma com até 5 MiB (5.242.880 bytes).
6. Releia o rascunho inteiro, incluindo nomes de arquivos e barras de endereço visíveis. Selecione **Criar chamado** uma vez.

A conversa criada aparece em **Aberto**. Adicione os próximos registros ao mesmo chamado para manter datas, horários e respostas juntos. Não crie outro chamado só para pedir uma atualização. **Relatar um erro** é um fluxo separado de diagnóstico estruturado. Revise os dados que serão enviados. Use **Criar chamado** para conversar sobre sua conta.

## Exemplos de diagnóstico por interface

| Problema | Evidências úteis | Excluir |
| --- | --- | --- |
| Envio/download | Tipo, bytes aproximados, espaço/pasta, estado da transferência, mudança de rede, erro exato | Dados confidenciais originais, URL de download assinada, cookies |
| Compartilhamento/solicitação | Etapa de criação/abertura/download, validade, destinatário/navegador, ID se seguro | Token público, senha/código de acesso, dados privados desnecessários do destinatário |
| MCP/OAuth | Cliente/versão, URL do servidor, etapa do consentimento, espaço, ferramenta, resposta exata sem segredos | Token de acesso ou token de atualização, código de autorização, texto de arquivos exposto |
| API/S3/SFTP/CLI | Método/operação, versão, endpoint/porta, status/código, horário, ID da requisição sem dados sensíveis | Chave, segredo, cabeçalho Authorization, caminho privado completo do objeto |
| Backup no celular | Plataforma/versão do app, nome de Backup, escopo de permissão, política, espaço, tipo/tamanho do item | Fotos, lista completa da biblioteca, credenciais de backup do dispositivo |
| Cobrança/conta | Plano, data da fatura, só quatro últimos dígitos se pedidos, método de entrada, erro exibido | Cartão completo, código de segurança, senha, códigos de verificação em duas etapas/recuperação |

## Resultado esperado

Procure no rascunho e nos anexos `dos_`, `DOSYA`, `whsec_`, `Authorization`, `Cookie`, `token=`, `code=`, parâmetros de consulta longos, códigos QR e URLs privadas. Confira se o horário inclui fuso e se o relato identifica uma operação concreta que falhou. Guarde a referência do chamado.

Uma resposta legítima do suporte não precisa de senha, código de verificação em duas etapas, chave de recuperação do Vault nem segredo completo de API/S3. Se pedirem, não forneça. Use a conversa de suporte existente com sessão iniciada para questionar o pedido e proteger credenciais já expostas.

## Guias relacionados

- [Procure o suporte](/troubleshooting/contact-support)
- [Responda a atividade suspeita](/account/suspicious-activity)
- [Recupere o acesso ao Vault](/files/vault-recovery)
