---
{
  "articleId": "hc-share-branding",
  "locale": "pt-br",
  "revision": 1,
  "title": "Personalize a identidade visual da página de compartilhamento",
  "summary": "Adicione um nome, um logotipo, uma cor e um identificador de compartilhamento permanente. Defina quais detalhes da marca os destinatários veem nos arquivos e e-mails do espaço de trabalho.",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão dos códigos locais de interface, direitos de uso, identificador, logotipo, modelo de e-mail e testes da API: apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, apps/api/src/pages/api/workspaces/[id]/branding/logo.ts, apps/api/src/pages/api/workspaces/[id]/branding/handle.ts, apps/api/src/lib/branding/entitlement.ts, apps/api/src/lib/branding/handle.ts. O comportamento em produção não foi conferido neste procedimento de identidade visual.",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "identidade visual do compartilhamento",
    "logotipo personalizado",
    "cores da página de compartilhamento",
    "compartilhamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
A identidade visual do espaço de trabalho adiciona nome, logotipo, cor e identificador permanente aos compartilhamentos para destinatários. Senha, validade, destinatários definidos e controles de download ainda definem o acesso.

A identidade visual está disponível no Starter e nos planos pagos superiores. Você precisa de **access_settings** e **manage_branding** para editar. Uma função personalizada com apenas uma delas não permite salvar nem enviar. Só o proprietário pode reservar o identificador do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de identidade visual do espaço de trabalho: envio de logotipo, nome e cor, opções de destinatários, reserva permanente de identificador, prévia e salvar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Defina a identidade visual, escolha quais telas e e-mails dos destinatários a usam, confira a prévia e salve mudanças de texto e opções. <a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No app web, abra **Configurações do espaço → Identidade visual**. Um membro só de leitura vê os valores salvos, mas recebe **Você pode ver estas configurações, mas sua função não permite alterá-las.** Um espaço de trabalho com revogação mostra **A identidade visual está desativada neste espaço de trabalho. Suas configurações aparecem abaixo, mas não podem ser alteradas. Fale com o suporte para saber o motivo.**
2. Em **Logotipo**, escolha **Enviar**. Use PNG, JPEG ou WebP de até 2 MiB. O dosya rejeita SVG com **Logotipos SVG não são aceitos. Exporte seu logotipo como imagem PNG, JPEG ou WebP.**, formato incompatível com **Use uma imagem PNG, JPEG ou WebP.**, arquivo vazio com **That file is empty.** e imagem grande demais com **Os logotipos devem ter no máximo 2 MB.** O envio se aplica imediatamente e substitui o identificador público anterior do logotipo. Não espera o salvamento final.
3. Preencha **Nome da marca**. É obrigatório para aplicar qualquer identidade visual aos destinatários. Aceita até 48 caracteres, sem quebras de linha nem caracteres de controle. As mensagens correspondentes são **O nome da marca pode ter no máximo 48 caracteres.** e **O nome da marca não pode conter quebras de linha nem caracteres de controle.** Sem nome salvo, compartilhamentos e e-mails usam os padrões dosya mesmo com cor ou logotipo.
4. Defina **Cor da marca** como hexadecimal de seis dígitos iniciado por `#`, como `#B4472E`. O campo informa **Use uma cor hexadecimal de seis dígitos que comece com #.** A cor de destaque vale para a página. E-mails com identidade visual continuam em preto e branco.
5. Configure **Página e links de compartilhamento**. **Identidade visual na página de compartilhamento** ativa nome, logotipo, destaque e identificador reservado. **Ocultar o botão Salvar no dosya** remove aquela ação do destinatário só com a identidade visual da página ativa. Não oculta **Download** nem **Copy link**.
6. Em **E-mail**, ative **Identidade visual no e-mail** se quiser que os e-mails de entrega usem o nome e o logotipo. O nome visível muda, mas o envio continua de `noreply@dosya.dev`. O assunto vem do remetente e dos itens compartilhados, como **Firat shared a file with you: Q4-report.pdf**. A identidade visual não substitui essa fórmula.
7. Se ainda não houver identificador, digite de 3 a 30 letras ASCII minúsculas, números ou hifens simples em **Identificador de compartilhamento**. Deve começar e terminar em letra ou número, sem hifens consecutivos nem palavra reservada. A disponibilidade é conferida após 400 ms. O controle mostra **Verificando...** e depois **Esse identificador está disponível.** se ele puder ser reservado.
8. Selecione **Reservar identificador**, confira **Reservar este identificador?** e escolha **Reservar permanentemente**. Só o proprietário pode fazer isso. Não é possível mudar pela interface. Continua reservado se a identidade visual ou o espaço de trabalho for desativado e exige suporte para mudar. Recusas incluem **Only the workspace owner can claim a share handle.**, **That handle is taken. Pick another.** e **This workspace already has a share handle. Contact support to change it.**
9. Use **Prévia → Ver** para conferir o rascunho e selecione **Salvar identidade visual**. Salvar as configurações com sucesso mostra **Salvo — Sua identidade visual foi atualizada.** Se a requisição não terminar, o dosya mostra **Erro ao salvar** com o motivo da API ou **Não foi possível contatar o servidor. Tente novamente.**

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência de segurança do espaço de trabalho para confirmar que a identidade visual segue a política de acesso ativa do espaço de trabalho." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A aparência da marca não substitui permissões do espaço de trabalho nem proteções do link que regem o acesso dos destinatários. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Verifique a identidade visual salva

Abra uma URL de compartilhamento não confidencial em um navegador sem sessão iniciada. Confirme o nome e o logotipo opcional salvos, a legibilidade dos controles com a cor de destaque e a presença do `@handle` reservado na URL se a identidade visual estiver ativa. Links protegidos ainda devem exigir senha ou código de uso único.

Um plano pago vencido deixa de aplicar a identidade visual, mas mantém os valores armazenados. Voltar a um plano elegível os restaura sem outro envio. Uma revogação administrativa também oculta a identidade visual e impede mudanças.

## Remova ou restaure a identidade visual

**Remover** em Logotipo tem efeito imediato. **Restaurar padrão do dosya → Restaurar** apaga o nome, a cor e o logotipo, mas mantém as três opções de identidade visual e o identificador permanente. Não há como desfazer. Digite o nome e envie outro logotipo se restaurou por engano. A restauração completa mostra **Padrão restaurado — Seu nome, sua cor e seu logotipo foram apagados.** Se a exclusão do objeto falhar após apagar o texto, a página mostra **Restauração parcial — Seu nome e sua cor foram apagados, mas não foi possível remover o logotipo.**

## Resultado esperado

URLs de compartilhamento ativas, novas ou existentes, mostram a apresentação salva para destinatários enquanto o espaço de trabalho tiver os direitos de uso e a identidade visual estiver ativa. Isso não muda as restrições de acesso, os bytes dos arquivos nem as cópias já baixadas.

## Guias relacionados

- [Pré-visualize a identidade visual do espaço de trabalho](/sharing/preview-branding)
- [Crie um link de compartilhamento](/sharing/create-link)
- [Audite uma entrega confidencial](/sharing/audit-delivery)
