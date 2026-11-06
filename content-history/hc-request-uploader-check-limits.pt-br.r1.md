---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira os limites da solicitação de arquivos antes de enviar",
  "summary": "Confira as extensões aceitas, o tamanho por arquivo e as vagas restantes antes da transferência. Reconheça recusas por cota ou por envios simultâneos de outros remetentes.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local do comportamento atual do código em 2026-10-14. A implantação em produção não foi verificada. Fontes: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Correção pontual do envio automático conferida no código em 2026-10-22 com base em src/pages/upload-request/[token].astro (addFiles, start, render, caminhos de cancelamento e comprovante de entrega), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e testes específicos de solicitações públicas. Adições aceitas começam automaticamente, linhas ativas mostram porcentagem/bytes, cancelamento remove linhas ativas e Cancel all descarta linhas em espera. Capturas históricas de preparação temporária/pronto e mapas de fluxo de trabalho foram inspecionados visualmente. Referências obsoletas foram removidas. Imagens mantidas descrevem só o estado correspondente inspecionado. A data lastReviewed do artigo integral não mudou. Nenhuma solicitação ou envio em produção foi feito.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "conferir limites da solicitação para remetentes",
    "fluxo de trabalho do remetente da solicitação de arquivos",
    "ajuda do dosya",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
A página só lista os limites definidos pelo proprietário da solicitação. Confira **Accepts**, **Per file** e **Slots** antes de escolher arquivos. Mesmo uma seleção válida pode ser recusada por falta de armazenamento no espaço de trabalho.

## Etapas

1. Abra a URL completa da solicitação. Se aparecer **This request has expired**, **This request was closed** ou **No request at this link**, peça um link atual ao remetente antes de selecionar qualquer coisa.
2. Leia o bloco de condições. **Accepts** lista as extensões permitidas, **Per file** é o máximo por arquivo e **Slots** mostra as vagas restantes em relação ao máximo da solicitação.
3. Compare as extensões sem distinguir maiúsculas e minúsculas, incluindo o ponto inicial. Arquivos sem extensão são rejeitados se houver restrição de tipo. Arquivos de zero bytes são sempre rejeitados.
4. Compare o tamanho real de cada arquivo com **Per file**. Não some arquivos menores para comparar com esse valor. Acima de 50 MiB, o envio é retomável em várias partes de 10 MiB, mas respeita o mesmo limite por arquivo.
5. Respeite as vagas restantes exibidas. Adicionar itens aceitos já os conta no limite provisório local e inicia o envio automaticamente. Outro remetente pode ocupar a última vaga no servidor antes de sua transferência reservá-la.
6. Adicione só o que pretende enviar e acompanhe cada linha do registro. Não há botão Upload separado. Linhas rejeitadas explicam por que não podem ser enviadas. A cota de armazenamento do servidor, um destino recém-bloqueado ou **This request has reached its file limit.** ainda podem barrar um arquivo válido.

## Resultado esperado

Só arquivos que cumprem as regras exibidas de extensão, tamanho e vagas entram na fila de envio. Recusas posteriores do servidor continuam visíveis nas respectivas linhas com falha.

**A página não pode expor o armazenamento restante do espaço de trabalho do proprietário. Assim, o remetente não tem um valor de cota para conferir antes.**
**A solicitação pode encerrar entre a verificação local e o recebimento da transferência no servidor. O servidor confere todos os requisitos novamente.**

## Guias relacionados

- [Envie arquivos a uma solicitação](/sharing/request-upload)
- [Resolva problemas de uma solicitação](/sharing/troubleshoot-file-request)
