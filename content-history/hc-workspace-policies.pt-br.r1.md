---
{
  "articleId": "hc-workspace-policies",
  "locale": "pt-br",
  "revision": 1,
  "title": "Definir limites e políticas de compartilhamento do espaço de trabalho",
  "summary": "Configure regras de envio, armazenamento, compartilhamento e acesso do espaço de trabalho e entenda como elas se combinam com os limites de planos e funções.",
  "category": "workspaces",
  "articleSlug": "policies",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Configurações atuais de Limites máximos e Segurança revisadas no app web e na API locais em 2026-10-12. As capturas usam configurações representativas isoladas. A aplicação nos diferentes clientes foi conferida nas verificações e nos testes atuais do servidor.",
  "related": [
    "hc-workspace-roles",
    "hc-storage-usage",
    "hc-password-link"
  ],
  "keywords": [
    "políticas do espaço de trabalho",
    "limite de envio",
    "limite de armazenamento",
    "política de compartilhamento",
    "exigir senha",
    "desativar links de compartilhamento",
    "domínio permitido"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e3cbdffe1f4d20212e1230921ec1c206ef5710d8c681067f746f78c97d9fc01"
}
---
Políticas do espaço de trabalho permitem que um administrador autorizado imponha limites mais restritos que os do plano da conta. Use **Limites máximos** para tamanho de arquivos, armazenamento e envios, e **Segurança** para compartilhamento, sessões e listas de acesso.

## Antes de começar

- Selecione o espaço de trabalho desejado e abra **Configurações**.
- Tenha a permissão indicada pela configuração. A maioria dos controles de segurança exige **Gerenciar configurações**. Os limites máximos têm permissões específicas.
- Anote os valores atuais antes de alterá-los.
- Teste mudanças restritivas com um arquivo inofensivo e outro membro de teste antes de usá-las com a equipe.
- Uma política do espaço de trabalho pode reduzir uma cota. Não cria armazenamento nem recursos além dos previstos no plano da conta.

## Etapas: configure limites máximos

1. Abra **Configurações → Limites máximos**.
2. Defina **Tamanho máximo de arquivo enviado** para o maior arquivo que o espaço de trabalho deve aceitar.
3. Defina **Armazenamento por membro** se um membro não deve consumir toda a alocação do espaço. Deixe o campo vazio se não precisar de um máximo por membro.
4. Defina **Limite total de armazenamento do espaço de trabalho** igual ou inferior à alocação disponível para o espaço de trabalho.
5. Defina **Máximo de envios simultâneos** para controlar os envios simultâneos por membro.
6. Use **Tipos de arquivo permitidos** como lista de extensões permitidas separadas por vírgulas ou **Tipos de arquivo bloqueados** para recusar extensões escolhidas. Evite listas contraditórias.
7. Salve cada linha alterada e aguarde a confirmação.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp"><img src="/screenshots/workspace-policy-hard-limits-2026-10-12.webp" alt="Configurações do espaço de trabalho da dosya com tamanho máximo por arquivo, armazenamento por membro, total, envios simultâneos e tipos de arquivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A seção Limites máximos aplica os máximos de envio e armazenamento específicos do espaço de trabalho. Confira as unidades e salve cada linha. <a href="/screenshots/workspace-policy-hard-limits-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: configure regras de compartilhamento e acesso

1. Abra **Configurações → Segurança**.
2. Ative **Desativar links públicos de compartilhamento** para impedir a criação de links de compartilhamento no espaço de trabalho.
3. Ative **Exigir senha nos links** para exigir senha em todo link novo.
4. Escolha **Validade máxima de links de compartilhamento** para limitar a validade. **Validade padrão de links de compartilhamento** só preenche o valor inicial, que pode ser alterado por quem compartilha, dentro do máximo.
5. Defina **Tempo limite da sessão** e **Limite de velocidade de download** quando necessário.
6. Gerencie com cuidado as listas de IPs, países e domínios de e-mail permitidos. Uma lista incorreta pode bloquear membros legítimos.
7. Salve e faça um teste permitido e outro de recusa deliberada com um membro de teste que não seja o proprietário.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Configurações de segurança do espaço de trabalho da dosya com controles para desativar links públicos, exigir senhas e registrar a origem dos envios." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Políticas de segurança regem a criação de links e outros comportamentos de acesso. A validade máxima é um limite. A validade padrão é só a opção inicial. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Os valores salvos continuam visíveis após recarregar a página. Novas ações que ultrapassem um máximo ou violem uma regra são recusadas com uma explicação. Membros existentes só mantêm o acesso permitido pela combinação de função, pastas permitidas, políticas do espaço de trabalho e plano da conta.

## Limites e interações

- O limite efetivo de envio é o menor limite aplicável entre plano, espaço de trabalho, função, credencial e solicitação.
- Desativar links de compartilhamento impede a criação. Gerencie os links existentes separadamente.
- Exigir senhas vale para a criação de links e não transforma armazenamento comum em criptografia do Vault.
- Domínios de e-mail permitidos afetam a entrada. Não reescrevem os endereços dos membros existentes.
- VPNs, proxies e gateways corporativos podem afetar as regras de IP e país.
- Não presuma que configurações mostradas pela API, mas ausentes da interface atual, sejam aplicadas.

## Solução de problemas

**Um membro vê um limite menor que o anunciado pelo plano.** Compare a cota do plano com os limites máximos do espaço de trabalho, as condições da função e o limite específico de envio ou solicitação de arquivos. Vale o menor limite.

**Não é possível criar um compartilhamento.** Confira **Desativar links públicos de compartilhamento**, a função e as pastas permitidas.

**Um link não aceita a validade solicitada.** A validade máxima do espaço de trabalho reduz prazos maiores. Escolha uma duração menor ou peça a um administrador autorizado que revise o máximo.

**Uma pessoa legítima não consegue entrar.** Confira os domínios de e-mail permitidos e o limite de membros. Não enfraqueça permissões de função sem relação com o problema para contorná-lo.

**Uma política bloqueou o acesso de um usuário de teste.** Reverta a política na sessão do proprietário ou de um administrador autorizado. Guarde o erro exato e o nome da configuração para o suporte privado.

## Guias relacionados

- [Escolha funções padrão e personalizadas do espaço de trabalho](/workspaces/roles)
- [Entenda o uso do armazenamento e as recusas por cota](/uploading/storage-usage)
- [Proteja um link de compartilhamento com senha](/sharing/password-link)
