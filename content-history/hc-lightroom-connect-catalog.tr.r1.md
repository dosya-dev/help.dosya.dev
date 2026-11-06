---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom kataloğunu dosya.dev’e bağlayın",
  "summary": "Lightroom Classic’i on dakikalık tarayıcı onayıyla bağlayın. Sekiz karakterli kodu doğrulayıp çalışma alanını seçin ve kaydedilen hesabı kontrol edin.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx ve apps/api/src/pages/api/lightroom/connect/decide.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom kataloğunu bağla",
    "Lightroom Classic kurulumu",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
Lightroom Classic tarayıcı yönlendirmesi alamadığından eklenti cihaz kodu akışı kullanır. İstek 600 saniye sürer. Eklenti her 3 saniyede bir kontrol eder. Web onayı, seçtiğiniz çalışma alanı için ayrı tam erişimli API anahtarı oluşturur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Lightroom bağlantısının dört adımı: Plug-in Manager’da Connect ile on dakikalık istek başlatın. Hesap sahibi olarak oturum açın; başkasının hesabına geçiş veya anahtar oturumu kullanmayın. Lightroom’u onay beklerken açık tutun; kontroller üç saniye aralıklıdır. Connected as ve çalışma alanını okuyup Check connection çalıştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Plug-in Manager’da Connect ile on dakikalık istek başlatın” ile başlar. “Connected as ve çalışma alanını okuyup Check connection işlemini bir kez çalıştırın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic’te **File > Plug-in Manager** bölümünü açın. **dosya.dev** seçeneğini seçip **dosya account** bölümünde **Connect...** seçeneğini seçin.
2. **Connect to dosya** ilerleme penceresini açık tutun. dosya.dev isteği oluşturunca `Waiting for approval in your browser, code XXXX-XXXX` olarak değişir.
3. Açılan tarayıcıda hesap sahibi olarak oturum açın. Başkasının hesabına geçiş oturumu, API anahtarıyla kimlik doğrulama veya klasörle sınırlı üyelik bu bağlantıyı onaylayamaz.
4. Tarayıcıdaki sekiz karakterli kodun Lightroom ile tam eşleştiğini doğrulayın. **Galerilerin yayımlanacağı çalışma alanı** değerini seçip **İzin ver** seçeneğini seçin. İstek size ait değilse **Reddet** seçeneğini seçin.
5. Lightroom kontrol ederken bekleyin. Geçici ağ veya sunucu hatalarında 10 dakikalık son süreye kadar yeniden denenir. Hız sınırı yanıtı, aralığı 2 saniye artırır. En fazla 30 saniye olur.
6. **Connected to dosya** mesajını doğrulayıp `Connected as <user>, workspace <name>` bilgisini okuyun. Güncel sunucu ve depolama durumu kontrolü gerekiyorsa **Check connection** işlemini bir kez çalıştırın.

**Gerekli izinler.** Onay, kısıtlanmamış çalışma alanı üyeliği ve `upload_files`, `create_folders`, `create_share_links` izinlerini gerektirir. Hesap API anahtarı sınırına ulaştıysa sayfa onayı reddedip **Ayarlar > API anahtarları** bölümüne yönlendirir.

**Güvenlik kaydı.** Onaydan sonraki ilk kontrol, açık metin anahtarı yalnızca bir kez alır. Lightroom’un parola deposuna kaydeder ve isteği tüketir. dosya.dev, API anahtarı oluşturmayı kaydeder. Diğer yeni anahtarlardaki aynı zorunlu entegrasyon bildirimini gönderir.

## Beklenen sonuç

Lightroom doğru hesabı ve çalışma alanını bağlı gösterir. **Check connection** başarılı olur. Tarayıcı, Lightroom Classic’e dönüp sekmeyi kapatmanızı söyler.

## İlgili rehberler

- [API anahtarları oluşturma ve yönetme](/developers/api-key)
- [dosya.dev uygulaması seçme](/account/choose-app)
