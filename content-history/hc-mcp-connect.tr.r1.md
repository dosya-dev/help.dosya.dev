---
{
  "articleId": "hc-mcp-connect",
  "locale": "tr",
  "revision": 1,
  "title": "MCP istemcisini dosya.dev’ye bağlayın",
  "summary": "OAuth destekli MCP istemcisini bağlayıp tek çalışma alanını onaylayın. Salt okunur araçları, kapsamları, sınırları, belirteç sürelerini ve bağlantı kesmeyi öğrenin.",
  "category": "developers",
  "articleSlug": "mcp-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihli kaynak incelemesi; üretim hesabı veya yerel istemci kurulumu yapılmadı. Ürün bilgileri şu kaynaklarla kontrol edildi: src/pages/integration/mcp.astro; apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/index.ts; apps/mcp/src/tools/simple-tools.ts; apps/mcp/src/tools/list-folder.ts; apps/mcp/src/tools/paging.ts; apps/mcp/src/tools/listing-tools.unit.test.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/cache.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/mcp/src/tools/research.ts; apps/mcp/src/tools/index.unit.test.ts; apps/mcp/src/cache.unit.test.ts; apps/api/src/mcp-principal.unit.test.ts; apps/api/src/mcp-gateway.meter.unit.test.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; apps/api/src/lib/download-ttl.ts. Dış istemci akışı https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization; https://modelcontextprotocol.io/specification/2025-06-18/basic/transports ile kontrol edildi. Açık/koyu şemalar belgelenen kontrolleri/sonuçları gösterir; arayüz görüntüsü değildir.",
  "related": [
    "hc-ai-app-permissions",
    "hc-mcp-test-read-only-operation"
  ],
  "keywords": [
    "MCP istemcisini bulut depolamaya bağlama",
    "Streamable HTTP",
    "dosya.dev MCP OAuth",
    "list_workspaces",
    "Bağlı yapay zekâ uygulamaları",
    "MCP salt okunur araçları"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4edf31f543bc93888f9799022b7c12a67f58ba7963b3075f2d8729561433ae4"
}
---
Yapay zekâ uygulamasının uzak **Model Context Protocol (MCP)** istemcisini şu adrese bağlayın: **https://mcp.dosya.dev/mcp**. dosya.dev API anahtarı yerine **Streamable HTTP ve OAuth yetkilendirmesi** kullanır. Bağlayıcı salt okunurdur: izinli dosyayı bulur/okur, indirme bağlantısı verir; yükleyemez, değiştiremez, paylaşamaz veya silemez.

## İstemci desteğini ve erişimi kontrol edin

Uzak HTTPS Streamable HTTP, OAuth keşfi, yetkilendirme kodu/PKCE ve dinamik istemci kaydı gerekir. Yalnız yerel komut/stdio veya sabit API başlığı bu bağlantıyı tamamlayamaz. Plan/yönetici uzak bağlayıcıları sınırlayabilir; uygulamanın güncel resmî yönergelerine bakın. Onay sayfası Claude/ChatGPT geri dönüş alan adlarını tanır; bu her sürümü doğrulamaz veya kendi adını bildiren bir istemciyi güvenilir yapmaz.

Açacağınız çalışma alanına üye hesap kullanın. Uçtan uca şifrelenmiş **alanlar** ve **Vault** bağlanmaz. İzin tek çalışma alanına sabitlenir; her çağrıda üyelik, kök klasör sınırı, gizli/kilitli içerik ve rol denetlenir. Yapay zekâ, hesabınızın okuyamadığı dosyayı açamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-process-2026-10-14.webp" alt="Uzak HTTPS sunucusu ekleme, geri dönüşü inceleme, tek çalışma alanı onayı ve dosya okumadan list_workspaces testi içeren MCP OAuth akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OAuth onayda çalışma alanını sabitler. list_workspaces, API anahtarı vermeden veya dosya değiştirmeden izni doğrular. <a class="workflow-map-full" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: uzak sunucuya izin verin

1. İstemcide tanınır bağlantı adı ve tam `https://mcp.dosya.dev/mcp` URL’sini girin. Varsa HTTP/Streamable HTTP seçin. Kabuk komutu ayarlamayın veya `/mcp` yerine `/sse` koymayın.
2. Bağlanma/onay işlemini başlatın. MCP sunucusunda korunan kaynağı, `https://api.dosya.dev` adresinde yetkilendirme sunucusunu keşfeder. Kaydı, belirteç alışverişini ve yenilemeyi istemci yapar. `dos_…` API anahtarı, mobil belirteç veya hesap parolasını taşıyıcı başlık alanına yapıştırmayın.
3. Tarayıcıda hesabı ve geri dönüş hedefini kontrol edin. Tanınan istemcide **Doğrulandı: …**, yerel/bilinmeyende **Doğrulanmadı · Gönderilecek adres: …** görünür. Yerel geri döngü kendiliğinden güvenilir değildir; yalnız uygulamayı siz başlattıysanız onaylayın. Kayıtlı ad tek başına istemcinin iddiasıdır.
4. **Okuyabileceği çalışma alanı** altında doğru çalışma alanını seçin. **Dosya ve klasörleri okuma** (`files.read`) zorunludur. İstenirse **Planınızı ve depolama alanınızı görme** (`account.read`) isteğe bağlıdır; hesap kullanımı gerekmiyorsa kapalı bırakın. Onay, değiştirme/paylaşma/silme ve diğer alanlar/Vault’a erişimin dışlandığını da belirtir.
5. **İzin ver** (tanınanda **İzin ver: Claude/ChatGPT**) seçip başlatan istemciye dönün. **Reddet** izin vermeyi iptal eder. İşlem **10 dakika** sonra sona erer; eski onayı istemciden yeniden başlatın.

Bunlar bağlantı değerleridir; her istemciye uyan JSON şeması değildir:

```text
Server URL: https://mcp.dosya.dev/mcp
Transport: Streamable HTTP
Authorization: OAuth through the browser
Required scope: files.read
Optional scope: account.read
Workspace: selected on the Dosya consent page
```

## Salt okunur çağrıyla sonucu doğrulayın

İstemciden **list_workspaces** aracını boş `{}` argümanıyla çalıştırıp kimlik/adı göstermesini isteyin. `structuredContent.workspaces` yalnız izinli çalışma alanını belirtmelidir. Dosya içeriği okumadan bağlantıyı test eder. Yanlışsa kesip yeniden onaylayın; başka kimlik eklemek izni genişletmez.

İsterseniz **list_folder** aracını `{"page":1,"per_page":5}` ile çalıştırın. Klasör verilmezse erişilebilir kök, sınırlı üyelikte izinli kök klasör kullanılır. Dönen adları Dosyalar ile karşılaştırın. Varsayılan sayfa **25 kayıt**, izinli aralık **1–100** olur. Yalnız girişi kanıtlamak için modele gizli içerik okutmayın.

## İstemcinin alabilecekleri

| Araç | Sonuç/yetenek |
| --- | --- |
| `list_workspaces` | İzinli çalışma alanı kimlikleri ve adları. |
| `list_folder`, `search_files` | İzinli klasör/dosya kayıtları ve sayfalama. Arama ad/sorgu temellidir; tüm hesapları sınırsız taramaz. |
| `get_file_info` | İçeriği okumadan ad, bayt boyutu, tür, güncel sürüm, klasör/çalışma alanı ve web URL’si. |
| `read_file` | Kaynak/sürüm üstverisiyle çıkarılmış metin veya görsel açıklaması; kesilirse devam imleci. |
| `get_download_link` | Asıl dosya indirmesi için **300 saniyelik** URL ve `expires_in_seconds`. URL’ye sahip herkes geçerlilik süresi dolana kadar kullanabilir. |
| `get_account_info` | İsteğe bağlı account.read izin kapsamını gerektiren hesap planı ve depolama alanı kullanımı. |
| `search`, `fetch` | Kaynak bağlantılarıyla araştırma uyumlu ad arama ve belge metni. |

**9 araç** vardır; yazma/yükleme/silme yoktur. İndirme bağlantısı üretme ve metne dönüştürme dosyayı değiştirmese de erişim/kullanım etkinliği oluşturur. Açtığınız okunabilir içerik uygulamanın ayarlarına göre sohbet/geçmişe girebilir. Sonradan kesmek alınan baytları veya dökümleri geri çekmez. İmzalı URL’leri genel sohbet/günlükten uzak tutun.

## Sınırlar, süre ve yeniden izin verme

Ücretsiz planda **bağlantı başına UTC gününde 100 dosya okuma** ve **25 görsel dönüşümü** vardır. Ücretlide günlük MCP okuma/görsel sayısı sınırı yoktur; istek sıklığı, indirme veri çıkışı ve diğer API sınırları geçerlidir. Liste/üstveri metin okuması yapmaz. Önbellekli metin dâhil her pencere okuma sayılabilir. Sayaç **00:00 UTC** saatinde sıfırlanır; tekrar denemek yerine yanıttaki sıfırlanmayı bekleyin.

Varsayılan metin penceresi **100.000 karakterdir**. Normal dönüşüm **26.214.400 bayta (25 MiB)** kadar kaynak ve **45 saniyelik** süre kullanır; dağıtım ayarı değiştirebilir. Büyük veya desteklenmeyen dosyada izinliyse get_download_link kullanılabilir. `read_file`, `truncated`, `cursor`, `offset`, `total_chars`, `file_version` ve kaynak bilgisini döndürür. İmleçle sürdürün; sürüm değişirse imleçsiz başlayın. Farklı sürüm pencereleri birleştirilemez.

OAuth erişim belirteci **1 saat** sürer; istemci yeniler. Bağlantı **30 gün kullanılmazsa** veya toplam **180 gün** sonunda yeniden onay ister. OAuth izni yerine kalıcı MCP oturumu yoktur. Yasaklama, hesap silme ve plan değişimi çağrıda kontrol edilir; çalışma alanı üyeliği kaybı sonraki erişimi engeller.

## Yetkilendirme ve araç hatalarını çözün

| Yanıt/durum | Sonraki adım |
| --- | --- |
| Onay tarayıcıda açılmıyor | Uzak HTTP/OAuth/DCR ve MCP/API ağına bakın. API anahtarı alternatif değildir. |
| **Bu uygulamanın okuyabileceği çalışma alanı yok. Uçtan uca şifrelenmiş alanlar bağlanamaz.** | Şifreli alan yerine izinli normal çalışma alanı/üyelik kullanın. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Süre/iptali kontrol edip istemciden yeniden onaylayın. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Bekleyip deneyin; altyapı hatası iptal edilmiş izinden farklıdır. |
| account.read izni eksik | get_account_info gerekiyorsa yenilenen onayda ek izni verin. Diğer araçlar files.read kullanır. |
| **Not visible to this connection.** | Çalışma alanı, kök sınırı, rol ve dosya durumuna bakın. Başka hesabın kimliğini denemeyin. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Paralelliği azaltıp belirtilen süre boyunca, en az bir dakika bekleyin. |
| Dönüşüm/tür/boyut reddi | Gerekirse asıl indirme bağlantısı veya desteklenen küçük belge kullanın. |
| Geçersiz/eski imleç | Eski imleç olmadan güncel sürümde read_file başlatın. |

## Bağlantıyı kesme ve alan değiştirme

**Ayarlar → Bağlı yapay zekâ uygulamaları** bölümünde tam istemci/çalışma alanı satırını bulup **Bağlantıyı kes** seçeneğini seçin. Artık sunulmasını istemiyorsanız bağlayıcıyı yapay zekâ istemcisinden de kaldırın. Yeni kontroller durur; başarılı doğrulama önbellekli olduğundan önceden doğrulanan belirteç **60 saniyeye** kadar çalışabilir. Alınan bayt/metin ve verilmiş indirme URL’leri silinmez.

Çalışma alanını değiştirmek için eski izni geçersiz kılıp yeniden bağlanın. İzin vermek, reddetmek veya kesmek kayıtlı dosyaları değiştirmez.

## Beklenen sonuç

Salt okunur araçlar keşfedilir, list_workspaces doğru izni tanımlar ve izinli liste web’le eşleşir. API anahtarı yönetmeden **Bağlı yapay zekâ uygulamaları** bölümünde bu bağlantıyı inceleyip geçersiz kılabilirsiniz.

## İlgili kılavuzlar

- [Yapay zekâ uygulama izinlerini inceleyin](/integrations/ai-app-permissions)
- [MCP salt okunur işlemi test edin](/developers/mcp-test-read-only-operation)
