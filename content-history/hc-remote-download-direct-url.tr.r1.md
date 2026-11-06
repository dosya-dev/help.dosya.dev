---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "tr",
  "revision": 1,
  "title": "Doğrudan dosya URL adresini paylaşım sayfasından ayırın",
  "summary": "HTTPS URL adresinin HTML paylaşım sayfası, oturum ekranı veya engelli yönlendirme yerine güvenilir boyutlu dosya baytları döndürdüğünü güvenle test edin.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Doğrudan dosya URL adresini paylaşım sayfasından ayırın” için yayımlanan uygulama 2026-10-14 tarihinde yerel olarak incelendi: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/ssrf-guard.ts`. Üretim yüzeyi hâlâ `apps/web/src/router.tsx` ve ilgili API işleyicileri üzerinden yönlenir. Yayımlanmamış davranış anlatılmaz.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "uzaktan indirme doğrudan url",
    "Uzaktan indirme hata ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
Uzaktan indirme formu dosya baytlarını doğrudan döndüren URL bekler. dosya.dev `GET` ve `Range: bytes=0-0` ile sınar. Tarayıcı indirme düğmesi gösterse de HTML ve XHTML yanıtı paylaşım sayfası sayılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Doğrudan URL akışı: sağlayıcı çerezi olmadan açıp dosya baytlarını doğrulayın. Tüm yönlendirmelerde genel HTTPS ve 443 portu isteyin. Son boyut başlıklarında toplam Content-Range veya Content-Length arayın. Kuyruk adını/boyutunu sağlayıcı dosyasıyla karşılaştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita doğrudan dosya URL ile paylaşım sayfasını ayırmayı izler: “Sağlayıcı çerezi olmadan açıp dosya baytlarını doğrulayın.” Ardından “Tüm yönlendirmelerde genel HTTPS ve 443 portu isteyin.” ve “Son boyut başlıklarında toplam Content-Range veya Content-Length arayın.” Son adım “Kuyruk adını/boyutunu sağlayıcı dosyasıyla karşılaştırın.” <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

443 portunda kullanım izniniz olan genel HTTPS URL adresi kullanın. dosya.dev çerez, etkileşimli oturum durumu veya özel istek başlığı iletmediği için kaynak tarayıcı oturumunuz olmadan çalışmalıdır.

Kullanılabilir yanıt, `206` yanıtındaki `Content-Range` ile, diğer durumda sayısal `Content-Length` ile pozitif toplam boyut bildirir. dosya.dev en fazla beş yönlendirme izler. Her adımda genel adres kontrolü yapar.

## Adımlar

1. Aday bağlantıyı sağlayıcıda oturumunuzun kapalı olduğu özel tarayıcı penceresinde açın.
2. Oturum isteyen, paylaşım denetimleri gösteren veya gerçek dosya yanıtı yerine HTML döndüren sayfayı reddedin.
3. Yönlendirmelerden sonraki son HTTPS adresini inceleyin. Yerel sunucu adı, özel IP veya 443 dışı port kullanmadığını doğrulayın.
4. Yanıt pozitif bayt uzunluğu bildirsin. Toplamı olmayan parçalı akış uzaktan indirme için ayrılamaz.
5. Son doğrudan URL adresini **Entegrasyonlar → Uzaktan indirme** içine yapıştırın, hedefi ve **Dosyayı getir** seçin.
6. **İndirme başlatıldı** görünsün. Sayfadan ayrılmadan kuyruk adını ve toplam baytı sağlayıcının dosyasıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="“Doğrudan dosya URL ile paylaşım sayfasını ayırın” referansı: dosya.dev Uzaktan indirme genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“Doğrudan dosya URL adresini paylaşım sayfasından ayırın” referansı: dosya.dev Uzaktan indirme genel bakış sayfası. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Sınama yanıtı kabul edilir; dosya.dev dosya adını `Content-Disposition` veya son URL üzerinden belirler. Toplam bayt sayısı bilinen bir iş oluşturur. Kayıtlı ad temizlenir, 200 karakterle sınırlanır.

**Doğrudan dosya bağlantısı değil** kaynak HTML döndürdü demektir. **Kaynak sunucunun yanıtı: HTTP N** son yanıtın HTTP hata durumu kullandığını belirtir. Paylaşım sayfasını yeniden kullanmak yerine sağlayıcıdan indirme URL adresi oluşturun.

## İlgili rehberler

- [Uzaktan indirme sorunlarını giderin](/integrations/remote-download-errors)
- [Uzaktan indirme başlatın](/integrations/remote-download-start)
