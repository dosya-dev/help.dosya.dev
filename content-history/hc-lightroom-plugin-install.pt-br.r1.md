---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "pt-br",
  "revision": 1,
  "title": "Instale a extensão do dosya para Lightroom Classic",
  "summary": "Instale a extensão do dosya no Lightroom Classic pelo Adobe Exchange ou pelo ZIP, aprove a conexão no navegador e confira seu espaço de trabalho. Inclui requisitos, atualizações e recuperação da conexão.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Anúncio no Adobe Exchange (https://exchange.adobe.com/apps/cc/206096) adicionado em 2026-10-22 após aprovação da Adobe. Revisado no código-fonte em 2026-10-14, sem uso de conta de produção nem instalação no cliente nativo. Afirmações sobre o produto conferidas em src/lib/lightroom-integration.ts, src/pages/integration/lightroom.astro, apps/lightroom/scripts/build.sh, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua, apps/lightroom/tests/account_test.lua, apps/lightroom/tests/errors_test.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/repo.ts, apps/api/src/lib/share/create.ts, apps/lightroom/tests/static_test.lua, apps/lightroom/tests/final_fix_test.lua, apps/api/src/pages/api/lightroom/connect/start.ts e apps/api/src/pages/api/lightroom/connection.ts. Procedimento no cliente externo conferido em https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html. Os diagramas nos temas claro e escuro mostram controles e resultados documentados, não capturas da interface.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "instalar extensão no Lightroom Classic",
    "extensão dosya.lrplugin",
    "abrir Plug-in Manager",
    "conexão do Lightroom expirada",
    "Lightroom Classic versão 10",
    "extensão no Adobe Exchange"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Instale a extensão gratuita **dosya.dev** no **Lightroom Classic 10 ou mais recente**, no macOS ou Windows. Ela está no Adobe Exchange e também é oferecida em ZIP. Instale por uma dessas opções e autorize a conexão no navegador. O Lightroom (aplicativo na nuvem) não é compatível.

## Instale pelo Adobe Exchange

Abra o [anúncio oficial do dosya para Lightroom Classic no Adobe Exchange](https://exchange.adobe.com/apps/cc/206096) e instale a extensão gratuita. O app para computador Creative Cloud instala a extensão no Lightroom Classic, sem precisar descompactar ou adicionar pastas manualmente. Se o Lightroom Classic estava aberto, reinicie-o e siga para o passo 2 abaixo.

## Ou instale pelo ZIP

Baixe [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) no dosya. A versão do pacote é **0.1.0**. Descompacte e mova `dosya.lrplugin` para um diretório local permanente e legível, como uma pasta de extensões do Lightroom no seu diretório de usuário. O Lightroom executa a extensão desse local. Movê-la ou excluí-la depois invalida a entrada instalada. Selecione a pasta extraída, não o ZIP nem um arquivo Lua. A pasta de desenvolvimento no repositório se chama `.lrdevplugin`, e o instalador da versão usa `.lrplugin`.

Você precisa de uma conta do dosya e de um espaço de trabalho onde tenha permissão para **Enviar arquivos**, **Criar pastas** e **Criar links de compartilhamento**. Um membro com acesso restrito a uma pasta não pode autorizar esta conexão com todo o espaço de trabalho. A extensão usa seu plano de armazenamento atual, sem adicionar armazenamento da Adobe. No Free, o limite é de **5 links de compartilhamento ativos**, e um link de galeria dura no máximo **7 dias**. Planos pagos removem esses limites dos links. As políticas de armazenamento e envio do espaço de trabalho continuam valendo para fotos e originais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Instalação no Lightroom: extraia dosya.lrplugin, adicione no Plug-in Manager, aprove o código no navegador e confira o espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adicione a pasta da versão antes de usar Connect... Depois, Check connection confirma a conta e o espaço de trabalho de destino. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos: adicione a extensão e conecte

1. Se instalou pelo ZIP, no Lightroom Classic escolha **File → Plug-in Manager**, clique em **Add**, localize `dosya.lrplugin` e selecione essa pasta. Se instalou pelo Adobe Exchange, abra **File → Plug-in Manager**.
2. Selecione **dosya.dev** na lista de extensões instaladas. Confira a área Status e ative a extensão se o Lightroom a desativou. O painel do dosya deve mostrar **dosya account**, inicialmente **Not connected**, com **Connect...**, **Check connection** e **Disconnect**.
3. Clique em **Connect...**. O Lightroom mostra **Connect to dosya** e **Waiting for approval in your browser, code …**. O navegador abre a aprovação do dosya. Entre na conta nessa página, confira se é a requisição que acabou de iniciar, compare o código e escolha o espaço de trabalho das galerias. Aprove só essa requisição. Digite sua senha do dosya no navegador, nunca na extensão.
4. Deixe o Lightroom aberto enquanto aguarda. A requisição expira após **10 minutos**, com consulta periódica normal a cada **3 segundos**. Cancelar ou negar encerra essa tentativa. Em caso de sucesso, aparece **Connected to dosya**, com **Connected as …, workspace …**.
5. Clique em **Check connection**. O sucesso mostra **dosya connection works** e atualiza a conta, o espaço de trabalho e o uso de armazenamento exibidos. Corrija um espaço de trabalho errado antes de publicar.

A aprovação cria uma chave dedicada, fixada no espaço de trabalho aprovado, com Acesso total e API habilitada. Ela conta no limite de chaves de API da conta e não tem prazo de validade configurado. O Lightroom guarda o segredo no serviço de senhas, e os dados não secretos da conexão ficam nas preferências da extensão. A chave não amplia as permissões da sua função. Não cole outra chave de API manualmente nesse processo de conexão.

## Confira o resultado

Feche e reabra o Plug-in Manager, selecione **dosya.dev** e execute **Check connection** de novo. A conta e o espaço de trabalho devem continuar corretos. A instalação e a autorização, por si só, não criam uma galeria de fotos.

Para conferir a publicação separadamente, configure um serviço **dosya.dev** em **Publish Services**, crie uma coleção publicada de teste, adicione uma foto não confidencial e clique em **Publish**. Confirme o arquivo e a galeria nesse espaço de trabalho. O segundo serviço, **dosya Archive (originals)**, arquiva originais e arquivos auxiliares XMP, mas não faz backup do catálogo nem do histórico de edição do Lightroom. Mantenha seu backup habitual do catálogo.

## Corrija falhas na instalação ou conexão

| O que aparece | O que fazer |
| --- | --- |
| dosya não aparece no Plug-in Manager | Confirme que usa o Classic. Pelo Adobe Exchange, confira se o app para computador Creative Cloud terminou a instalação e reinicie o Classic. Pelo ZIP, descompacte e adicione o diretório `dosya.lrplugin`. Se ele mudou de lugar, adicione o novo local permanente. |
| **The connection request expired. Start again.** | Clique em Connect... para gerar um código e aprove em até dez minutos. Não reutilize a aba expirada. |
| **The connection was declined in the browser.** | Recomece só se pretendia autorizar a conexão com esse espaço de trabalho. |
| **This connection request was already used. Start again.** | Volte ao Lightroom e inicie outra requisição. A autorização só pode ser usada uma vez. |
| Recusa por limite de chaves de API | Revogue uma chave sem uso em **Perfil → Chaves de API** ou confira o limite do plano e tente conectar de novo. O navegador e a extensão informam o motivo do limite. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Reconecte após conferir se a revogação foi intencional. Uma verificação autenticada que falha limpa o segredo local obsoleto. |
| **Could not reach dosya securely (…)** | Confira o relógio do sistema, a confiança nos certificados, os filtros de URL e rede e a conexão HTTPS. Não ignore as verificações de certificado. |
| **Network problem talking to dosya (…)** | Restabeleça a conexão e tente de novo. Erros temporários nas consultas geram novas tentativas até a requisição expirar. Falhas de certificado precisam ser corrigidas. |

Em **dosya troubleshooting**, **Write a debug log (keys and passwords are never written)** ativa o registro de diagnóstico. Ao relatar uma falha, inclua a mensagem exata e as versões da extensão e do Classic. Não compartilhe o segredo de uma chave de API.

## Atualize, desative ou remova

A extensão não tem atualizador interno. Se instalou pelo Adobe Exchange, atualize ou remova pelo app para computador Creative Cloud. Pelo ZIP, baixe um novo ZIP oficial, termine qualquer publicação ou arquivamento em andamento, saia do Classic e substitua a pasta instalada, no mesmo local, pelo novo pacote extraído. Reabra o Lightroom, confira a versão listada e execute Check connection. O identificador da extensão permanece igual, então reinstalar o código não solicita a revogação da conexão nem remove arquivos online. Guarde uma cópia do pacote anterior até a nova versão funcionar.

Desativar ou remover a entrada impede que o Lightroom execute a extensão, mas não revoga a chave no servidor. Para desconectar por completo, clique primeiro em **Disconnect**. A confirmação diz **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** Sem conexão, a extensão esquece a chave local mesmo se a exclusão no servidor falhar. Revogue a chave dedicada no dosya quando a conexão voltar. Se quiser tirar galerias e links existentes do ar, gerencie-os separadamente. Remover a pasta local da extensão não exclui esses arquivos.

## Resultado esperado

O Classic carrega a extensão da versão distribuída, e Check connection identifica o espaço de trabalho pretendido no dosya. A publicação e o arquivamento de originais continuam sendo ações separadas, iniciadas após esta verificação da instalação.

## Guias relacionados

- [Configure um serviço de publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Escolha um aplicativo do dosya](/account/choose-app)
