---
{
  "articleId": "hc-encryption-at-rest",
  "locale": "pt-br",
  "revision": 1,
  "title": "Entender a criptografia em repouso e em trânsito",
  "summary": "Saiba como arquivos comuns do dosya usam AES-256 em repouso, como as conexões protegem dados em trânsito e quando usar a criptografia no dispositivo do Vault.",
  "category": "account",
  "articleSlug": "encryption-at-rest",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em 2026-10-15 com a Política de privacidade publicada, src/pages/help.astro, src/pages/vault.astro, o código atual da API do Vault e a documentação do protocolo. Esta é uma explicação da arquitetura. Nenhuma chave de criptografia de produção ou dado de cliente foi acessado.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-sftp-connect",
    "hc-security-notifications"
  ],
  "keywords": [
    "criptografia de armazenamento na nuvem",
    "criptografia AES-256 em repouso",
    "armazenamento de arquivos criptografados",
    "envio de arquivos por TLS",
    "segurança do dosya",
    "criptografia no dispositivo"
  ],
  "sourceRevision": 1,
  "sourceHash": "d83a296dd00ed4b7db02b5c63d8f0aa9a104003ca70cfc456c5a2f1672b2750c"
}
---
Arquivos no armazenamento comum do dosya são protegidos no serviço de armazenamento com **Criptografia AES-256 em repouso**. As conexões protegem os dados em trânsito: os serviços HTTPS exigem **TLS 1.2 ou superior**, e os clientes atuais compatíveis negociam **TLS 1.3**. Sessões SFTP usam **SSH**, em vez de TLS.

Criptografia em repouso e no dispositivo resolvem problemas diferentes. Arquivos comuns chegam ao dosya por uma conexão criptografada e são protegidos pela criptografia do armazenamento no servidor. O **Vault** acrescenta criptografia no dispositivo: o dispositivo criptografa o conteúdo antes do envio, e o serviço armazena dados criptografados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" alt="Mapa dos limites da criptografia: transporte HTTPS ou SSH, armazenamento comum criptografado e proteção do Vault no dispositivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o armazenamento conforme a proteção necessária: transporte e servidor bastam ou o arquivo precisa ser criptografado primeiro no seu dispositivo? <a class="workflow-map-full" href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-light-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/encryption-at-rest-workflow-map-2026-10-15-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos: escolher a proteção adequada

1. Classifique o arquivo de acordo com a sensibilidade, as necessidades de colaboração e recuperação e as regras que sua organização deve seguir.
2. Use o armazenamento comum quando precisar da interface normal de Arquivos, prévias, integrações, compartilhamento e recuperação da conta.
3. Confirme que os endpoints web e de API usam `https://`. No cliente SFTP, use `sftp.dosya.dev` por SSH.
4. Use o **Vault** quando o conteúdo precisar ser criptografado no dispositivo antes de chegar ao dosya e você puder gerenciar uma senha do Vault e uma chave de recuperação separadas.
5. Guarde a chave de recuperação do Vault fora do navegador conectado antes de colocar conteúdo insubstituível em um Espaço criptografado.
6. Teste a opção com um arquivo não sensível, baixe-o pelo cliente que você pretende usar e confira o arquivo resultante antes de adotar o fluxo de trabalho.

## O que cada camada protege

A **criptografia em trânsito** protege a conexão entre o cliente e o dosya. HTTPS usa TLS. SFTP usa SSH. Essa camada reduz a exposição na rede, mas termina no serviço que recebe a requisição.

A **criptografia em repouso** protege os objetos de arquivos comuns armazenados com AES-256. É uma proteção do armazenamento no servidor. Não significa que um arquivo comum seja criptografado de ponta a ponta nem impede acessos permitidos por sua conta, função no espaço de trabalho, integração, chave de API ou link de compartilhamento.

A **criptografia no dispositivo do Vault** protege o arquivo antes da transferência. A senha do Vault ou a chave de recuperação desbloqueia a identidade local de criptografia. Perder ambas pode tornar o conteúdo ilegível para sempre. O dosya não pode redefinir essa senha como redefine a senha da conta.

## Limites práticos de segurança

- Um link de compartilhamento protegido por senha controla o acesso ao arquivo comum armazenado. Não transforma esse arquivo em dados criptografados do Vault.
- Uma chave de API, conexão WebDAV, gateway S3 ou sessão SFTP só acessa conteúdo comum permitido pelas restrições da conta, função, espaço de trabalho e chave. Arquivos do Vault ficam fora desses meios de conexão.
- A criptografia não protege uma sessão desbloqueada de quem controla o dispositivo. Bloqueie o Vault, saia em aparelhos compartilhados, ative a verificação em duas etapas e revogue sessões desconhecidas.
- Baixar um arquivo do Vault cria uma cópia local descriptografada no destino escolhido. Proteja ou exclua essa cópia em texto em claro conforme a política do seu dispositivo.

## Resultado esperado

Você identifica a proteção de cada etapa, explica quem pode desbloquear o armazenamento escolhido e seleciona armazenamento comum ou Vault sem confundir criptografia no servidor com criptografia no dispositivo.

## Perguntas frequentes

### Todos os arquivos enviados são criptografados?

Arquivos comuns são criptografados em trânsito e em repouso. Arquivos do Vault têm também criptografia no dispositivo antes do envio.

### AES-256 em repouso equivale à criptografia de ponta a ponta?

Não. AES-256 é a cifra usada em repouso nos arquivos comuns armazenados. A proteção de ponta a ponta depende de onde ocorre a criptografia e de quem tem as chaves. O Vault é o fluxo de trabalho do dosya feito para oferecer essa proteção mais forte.

### Qual protocolo protege o tráfego SFTP?

SFTP funciona sobre SSH. Não usa HTTPS nem TLS nessa sessão.

## Guias relacionados

- [Entender o Vault do dosya](/files/vault-overview)
- [Criar e desbloquear sua identidade do Vault](/files/vault-setup)
- [Conectar um cliente SFTP](/integrations/sftp-connect)
- [Revisar notificações de segurança](/account/security-notifications)

