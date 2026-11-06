---
{
  "articleId": "hc-mcp-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev MCP bağlantı sorunlarını giderin",
  "summary": "MCP taşıma, OAuth, izin kapsamı, çalışma alanı görünürlüğü, istek sıklığı sınırı ve dosya dönüşüm hatalarını ayırın. Salt okunur araç çağrısıyla doğrulayın.",
  "category": "troubleshooting",
  "articleSlug": "mcp",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/list-folder.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx kaynakları incelendi. Dış MCP istemcisi bağlanmadı. Yalnız yerel kaynak kodu kanıtı; üretime istek yapılmadı.",
  "related": [
    "hc-mcp-connect",
    "hc-ai-app-disconnect",
    "hc-contact-support"
  ],
  "keywords": [
    "dosya.dev MCP hatası",
    "MCP OAuth yetkilendirme hatası",
    "MCP araçları eksik",
    "MCP dosya görünmüyor"
  ],
  "sourceRevision": 6,
  "sourceHash": "2f97b34c68469e20eb4172c5b31f7cbe2725319af10c5776a542566d17749fba"
}
---
Tam hata ve ilk sorunlu sınırla başlayın. Sunucuyu keşfedemeyen istemcide taşıma; araç listeleyip çağıramayanda yetkilendirme, izin kapsamı, çalışma alanı, görünürlük, kullanım veya dönüşüm sorunu vardır. Her hatada yeniden bağlanmak yararlı durumu kaybettirir, geçici hizmet hatasını düzeltmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-workflow-map-2026-10-14.webp" alt="Uzak sunucu keşfi, OAuth, araç listesi, çalışma alanı görünürlüğü ve tek list_workspaces doğrulamasından geçen MCP tanılama yolu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İçerik okumadan önce zararsız list_workspaces çağrısıyla çalışan izin ve dosyaya özel reddi ayırın. <a class="workflow-map-full" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

`https://mcp.dosya.dev/mcp` sunucusu uzak HTTPS **Streamable HTTP** ve tarayıcı OAuth’u kullanır. `/sse`, yerel stdio komutu, `dos_…` API anahtarı, mobil belirteç veya hesap parolası ayarlamayın.

OAuth keşfi, PKCE yetkilendirme kodu, dinamik istemci kaydı ve uzak taşıma gerekir. Yalnız yerel komut/sabit taşıyıcı başlık kabul eden mod onayı tamamlayamaz. Planın veya kurum yöneticisinin uzak bağlayıcıya izin verdiğini doğrulayın.

Onayda hesap, geri dönüş ve **Okuyabileceği çalışma alanı** seçimini kontrol edin. **Dosya ve klasörleri okuma** (`files.read`) zorunlu; **Planınızı ve depolama alanınızı görme** (`account.read`) yalnız `get_account_info` için gereken ek izindir. İşlem 10 dakika sonra biter; tarayıcı sayfası daha uzun açıksa istemciden yeniden başlatın.

## Yanıtla çözümü seçin

| İleti/belirti | Anlamı ve adım |
| --- | --- |
| Tarayıcı onay sayfası açılmıyor | Tam URL, uzak HTTP/OAuth ve `mcp.dosya.dev`/`api.dosya.dev` ağ erişimini kontrol edin. API anahtarı alternatif taşıma değildir. |
| **Bu uygulamanın okuyabileceği çalışma alanı yok. Uçtan uca şifrelenmiş alanlar bağlanamaz.** | Normal okunabilir çalışma alanına katılın/seçin. Vault ve şifreli alanlar bu bağlayıcıya kapalıdır. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Belirteç/izin geçersiz, süresi dolmuş veya iptaldir. Yeni onay başlatın. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | İzni koruyup hizmet düzelince deneyin. Tekrar onay altyapı hatasını gidermez. |
| Araçlar var, `get_account_info` reddediliyor | Yalnız plan/depolama gerekiyorsa `account.read` ile onayı yenileyin. Dosya araçları `files.read` kullanır. |
| **Not visible to this connection.** | Seçili çalışma alanını, güncel üyeliği, klasör sınırını, rolü, gizli/kilitli durumunu ve güncel dosya kimliğini kontrol edin. Araç argümanındaki başka çalışma alanı kimliği izni genişletmez. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Paralelliği durdurup belirtilen süre boyunca, en az bir dakika bekleyin. Yeniden bağlanmak ek kota sağlamaz. |
| Günlük dosya okuma/görsel dönüşümü kotası bitti | Ücretsiz bağlantı UTC gününde 100 dosya okuma/25 görsel dönüşümü verir. 00:00 UTC saatini bekleyin veya uygun ücretli plan kullanın. Üstveri/liste ayrıdır. |
| Eski/geçersiz imleç | `read_file` imleçsiz güncel sürümde başlasın; farklı dosya sürümlerinden metin pencereleri birleştirilemez. |

## Beklenen sonuç

`list_workspaces` aracını `{}` ile çalıştırın. Doğru yanıt onaylı tek çalışma alanını tanımlar. Yanlışsa **Ayarlar → Bağlı yapay zekâ uygulamaları** içinde tam istemci/çalışma alanı satırını kesip doğru seçimle onaylayın.

Sonra `list_folder` aracını `{"page":1,"per_page":5}` ve klasör kimliği olmadan çalıştırın. Varsayılan 25, aralık 1–100 kayıttır. Sınırlı üyelik izinli kökten başlar. Gizli içerik okutmak yerine adları aynı hesabın Dosyalar görünümüyle karşılaştırın.

Dokuz salt okunur araç vardır; MCP yükleme, düzenleme, paylaşma veya silme sunmaz. Başarılı OAuth’tan sonra boşsa bağlayıcı tanımını kaldırıp ekleyin veya keşfi yenileyin. Geniş dosya izni, mevcut olmayan bir yazma aracını oluşturmaz.

## Dosya okuma ve indirme bağlantısı hataları

`read_file` varsayılan en fazla 100.000 karakterlik metin penceresi verir. Normalde 26.214.400 bayta (25 MiB) kadar uygun kaynak ve 45 saniyelik süre kabul edilir; dağıtım ayarları daraltabilir. Büyük/desteklenmeyende izinli üstveri veya `get_download_link` kullanın.

Asıl dosya URL’si 300 saniye geçerlidir. URL’ye sahip herkes süresi dolana kadar indirebilir; genel günlük/destek iletisine koymayın. Bağlantı üretme veya dönüşüm, bağlayıcı depolanan dosyayı değiştiremese de erişim/kullanım etkinliği yaratır.

OAuth erişim belirteci bir saat sürer, istemci yenilemelidir. 30 gün kullanılmazsa veya toplam 180 gün sonunda yeni onay gerekir. Üyelik, hesap ve plan çağrıda yeniden denetlenir. Bağlantıyı kesmenin önbellekte kabul edilmiş belirtece yansıması 60 saniye sürebilir; alınan içerik, döküm veya indirme URL’si geri çekilemez.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="MCP’nin OAuth izniyle API erişim bilgilerini ayırmak için gösterilen API anahtarı kısıtlama penceresi." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Gösterilen API anahtarı formu MCP için değildir. Yapıştırılmış anahtarı kaldırıp OAuth akışını yeniden başlatın. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Güvenli kanıtla desteğe iletin

`list_workspaces` hatası sürerse istemci/sürüm, URL, yaklaşık zaman/saat dilimi, ulaşılan aşama, gizli olmayan tam ileti ve iznin **Bağlı yapay zekâ uygulamaları** altında görünüp görünmediğini kaydedin. Taşıyıcı belirteç, yetkilendirme kodu, imzalı indirme URL’si ve dosya içeriğini talebe koymayın.

## İlgili kılavuzlar

- [MCP bağlayın](/developers/mcp-connect)
- [Yapay zekâ uygulamasını ayırın](/integrations/disconnect-ai-app)
- [Desteğe başvurun](/troubleshooting/contact-support)
