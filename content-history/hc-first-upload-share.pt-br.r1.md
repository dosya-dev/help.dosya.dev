---
{
  "articleId": "hc-first-upload-share",
  "locale": "pt-br",
  "revision": 1,
  "title": "Concluir seu primeiro envio e compartilhamento",
  "summary": "Envie um arquivo de exemplo inofensivo, confira a cópia concluída na nuvem, crie um link de compartilhamento adequado e teste o acesso como destinatário antes de enviar o link.",
  "category": "uploading",
  "articleSlug": "first-upload-and-share",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Jornada completa revisada com os fluxos atuais de envio e compartilhamento verificados localmente em 2026-10-12. As capturas de tela vêm de verificações isoladas de envio concluído e link gerado. Verificação pontual do código em 2026-10-23: apps/web/src/pages/uploads.tsx exibe upload.action.selectFiles e upload.action.selectFolder na área de soltar arquivos. Só os controles citados de seleção foram atualizados para Escolher arquivos e Escolher pasta. Nenhum envio foi feito em produção.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "primeiro envio",
    "compartilhar primeiro arquivo",
    "enviar e compartilhar",
    "testar link de compartilhamento",
    "visualização do destinatário",
    "primeiros passos"
  ],
  "sourceRevision": 2,
  "sourceHash": "79b3ae5cabce8b1c871df65217f3bb0a4f27d86f92c820fa9d78cb5d10da50e0"
}
---
Este roteiro rápido leva um arquivo de exemplo inofensivo do seu dispositivo a um link testado para o destinatário. Ele ajuda a confirmar o espaço de trabalho, a permissão para enviar e a configuração do compartilhamento antes de enviar material importante.

## Antes de começar

- Use um arquivo de exemplo pequeno, sem dados confidenciais, que você reconheça e consiga abrir.
- Selecione o espaço de trabalho desejado e confira o nome acima da barra lateral.
- Confirme que sua função permite enviar arquivos e criar links de compartilhamento.
- Decida se o destinatário deve baixar o arquivo, se o link precisa de senha e quando deve expirar.
- Teste como destinatário em uma janela privada do navegador para sua sessão conectada não ocultar problemas de acesso.

## Passos: enviar e conferir o exemplo

1. Abra **Envios**.
2. Em **Opções de envio**, confira a pasta de destino. **Raiz (nível superior)** indica o nível superior do espaço de trabalho.
3. Selecione **Escolher arquivos**, escolha o exemplo e mantenha a aba do navegador aberta.
4. Aguarde a linha de envio mostrar **Concluído**.
5. Selecione **Ver arquivo** ou **Abrir local de destino**.
6. Em **Arquivos**, confira nome, tamanho e destino. Abra o exemplo se o formato permitir uma prévia.

<figure class="help-screenshot"><a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Fila de envios da dosya com um arquivo de exemplo em Done e a ação View file para conferir a cópia concluída na nuvem." width="1160" height="460" loading="lazy" decoding="async" /></a><figcaption>Aguarde **Done** e use **View file** ou **Go to location** para conferir o resultado armazenado antes de compartilhar. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos: criar e testar o link de compartilhamento

1. No arquivo conferido, escolha **Compartilhar** e depois **Por link**.
2. Revise **Validade** e abra **Opções avançadas** se precisar de senha, acesso só para visualização ou limite de downloads.
3. Selecione **Gerar link**.
4. Copie a URL inteira exibida em **Link criado**.
5. Abra uma janela privada do navegador e cole a URL.
6. Confirme que a página do destinatário mostra o arquivo desejado e aplica a senha ou outra opção de acesso.
7. Se o teste funcionar, envie o link. Quando viável, compartilhe a senha separadamente.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Janela Share link created da dosya com a URL gerada para o destinatário, controle de cópia e botão Done após criar o link." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Copie a URL gerada inteira e teste em uma janela privada sem login. Depois de salvar o link, selecione **Done**. <a href="/screenshots/share-created-2026-10-10.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O exemplo aparece em **Arquivos** no espaço de trabalho desejado. A URL testada abre a página correta do destinatário sem depender da sua sessão conectada. A senha, a validade, a opção só para visualização ou o limite de downloads configurados são aplicados.

## Limites e verificações de segurança

- **Concluído** confirma o envio. Selecionar um arquivo ou ver progresso parcial não confirma.
- Um link público pode ser repassado. Aplique só as configurações de acesso adequadas ao arquivo.
- Seu próprio download de teste pode consumir a cota de downloads configurada.
- A senha de um link de compartilhamento protege a rota do destinatário. Não transforma o armazenamento comum em criptografia do Vault.
- A disponibilidade do link ainda depende da validade, revogação, limites de downloads, arquivo de origem e políticas do espaço de trabalho.

## Solução de problemas

**O envio nunca chega a Concluído.** Leia o erro da fila e confira conexão, armazenamento disponível, acesso ao destino e políticas do espaço de trabalho. Tente de novo só o item que falhou, quando a opção estiver disponível.

**Compartilhar não está disponível.** Confirme que o envio terminou, o arquivo está no espaço de trabalho ativo e sua função permite criar links de compartilhamento. Uma política do espaço de trabalho também pode desativar links.

**O teste na janela privada pede um acesso inesperado.** Volte às configurações do link e confira se criou um link público, uma entrega a destinatário identificado ou um link protegido por senha.

**O link abre o arquivo errado.** Revogue a URL em **Compartilhado**, volte ao arquivo desejado e gere outra. Não envie a URL errada.

**O teste funciona, mas o destinatário não abre o link.** Copie a URL de novo, confirme que não foi cortada e confira o status e a validade em **Compartilhado**. Se houver senha, confira por outro canal se o destinatário tem a senha exata.

## Guias relacionados

- [Enviar arquivos e pastas](/uploading/files-and-folders)
- [Criar um link de compartilhamento](/sharing/create-link)
- [Adicionar senha a um link de compartilhamento](/sharing/password-link)
- [Resolver problemas de um link de compartilhamento indisponível](/sharing/unavailable-link)
