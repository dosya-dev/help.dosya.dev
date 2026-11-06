---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde vCard önizleyin",
  "summary": "VCF önizlemesinde bir veya çok kişiyi inceleyin, alanlarda arayıp tam değerleri kopyalayın. Dış bağlantıların ne zaman veri paylaştığını öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts ve apps/desktop/src/main/index.ts yerel kaynakları incelendi. VCF/VCard yönlendirmesi, görüntüleme sürecinde ayrıştırma, çok kişide arama, 1,2 saniyelik kopyalama bildirimi, HTTP/HTTPS dış bağlantı ilkesi ve yükleme/hata durumları doğrulandı. Özel masaüstü vCard testi bulunmadı; üretim davranışı tekrar test edilmedi.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "masaüstü vCard önizleme",
    "masaüstü dosya görüntüleyicisi",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
Görüntüleyici `.vcf` veya `.vcard` dosyasını getirip kişileri masaüstü görüntüleme sürecinde ayrıştırır. İnceleme ve arama salt okunurdur; adres defterine kişi aktarmaz.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="Çok kişide arama, ayrıştırılan ayrıntılar, kopyalama ve dış bağlantıları gösteren vCard önizlemesi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ayrıştırılan kartlar salt okunur kalır. Pano ve dış bağlantı işlemlerinin gizlilik etkileri ayrıdır. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Görüntüleme izniniz olan kişi dosyasını açın. Bilgileri hassas sayın: kopyalama tam değeri sistem panosuna koyar; harita veya site açmak değeri dış hizmete açıklayabilir.

## Adımlar

1. Dosyayı açıp **Kişi yükleniyor…** sırasında bekleyin.
2. Varsa ad, unvan, kuruluş, telefon, e-posta, posta adresi, site, doğum günü, not ve gömülü fotoğrafı inceleyin.
3. Birden fazla kişi varsa **Kişilerde ara** alanını kullanın. Ad soyad, e-posta, telefon ve kuruluş karşılaştırılır. Boş sonuçta **Sonuç yok** görünür.
4. Adresi seçmek HTTP/HTTPS Google Maps hedefini, siteyi seçmek sistem tarayıcısını açar. Uygulamanın dış bağlantı ilkesi `tel:` ve `mailto:` hedeflerini engeller. Arama veya posta uygulaması beklemek yerine alanın kopyalama düğmesini kullanın.
5. Tam değeri almak için alanı kopyalayın. Başarı işareti yaklaşık **1,2 saniye** kalır.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="VCF kaynağını kişilere aktarmadan seçmek için kullanılan masaüstü dosya tarayıcısı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İnceleme adres defteri kaydı veya yeni dosya.dev sürümü oluşturmaz. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Google Maps, URL’ye gömülü adresi alır; site normal tarayıcı ziyareti alır. Kopyalanan verinin diğer yerel uygulamalara açık kalmaması gerekiyorsa ardından panoyu temizleyin.

## Beklenen sonuç

Ayrıştırılan her kişi ayrı gösterilir; yalnız dosyadaki alanlar gösterilir. Önizleme dosya.dev dosyası, kişi kaydı veya sürüm oluşturmaz.

## Sorun giderme

**“Bu kişi dosyası okunamadı.”**, ham istek veya vCard ayrıştırma hatasıdır. Geçerli vCard metni ve oturum erişimini doğrulayıp yeniden açın.

Ayrıntı yoksa kaynağı başka vCard aracıyla inceleyin. Yüklenen kartta eksik veya bozuk alan gösterilemez.

Telefon/e-posta seçmek sonuç vermiyorsa bu masaüstünün dış gezinme kısıtıdır. Satırın üzerine gelip **Kopyala** ile başka uygulamada kullanın.

## İlgili kılavuzlar

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Dosya önizleyin](/files/preview-files)
