---
{
  "articleId": "hc-version-history",
  "locale": "pt-br",
  "revision": 1,
  "title": "Usar o histórico de versões e restaurar uma versão anterior",
  "summary": "Encontre versões salvas no visualizador de arquivos, veja uma prévia de uma versão antiga e torne-a atual sem descartar a versão que era a mais recente.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Controles de versão e metadados da restauração verificados no app web real com API local isolada em 2026-10-10: restaurar v1 quando v2 era a atual criou v3. As versões de exemplo tinham dados de arquivo idênticos, sem teste de recuperação de conteúdo distinto. Capturas mostram os controles Versions e o histórico resultante. Semântica da restauração, retenção e permissões conferidas no código-fonte atual. Fluxo de trabalho em produção não testado.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "versões",
    "histórico de versões",
    "restaurar",
    "reverter versão",
    "versão anterior",
    "enviar nova versão"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
Em **Arquivos**, clique no arquivo com o botão direito e escolha **Histórico de versões**. No visualizador, abra os detalhes se necessário, selecione **Versões** e escolha **Restaurar** ao lado da versão anterior que deseja tornar atual.

## Antes de começar

- Entre no [app do dosya](https://app.dosya.dev) e selecione o espaço de trabalho do arquivo.
- O arquivo precisa estar disponível em Arquivos. Se foi excluído, [restaure o arquivo ou sua pasta superior](/files/restore-deleted) primeiro.
- Ver o histórico depende do seu acesso ao arquivo. Restaurar uma versão anterior também exige permissão para enviar ou modificar arquivos.
- Não é possível restaurar versões de um arquivo bloqueado. Pergunte ao proprietário do espaço de trabalho sobre o bloqueio e seu acesso antes de alterá-lo.
- Só as versões mantidas estão disponíveis. Confira os detalhes de retenção abaixo se a cópia necessária não aparecer.

## Passos: abrir o histórico de versões e restaurar

1. Abra **Arquivos** e encontre o arquivo do qual quer recuperar uma cópia anterior.
2. Clique no arquivo com o botão direito e selecione **Histórico de versões**. Isso abre o visualizador completo.
3. Localize o painel de detalhes ao lado da prévia. Se estiver fechado, use **Detalhes (i)** na barra de ferramentas, cujo rótulo acessível é **Mostrar ou ocultar detalhes**. Em telas menores, os detalhes abrem em um painel sobreposto.
4. Selecione **Versões** ao lado de **Detalhes**. A aba mostra a contagem de versões disponíveis.
5. Compare os números das versões, datas, horas e tamanhos. A versão atual tem o rótulo **Atual**. O nome de quem enviou também aparece quando disponível.
6. Selecione a linha de uma versão antiga para ver sua prévia, se o tipo de arquivo permitir. Selecionar uma linha muda a prévia, sem tornar essa versão a atual.
7. Quando estiver pronto, escolha **Restaurar** na linha da versão antiga. O botão restaura diretamente, sem outro diálogo de confirmação neste fluxo de trabalho.
8. Aguarde **Restaurado** e confira a lista atualizada. O conteúdo restaurado aparece como nova versão **Atual**, com novo número.
9. Feche e reabra o arquivo ou baixe sua cópia atual para confirmar que a versão restaurada é a que deseja usar.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Visualizador de arquivo com v3 Latest acima de v2 e v1. A indicação 1 identifica a aba Versions e a 2 identifica Restore em v1." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Selecione Versions nos detalhes. <strong>2.</strong> Escolha Restore ao lado da versão anterior. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Adicionar uma nova versão de propósito

Para atualizar um arquivo existente e manter o histórico disponível, clique nele com o botão direito em Arquivos e escolha **Enviar nova versão**. Selecione o arquivo substituto no seletor do dispositivo e acompanhe o progresso no painel de envios. Aguarde a conclusão antes de reabrir o histórico de versões.

Esta ação tem como alvo o arquivo existente. Use-a para atualizar esse arquivo e confira seu nome antes de escolher a substituição. Veja [enviar arquivos e pastas](/uploading/files-and-folders) para escolher o destino e resolver problemas de envio.

## Resultado esperado

Restaurar cria uma nova versão atual com os dados salvos da versão antiga escolhida. No exemplo abaixo, restaurar v1 quando v2 era a atual criou uma entrada no histórico, v3. As versões existentes, inclusive v2, continuam no histórico enquanto a retenção e a configuração de quantidade de versões permitirem.

O arquivo mantém seu lugar no espaço de trabalho. Restaurar uma versão não cria um arquivo com outro nome em outra pasta.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="Histórico após restaurar v1, com v3 Latest acima das linhas mantidas de v2 e v1. A indicação 1 destaca a nova versão mais recente." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Restaurar v1 cria uma nova versão mais recente, v3. As linhas anteriores continuam no histórico. <a href="/screenshots/version-restored-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption>
</figure>

## Limitações

- No plano Free, as versões antigas têm retenção de 7 dias. Nos planos pagos, não há limite de idade. Ambos também seguem o limite de quantidade de versões do espaço de trabalho: por padrão, as 10 mais recentes. Um administrador do espaço de trabalho pode alterá-lo. A versão mais recente é mantida. Veja a [política de uso justo e retenção](https://dosya.dev/fair-use/).
- As versões armazenadas contam na sua cota de armazenamento. O envio de uma substituição pode não ser concluído se faltar espaço no espaço de trabalho ou se as regras de envio impedirem a operação.
- A prévia depende do tipo de arquivo. Ter histórico de versões não garante uma prévia de todo arquivo antigo no navegador.
- Restaurar não recupera uma versão cujos dados salvos não estão mais disponíveis.

## Solução de problemas

**Só vejo Detalhes.** Abra o painel de detalhes e selecione a aba **Versões**. Escolher **Histórico de versões** no menu de contexto abre o visualizador, sem selecionar automaticamente a aba Versões.

**Só há uma versão ou falta uma versão antiga.** Confirme que abriu o arquivo certo e confira se o envio da substituição terminou. Um arquivo enviado separadamente não faz necessariamente parte deste histórico. A retenção ou o limite de quantidade de versões do espaço de trabalho também podem ter removido versões antigas.

**Não foi possível restaurar.** Confira se o arquivo continua disponível, se sua função permite modificá-lo e se não está bloqueado. Recarregue o visualizador antes de tentar de novo. Se a restauração de uma versão listada falhar repetidamente, use o [suporte privado](https://app.dosya.dev/support) e informe o número da versão, o horário aproximado e a mensagem de erro. Não publique arquivos privados.

## Perguntas frequentes

### Selecionar uma versão antiga muda o arquivo para todos?

Selecionar a linha muda sua prévia. **Restaurar** altera o arquivo atual do espaço de trabalho ao criar uma nova versão mais recente.

### Posso voltar à versão que era a atual antes da restauração?

Sim, enquanto ela continuar no histórico. Encontre sua linha e escolha **Restaurar** de novo. Cada restauração cria outra versão. A retenção e o limite do espaço de trabalho continuam valendo.

### E se eu quiser restaurar um arquivo excluído?

Use [Excluídos](/files/restore-deleted) para restaurar o item primeiro. O histórico de versões restaura uma versão anterior salva de um arquivo disponível.

## Guias relacionados

- [Restaurar arquivos e pastas excluídos](/files/restore-deleted)
- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Assistir ao tutorial existente sobre histórico de versões](https://dosya.dev/tutorials/use-version-history/)
