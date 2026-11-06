---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "tr",
  "revision": 1,
  "title": "vCard kişi dosyasını önizleyin",
  "summary": "Bir veya birden fazla vCard kişisini önizleyip alanları doğrulayın. Desteklenen değerleri güvenle düzenleyin ve yeni sürüm kaydederken görünmeyen veriyi koruyun.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts ve apps/mobile/src/contacts/vcardFile.ts kaynakları yerel olarak doğrulandı. Üretimde kişi dosyası değiştirilmedi veya işlem yapılmadı.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "vCard kişi önizleme",
    "belge ve veri önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
dosya.dev VCF veya vCard uzantısını genel metinden önce tanır. Web kişi görünümü bir veya birden fazla kartı ayrıştırır. Ad, kuruluş, unvan, telefon, e-posta, adres, URL, doğum günü, not ve gömülü fotoğraf gösterebilir.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="Kişi arama, ayrıştırılmış alanlar, Düzenle, Kaydet ve yeni sürüm onayını gösteren vCard önizleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Düzenle seçmeden ayrıştırılan alanları inceleyin. Kaydet, kişi dosyasının yeni sürümünü yükler. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Etkin alanı, dosya adını ve sürümü doğrulayın. Önizleme salt okunurdur. Kişi düzenleyicisindeki **Kaydet**, güncel içeriği yeni dosya sürümüyle değiştirir.
- Telefon, adres, not, doğum günü ve gömülü fotoğrafı kişisel veri sayın. Bağlantı açmak telefon, posta, harita veya tarayıcıya bilgi aktarabilir.
- Mobil yalnızca 5 MiB ve altı dosyayı kişi arayüzüne ayrıştırır. Büyük dosyada eşzamanlı kişi ayrıştırması yapılmaz. Web tüm vCard verisini alır, mobil sınırı uygulamaz.

## Adımlar

1. VCF veya vCard dosyasını **Dosyalar** içinden açıp **Kişi yükleniyor…** bitene kadar bekleyin.
2. Çok kişili dosyada **Kişilerde ara** kullanın. Arama görünen ad, e-posta, telefon veya kuruluşu eşler. Sonuç yoksa **Sonuç yok** gösterir.
3. Kişiyi seçin. Ad, kuruluş/unvan, telefon, e-posta, adres, URL, doğum günü, not ve fotoğrafı beklediğiniz kaynakla karşılaştırın.
4. Telefon, e-posta, harita veya URL’yi hedefini kontrol edip açın. Gerçek değer gerekiyorsa alanın üstüne gelip **Kopyala** seçin.
5. Desteklenen alanlar için **Düzenle** seçin. Webde **Ad**, **Telefon**, **E-posta** satırları düzenlenir. Telefon türleri mobil, ev, iş, ana, faks veya diğer; e-posta türleri ev, iş veya diğerdir.
6. **Kaydet** seçin. İşlem tamamlanınca **Kaydedildi** ve **Kişi yeni sürüm olarak kaydedildi.** görünür. Adres, kuruluş, notlar, fotoğraf ve dokunulmayan diğer özellikler yazılan vCard’da korunur.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Kişi verisini düzenlemeden seçilen vCard adını ve sürümünü doğrulamak için dosya.dev görüntüleyici çerçevesi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Başka klasör veya sürümdeki aynı adlı kişi yedeğini değiştirmemek için çevredeki görüntüleyici kimliğini kontrol edin. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Hatalar ve çözüm

İndirme başarısızsa veya tanınan vCard kaydı yoksa **Bu kişi dosyası okunamadı.** görünür. Özgünü indirip `BEGIN:VCARD` arayın. Eşleşen `END:VCARD` standarttır ama bu görüntüleyicide şart değildir. Bitirilmemiş kartta iki noktayla ayrılmış en az bir özellik varsa kabul edilir. Boş kapalı `BEGIN:VCARD`/`END:VCARD` bloğu adsız kişi olarak tanınır.

Kaydetmeye hazırlık **Yükleme başlatılamadı** ile **Kaydedilemedi** bildirebilir. Yükleme adımında **Kaydedilemedi.** görünebilir. İki istekten biri başarısızsa görünen kişi değişmez. Başarılı kayıttan sonra önceki sürümü incelemek veya geri yüklemek için **Sürümler** kullanın.

## Beklenen sonuç

dosya.dev beklenen kişi ve alanları cihaz rehberine aktarmadan gösterir. Başarılı düzenleme, görünmeyen alanları koruyarak kurtarılabilir yeni bulut sürümü oluşturur.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Arşivi inceleyin](/files/archive-preview)
