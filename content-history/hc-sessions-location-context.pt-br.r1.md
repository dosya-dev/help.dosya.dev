---
{
  "articleId": "hc-sessions-location-context",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar a localização e o IP das sessões",
  "summary": "Interprete a localização e o IP das sessões do dosya considerando VPN, operadora e limites da geolocalização antes de concluir que um login é desconhecido e agir.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente no código de apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts e apps/api/src/lib/notifications/request-context.ts. O comportamento das sessões em produção não foi testado.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "contexto da localização das sessões",
    "revisão de sessões e segurança da conta",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
As linhas de sessão no navegador podem incluir localização e endereço IP armazenados no login. As linhas do app para celular na lista atual não exibem esses campos. A localização é um indício obtido do IP, não do GPS do dispositivo.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Mapa de revisão de sessão: localização no navegador, IP, dispositivo, tempo e possíveis explicações de VPN e operadora." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A análise da localização combina os metadados salvos do navegador e o horário da notificação antes de decidir se é preciso mudar a senha e revogar sessões. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Perfil → Sessões** e identifique a linha **Atual**.
2. Nas linhas de navegador, leia os metadados após o nome do navegador. O dosya reúne os valores disponíveis nesta ordem: localização armazenada, endereço IP e tempo da sessão.
3. Localização ou IP ausentes são omitidos. Uma linha mais curta não comprova que a sessão é segura.
4. Compare o endereço IP com o usado na sua casa, no escritório, na saída da VPN, no gateway da operadora móvel ou no proxy corporativo. Redes compartilhadas podem fazer dispositivos diferentes usarem o mesmo IP público.
5. Compare a localização com o nome do dispositivo e o horário. Só a cidade correta não autentica uma sessão. Uma cidade distante pode ser um erro da base de dados.
6. Se não reconhecer o conjunto de indícios, mude a senha e selecione **Encerrar todas as outras sessões**. Guarde a data e hora absolutas, o navegador, o sistema operacional e o IP da notificação de segurança para o suporte.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Duas linhas Unknown device com Firefox, Brisbane, um endereço IP e active now. A linha inferior tem o selo Current." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>As linhas de navegador capturadas mostram a cidade e o IP entre Firefox e o texto de horário active now. <a href="/screenshots/sessions-review-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A lista pode mostrar um IP sem formatação ao lado de uma localização pouco específica. Nenhum dos valores revela a posição física exata do dispositivo. A linha do navegador não acompanha deslocamentos após o login.

## Resultado esperado

Você classifica a localização de cada navegador como compatível, explicável ou suspeita com base em vários campos. Avalia as linhas de celular pelo rótulo do app e pelo tempo. Remove credenciais suspeitas sem se apoiar só na geografia.

## Guias relacionados

- [Revisar sessões ativas](/account/sessions)
- [Relatar atividade suspeita](/account/suspicious-activity)
