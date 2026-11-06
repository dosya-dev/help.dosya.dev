---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "tr",
  "revision": 1,
  "title": "MCP’yi kısıtlı erişim izniyle bağlayın",
  "summary": "Yapay zekâ istemcisini OAuth ile bağlayıp tek okunabilir çalışma alanına sabitleyin. İsteğe bağlı hesap verisini sınırlayıp okuma sınırını doğrulayın.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/mcp/src/tools/index.ts yerel kaynakları incelendi. “MCP’yi kısıtlı erişim izniyle bağlayın” üretimde test edilmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "MCP kısıtlı erişimle bağlantı",
    "MCP istemci işlemi ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
MCP, yapıştırılan API anahtarı yerine OAuth kullanır. İzin tek okunabilir çalışma alanına sabitlenir, dosya okuması ister; kayıtlı içeriği değiştiremez, paylaşamaz veya silemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="MCP URL’sini girme, tek okunabilir çalışma alanı seçme, isteğe bağlı hesap erişimini sınırlama ve OAuth izni veren dört panel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>MCP URL’sini girin, tek okunabilir çalışma alanını seçin. İsteğe bağlı hesap erişimini sınırlayıp OAuth iznini verin. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. MCP istemcisine `https://mcp.dosya.dev/mcp` ekleyin. Açılan tarayıcı girişini izleyin. `dos_…` API anahtarı oluşturup yapıştırmayın; API anahtarı ve mobil belirteç MCP erişim bilgisi olarak reddedilir.
2. İsteyen uygulama ve hedefini doğrulayın. Tanınanda **Doğrulandı** görünür. Yerel istemci bilgisayarınızdaki uygulamaya erişim uyarısı; diğer kendi kaydolmuş istemci **Doğrulanmadı** ve hedef sunucuyu gösterir.
3. **Okuyabileceği çalışma alanı** altında gereken tek alanı seçin. Uçtan uca şifreli alanlar dosyaları çözülemediğinden dışlanır. Bu sürümde klasör düzeyinde MCP izni yoktur.
4. Zorunlu **Dosya bulma ve okuma. Çalışma alanı: _workspace_** iznini tutun. `get_account_info` gerekmiyorsa **Planınızı ve depolama alanınızı görme** seçeneği kapalı olsun. Seçmek zorunlu `files.read` kapsamına `account.read` ekler.
5. On dakikalık işlem bitmeden **İzin ver: _app_** düğmesine basın. **Reddet** izin oluşturmadan döner; süresi biten istek `This request expired. Go back to your AI app and connect again.` gösterir.
6. Dönüp `list_workspaces` çalıştırın. Yapılandırılmış sonuç yalnız seçilen alanı tanımlasın. Başka çalışma alanı veya Vault listelenemediğini doğrular.

OAuth erişim belirteci MCP istemcisinde kalır. Onay sayfası elle saklanacak yeniden kullanılabilir gizli değer göstermez. Bilinmeyen kapsamlar verilmez; atılır.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Kısıtlı MCP bağlantısı başvurusu: Get API Key ve View SDKs bağlantılarını gösteren REST API özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“MCP’yi kısıtlı erişim izniyle bağlayın” başvurusu: Get API Key ve View SDKs bağlantılı REST API özeti. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

İstemci MCP’ye `files.read` ile bağlanır; şifrelenmemiş tek çalışma alanını görür, veri değiştiremez. `get_account_info` yalnız **Planınızı ve depolama alanınızı görme** izni verildiyse çalışır.

**Çalışma alanı yok.** Sayfa `You have no workspace this app can read. End-to-end encrypted Spaces cannot be connected.` der. İstemciden yeniden başlamadan normal bir çalışma alanı oluşturun veya mevcut bir çalışma alanına katılın.

**Geri dönüş adresi tanıdık değil.** **Reddet** düğmesine basın. Yalnız tanıdığınız istemci ve yönlendirme hedefinden yeniden başlayın.

## İlgili kılavuzlar

- [MCP istemcisi bağlayın](/developers/mcp-connect)
- [MCP sorunlarını giderin](/troubleshooting/mcp)
