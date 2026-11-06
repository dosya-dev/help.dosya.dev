---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomear um arquivo no celular",
  "summary": "Renomeie um arquivo na nuvem seguindo as regras de nomes no celular, entenda recusas por função ou bloqueio e confira que o mesmo arquivo mantém o conteúdo e a pasta.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts e apps/api/src/pages/api/files/[id]/rename.ts, além de testes da rota. A revisão 6 não foi publicada em produção.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "renomear arquivo no celular",
    "ações de arquivo no celular",
    "renomear arquivo na nuvem",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
Renomear altera o nome armazenado do arquivo na nuvem, na pasta atual. Mantém a identidade e o conteúdo do arquivo e não renomeia um original separado na biblioteca de fotos do celular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Renomear no celular: ações do arquivo, validação do nome, conferência de permissões no servidor e confirmação após atualizar a pasta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra o menu de ações do objeto na nuvem, envie um nome válido e único e confira o mesmo objeto após atualizar. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Em **Arquivos**, escolha o espaço de trabalho e abra a pasta do arquivo. Membros restritos a uma pasta só podem agir na subárvore atribuída.
2. Abra o menu de ações do arquivo e escolha **Renomear**. A lista oculta essa ação quando a função carregada não tem `rename_files`. Se os dados de permissão estiverem ausentes ou desatualizados, a decisão final continua sendo do servidor.
3. Em **Renomear**, substitua o nome preenchido e toque em **Renomear**. Mantenha a extensão se o arquivo deve continuar reconhecido no mesmo formato.
4. Use de 1 a 255 caracteres após remover espaços no início e no fim. `/`, `\`, caracteres de controle, apenas `.` e apenas `..` são recusados. Aspas, apóstrofos, sinais de menor e maior e espaços são permitidos.
5. Aguarde o aviso **Renomeado**. Atualize a pasta ou busque o novo nome e abra o resultado para conferir o conteúdo.

A validação no app usa estas mensagens exatas:

- **O nome é obrigatório.** para um valor vazio ou só com espaços.
- **Nome longo demais (máx. 255).** se ultrapassar o limite do nome de arquivo.
- **O nome contém caracteres inválidos.** para um separador de caminho, caractere de controle, `.` ou `..`.

A API pode recusar a alteração com **You don't have permission to rename files**, **This file is locked and cannot be renamed** ou **A file with this name already exists in this folder**. Um objeto oculto ou indisponível retorna **File not found**. Se um membro restrito a uma pasta tentar agir fora da pasta de acesso restrito, retorna **This file is outside the folder you're confined to**. Um arquivo em um backup do WordPress bloqueado por retenção retorna a mensagem de bloqueio do backup com o horário de liberação.

O app mostra erros da requisição em um aviso e mantém o nome anterior. As permissões ficam em cache por 60 segundos na interface. Uma mudança recente de função pode fazer a ação aparecer ou sumir incorretamente por um breve período. A API não depende desse cache.

Se a renomeação for concluída, ela atualiza os metadados e o estado de modificação da pasta, invalida caches de caminhos e listas e registra a atividade `file_renamed` com os nomes anterior e novo. Não cria um segundo arquivo nem envia uma nova versão. Como altera metadados compartilhados na nuvem, outros apps veem o novo nome após atualizar suas listas.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de instalação do dosya no celular para acessar o menu Files e renomear objetos na nuvem." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>A caixa de diálogo para renomear faz parte da área de arquivos do app nativo nas versões compatíveis para iPhone e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Após atualizar a pasta, o arquivo aparece com o nome enviado no mesmo diretório e com os dados anteriores ainda legíveis. O nome anterior não leva mais ao arquivo nessa pasta.

Se houver um nome repetido, escolha outro ou renomeie primeiro o arquivo que já tem esse nome na pasta. Se a recusa vier de regras de função, restrição à pasta, ocultação ou bloqueio, um administrador autorizado do espaço de trabalho deve mudar essa condição. Repetir a mesma requisição não contorna a restrição.

## Guias relacionados

- [Encontrar o objeto na nuvem pelo celular](/files/mobile-browse-files)
- [Revisar permissões do app e das funções](/account/mobile-permissions)
