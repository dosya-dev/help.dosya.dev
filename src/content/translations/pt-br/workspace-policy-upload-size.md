---
{
  "articleId": "hc-workspace-policy-upload-size",
  "locale": "pt-br",
  "revision": 1,
  "title": "Definir uma política de tamanho de envio no espaço de trabalho",
  "summary": "Defina o tamanho máximo por arquivo enviado, entenda a aplicação em GiB nos diferentes métodos de envio e teste o limite sem arriscar dados em produção.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-upload-size",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts e upload-limits.ts, lib/upload/extension-policy.ts, init-gates.ts, measured-quota.ts e seus testes de limites. Nenhuma configuração ou envio em produção foi tentado.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "política de tamanho de envio do espaço de trabalho",
    "aplicação das políticas do espaço de trabalho",
    "limite de tamanho de arquivo enviado",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "58c3fe2660de6a62b62a31aee59aee8e2e4c81a9afb61972e3eee622a120e6a1"
}
---
**Tamanho máximo de arquivo enviado** é o máximo por arquivo em todo o espaço de trabalho. É independente do armazenamento da conta, do máximo total do espaço, do armazenamento por membro, dos limites de envios simultâneos e dos limites de uma credencial de API.

O valor aparece em GB, mas usa bytes binários. Cada GB inserido equivale a 1.073.741.824 bytes. Um arquivo exatamente no limite é aceito por essa regra. Um byte a mais é recusado.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp" alt="Sequência que define o máximo de envio do espaço de trabalho em GB inteiros e testa arquivos abaixo e acima do limite." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Salve **Max upload file size** e comprove o limite com arquivos descartáveis de tamanho exato em bytes conhecido. <a href="/screenshots/workspace-policy-upload-size-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Permissões e regras dos valores

As funções padrão de proprietário e administrador permitem alterar esse campo. Uma função personalizada precisa de **Acessar configurações** e **Alterar tamanho máximo de arquivo**. Membros sem permissão de edição ainda podem consultar o limite aplicável antes de enviar arquivos.

Use um valor inteiro de pelo menos 1 GB para uma política prática. A API arredonda configurações de armazenamento para GB inteiros, aceita o campo vazio para remover esse máximo e recusa valores acima da capacidade efetiva de armazenamento do proprietário. Valores negativos ou não numéricos são recusados. Inserir `0` define o limite em zero bytes e bloqueia todo arquivo não vazio. Limpe o campo se não quiser um máximo por arquivo no espaço de trabalho.

O servidor verifica o tamanho declarado antes de abrir um envio retomável e confere os bytes recebidos na conclusão. Declarar um tamanho de arquivo menor não contorna a política. A mesma verificação vale para sessões comuns e para recebimentos com medição de bytes, como envios em lote, sincronização e importação. Um cliente ou protocolo pode impor um limite adicional menor.

## Etapas

1. Mude para o espaço de trabalho que deve receber a regra e abra **Configurações → Limites máximos**.
2. Encontre **Tamanho máximo de arquivo enviado**. Confira o sufixo **GB** e confirme que não está editando **Armazenamento por membro** nem **Limite total de armazenamento do espaço de trabalho**.
3. Insira o valor aprovado em GB inteiros, sem ultrapassar a capacidade do plano indicada para o armazenamento efetivo do proprietário.
4. Selecione o ícone de Salvar ao lado da linha. O aviso de sucesso mostra **Limite atualizado** e **Seu limite máximo foi salvo.**
5. Recarregue **Configurações → Limites máximos** e confira se o mesmo número é exibido.
6. Envie um arquivo descartável bem abaixo do limite. Confirme a conclusão e o tamanho exato em bytes.
7. Tente enviar outro arquivo descartável maior que `configured GB × 1,073,741,824`. O servidor deve recusá-lo com a mensagem de tamanho máximo do espaço de trabalho, sem publicar um arquivo concluído.
8. Exclua o arquivo de teste aceito e esvazie a lixeira se precisar liberar os bytes na contagem de armazenamento.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Configurações de Hard limits com a linha Max upload file size e seu controle Save." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O máximo por arquivo tem permissão e ação Salvar próprias. Mudá-lo não aumenta a capacidade da conta nem a capacidade total do espaço de trabalho. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que usuários e clientes recebem

- Respostas da verificação prévia mostram `max_file_size_gb` aos membros autenticados do espaço de trabalho para que os clientes avisem antes do envio.
- Um arquivo acima da regra recebe **File exceeds the … GB size limit for this workspace**.
- Uma credencial com limite de bytes menor pode recusar antes com HTTP 413. A credencial e a regra do espaço de trabalho precisam permitir o envio.
- O corpo do envio em várias partes também precisa corresponder ao tamanho declarado na inicialização. Um corpo maior pode receber **Upload body is larger than the file_size declared at init**.
- O endpoint dedicado a lotes pequenos tem máximo de transporte independente de 5 MiB por arquivo e pode retornar **File too large for batch**, mesmo com um valor maior no espaço de trabalho.

Arquivos existentes e versões concluídas não são redimensionados nem excluídos ao reduzir esse valor. O novo limite vale para as operações seguintes que adicionem bytes, inclusive uma versão enviada com um nome de arquivo já existente.

## Solução de problemas

**You don't have permission: change max file size.** Peça ao proprietário que conceda a permissão específica e o acesso à página Configurações, ou peça a um administrador autorizado que salve a regra.

**max_file_size_gb must be a positive number or empty.** Remova texto e valores negativos. Use um valor inteiro em GB ou deixe o campo vazio para não salvar um máximo por arquivo específico do espaço de trabalho.

**max file size gb cannot exceed your plan's … GB storage limit. Upgrade your plan for more.** Reduza o valor ao máximo indicado para o plano. Um só arquivo não pode ultrapassar toda a capacidade efetiva de armazenamento.

**Um arquivo supostamente abaixo do limite é recusado.** Confira os bytes reais, sem confiar no tamanho arredondado do sistema operacional. Verifique os limites de credencial, plano, total do espaço de trabalho, por membro, extensão e rota de lote.

**O aviso de salvamento não aparece.** A interface informa **Não foi possível salvar** e mantém o valor anterior do servidor. Recarregue Configurações antes de confiar no número editado.

## Resultado esperado

O máximo salvo em GB inteiros permanece após recarregar a página. Um arquivo de teste abaixo ou exatamente no limite de bytes pode ser aceito por essa política. Um arquivo maior é recusado antes de virar um item concluído no espaço de trabalho. Mudar a configuração não remove arquivos existentes.

## Guias relacionados

- [Defina políticas do espaço de trabalho](/workspaces/policies)
- [Escolha funções](/workspaces/roles)
