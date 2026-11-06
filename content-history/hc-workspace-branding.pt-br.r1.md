---
{
  "articleId": "hc-workspace-branding",
  "locale": "pt-br",
  "revision": 1,
  "title": "Configurar a identidade visual do espaço de trabalho",
  "summary": "Configure a identidade visual do espaço de trabalho em planos pagos. Veja prévias das páginas públicas e dos e-mails, confira limites das imagens e regras do identificador permanente.",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/settings/branding.tsx, apps/api/src/pages/api/workspaces/[id]/branding.ts, branding/logo.ts, branding/handle.ts, branding/preview-email.ts, apps/api/src/lib/branding/entitlement.ts e migração 0196. Foi uma revisão local do código-fonte, sem ações em produção.",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "identidade visual do espaço de trabalho",
    "logotipo do espaço de trabalho",
    "configurações da marca",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
A identidade visual muda o que pessoas de fora do espaço de trabalho veem nas páginas públicas de compartilhamento e nos e-mails de aviso. O recurso está disponível em planos pagos. O plano Gratuito mantém a identidade visual do dosya.

As funções padrão de proprietário e administrador podem editar a identidade visual porque têm **Acessar configurações** e **Gerenciar identidade visual**. Uma função personalizada precisa das duas. Só o proprietário pode reservar o identificador permanente de compartilhamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="Etapas da identidade visual: abrir Configure, conferir a prévia da página pública de compartilhamento e salvar nome, logotipo e cor aprovados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira a prévia em tempo real do destinatário antes de salvar. O logotipo é enviado na hora. Nome, cor e opções só são aplicados com **Save branding**. <a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que cada controle muda

| Controle | Regra e efeito para o destinatário |
| --- | --- |
| **Logotipo** | Só PNG, JPEG ou WebP, até 2 MiB (2.097.152 bytes). Arquivos vazios, GIF e SVG são recusados. Um envio bem-sucedido substitui o logotipo público na hora. |
| **Nome da marca** | Obrigatório para exibir qualquer identidade visual própria. Espaços nas pontas são removidos. Máximo de 48 caracteres, sem quebras de linha nem caracteres de controle. |
| **Cor da marca** | Hexadecimal opcional de seis dígitos, como `#B4472E`. Dá cor à página de compartilhamento. O e-mail continua em preto e branco. |
| **Página e links de compartilhamento** | Mostra nome, logotipo e cor na página pública e usa o identificador reservado na URL. |
| **E-mail** | Usa o nome da marca no cabeçalho e no nome exibido do remetente. O endereço continua `noreply@dosya.dev` e o assunto ainda identifica dosya.dev. |
| **Ocultar o botão Salvar no dosya** | Remove esse botão só enquanto a identidade visual da página de compartilhamento está ativada. |

## Etapas

1. No espaço de trabalho desejado, abra **Configurações → Informações do espaço de trabalho** e encontre **Identidade visual**.
2. Selecione **Configurar**. Se a linha mostrar **A identidade visual está disponível a partir do plano Starter.**, o plano atual do proprietário não inclui o recurso. Se **Configurar** estiver desativado, confira a função. Contate o suporte se o espaço informar que a identidade visual foi desativada.
3. Envie um logotipo sem informações confidenciais. Confira na prévia se margens transparentes, recorte e contraste funcionam nos dois temas.
4. Insira **Nome da marca** e, se quiser, **Cor da marca**. O nome é obrigatório para aplicar logotipo, cor e opções dos destinatários.
5. Escolha **Página e links de compartilhamento**, **E-mail** e **Ocultar o botão Salvar no dosya** para as telas aprovadas pela organização.
6. Abra **Prévia → Ver**. A prévia do compartilhamento usa o formulário ainda não salvo. A de e-mail usa o modelo real, mas é exibida apenas no seu navegador, sem enviar mensagens.
7. Selecione **Salvar identidade visual** e abra um compartilhamento descartável em uma janela sem sessão iniciada para conferir a visão do destinatário.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referência das configurações: contexto do espaço de trabalho ativo onde se abre a linha de configuração Branding." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira o nome do espaço de trabalho ativo antes de abrir Identidade visual. Cada espaço guarda sua própria identidade exibida aos destinatários. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Reserve um identificador de compartilhamento

O proprietário pode inserir um identificador de 3–30 caracteres: letras minúsculas, números e hífens simples, começando e terminando com letra ou número. Não pode usar nomes reservados nem já em uso. Cada usuário conectado pode fazer até 30 consultas de disponibilidade por minuto.

Revise a confirmação antes de escolher **Reservar permanentemente**. O identificador reservado gera URLs como `dosya.dev/s/@yourname/…`. Não pode ser alterado na interface do espaço de trabalho, não é liberado ao revogar a identidade visual e só pode ser mudado pelo suporte.

## Recuperação e restauração

- **Use uma imagem PNG, JPEG ou WebP.** O tipo MIME declarado ou a assinatura do arquivo não passou na validação. Exporte uma nova imagem rasterizada.
- **Os logotipos devem ter no máximo 2 MB.** Comprima ou redimensione o original para menos de 2.097.152 bytes.
- **O nome da marca pode ter no máximo 48 caracteres.** Encurte o nome visível. Espaços nas pontas são removidos ao salvar.
- **Use a six-digit hex colour, for example #B4472E.** Insira os seis dígitos após `#`.
- **You do not have permission to change branding.** Peça ao proprietário as permissões **Acessar configurações** e **Gerenciar identidade visual**, ou peça que ele faça a mudança.
- **Branding is available on paid plans.** O plano efetivo do proprietário não inclui `white_label`. A identidade visual salva continua disponível para uma futura ampliação do plano.
- **Restaurar padrão do dosya** limpa nome e cor da marca e depois remove o logotipo. As três opções e o identificador permanente não mudam. Se a remoção falhar após limpar o texto, a interface mostra **Restauração parcial** para você tentar removê-lo de novo.

## Resultado esperado

A página salva mostra nome da marca aprovado, logotipo e cor opcionais. O e-mail ao destinatário mantém o endereço e as convenções de assunto do dosya.dev. Atualizar a página de identidade visual traz os valores salvos. O identificador reservado continua só para leitura.

## Guias relacionados

- [Personalize a identidade visual](/sharing/custom-branding)
- [Veja a prévia da identidade visual](/sharing/preview-branding)
