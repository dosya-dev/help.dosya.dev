---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde Office belgesi önizleyin",
  "summary": "Masaüstünde Office dosyalarını sunucuda dönüştürülmüş PDF olarak önizleyin. 50 MiB kaynak sınırını öğrenin; dönüşüm veya ağ hatalarını giderin.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts ve apps/desktop/tests/e2e/office-preview.spec.ts yerel kaynakları incelendi. Biçimler, 50 MiB sınırları, 3 saniyelik aralık, 20 denemelik süre, sürüm işleme ve hata iletileri doğrulandı. Üretim davranışı tekrar test edilmedi.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "masaüstü Office önizleme",
    "masaüstü dosya görüntüleyicisi",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
Masaüstü uygulaması sunucudan PDF dönüşümü ister; sonucu salt okunur gömülü görüntüleyicide açar. Dönüşüm yalnız cihazınızda yapılmaz ve önizleme kaynağı düzenlemez.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Sunucu dönüşüm durumundan masaüstü penceresinde salt okunur PDF’ye giden Office önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Uygun Office kaynağı sunucuda dönüştürülür; geçici PDF okumak için gömülür. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

En fazla **50 MiB** DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF veya CSV kullanın. Oturum açık ve dosyayı görüntüleme izniniz olmalıdır. Ayrı masaüstü önizleme rol kontrolü yoktur.

## Adımlar

1. **Dosyalar** bölümünden Office dosyasını açın.
2. Sunucu dönüştürürken **Önizleme hazırlanıyor…** görünümünü açık tutun. Yoğun dönüşüm **3 saniyede** bir, en fazla **20 deneme** tekrarlanır.
3. Sonucu gömülü PDF kontrolleriyle okuyun. Bu görünüm okuma içindir; değiştirmek için ayrı düzenleyici akışını kullanın.
4. Açmadan eski sürüm seçtiyseniz o sürümün sayfalarını doğrulayın. Güncel sürüm, sürüme özel isteklerden ayrı önbelleğe alınır.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Sunucuda PDF dönüşümünden önce Office kaynağını içeren masaüstü Dosyalar bölümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>PDF yalnız görüntüleme kopyasıdır. Esas kayıtlı nesne Office kaynağıdır. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bileşen kapanınca geçici PDF blob URL’si geçersiz kılınır. Yalnız yerel önizleme kaynağı temizlenir; kayıtlı Office belgesi etkilenmez.

## Beklenen sonuç

Dönüşen sayfalar masaüstü penceresinde okunur; asıl bulut nesnesi ve sürüm geçmişi değişmez.

## Sorun giderme

Deneme süresi sonunda **“Önizlemenin hazırlanması çok uzun sürüyor. Dosyayı indirin.”** görünür. Kaynak sınırı aşarsa **“Bu dosya önizlenemeyecek kadar büyük. Dosyayı indirin.”** döner.

**“Bu dosya türü önizlenemiyor. Dosyayı indirin.”** desteklenmeyen dönüşüm türünü belirtir. **“Sunucuya ulaşılamadı.”** bağlantı sorununu; **“Bu dosyanın önizlemesi hazırlanamadı.”** başka dönüşüm hatasını belirtir. Yeniden denemeyle önizleme oluşmuyorsa aslı indirin.

## İlgili kılavuzlar

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Dosya önizleyin](/files/preview-files)
