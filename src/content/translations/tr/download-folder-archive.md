---
{
  "articleId": "hc-download-folder-archive",
  "locale": "tr",
  "revision": 1,
  "title": "Bulut klasörünü ZIP arşivi olarak indirin",
  "summary": "İç içe yolları koruyarak dosya.dev klasörünü indirin; kilitli veya boş içeriği tanıyın, arşiv boyutu ve dosya sayısı sınırlarına uyan seçimler yapın.",
  "category": "uploading",
  "articleSlug": "download-folder-archive",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Klasör işlemi, alt öğe kayıt kuralları ve ret metinleri apps/web/src/pages/files.tsx, apps/api/src/lib/archive-entries.ts ve apps/api/src/pages/api/files/download-archive.ts kaynaklarında doğrulandı. Yalnız yerel kaynak kodu kanıtı kullanıldı; üretime istek yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts ve apps/api/src/lib/workspace-do/repo/gates.ts doğrulandı. ZIP kişisel üst klasör erişimini kabul eder; kendi view_only/full_lock modu olan dosyayı her zaman dışlar. Önizleme kilidini açmak kayıtlı modu değiştirmez. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-large-folder-download",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "bulut klasörü indirme",
    "klasör ZIP arşivi",
    "klasör ağacı indirme",
    "bulut depolamadan indirme"
  ],
  "sourceRevision": 7,
  "sourceHash": "6856187d640c8a639baf43eb78bfc5cdeabca80049f851e4a86e73e0bc9c6705"
}
---
Klasör indirme, klasör ve alt ağacındaki indirilebilir dosyaları tek ZIP akışında toplar. Dâhil edilen dosyalara giden yollar korunur. ZIP bağımsız klasör kayıtları değil dosya kayıtları içerdiğinden boş alt klasörler yer almaz.

Çalışma alanı rolünüzde **download_files** olmalıdır. İzin yoksa klasörün **İndir** işlemi görünmez. Gizleme veya kilit sınırı ardındaki içerik arşivle açıklanmaz. Başlamadan erişmeye izniniz olan parolalı üst klasörün kilidini açın. ZIP’in dosyayı alabilmesi için izinli kişinin dosyanın kendi **Salt görüntüleme** veya **Parola** modunu bilerek kaldırması gerekir. Kişisel dosya önizleme izni yeterli değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" alt="Klasör menüsündeki İndir işlemi ve iç içe dosya yollarını koruyan ZIP akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Klasör satırından arşivi başlatın, tarayıcı indirmesini bekleyin ve çıkarılan ağacı dosya.dev ile karşılaştırın. <a class="workflow-map-full" href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/download-folder-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/download-folder-archive-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde çalışma alanını doğrulayıp üst klasöre gidin.
2. İçeriğini incelemek için önce hedef klasörü açın. Liste doğruysa üst klasöre dönün.
3. Klasör satırının menüsünden **İndir** seçeneğini seçin. İşaretçiyle açılan menüde aynı işlem **Aç** ve **Paylaş** arasında görünür.
4. Tarayıcı arşiv isteğini açıp `dosya-download.zip` adlı dosyayı kaydetmeye başlar. Başarılı ek yanıtı genelde geçici sekmeyi kapatıp tarayıcının indirme paneline geçer.
5. Açmadan, taşımadan veya yeniden adlandırmadan tarayıcının tamamlandı işaretini bekleyin.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosyalar görünümünde arşiv indirmeye hazır dosya.dev klasör satırı." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Ağaçta çok alt öğe olsa da tek seçili klasör, tek arşiv isteği olarak kalır. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Dâhil edilen adlar ve erişimi kısıtlı öğeler

ZIP’te her dosyanın yolu seçili klasörün adıyla başlar; aradaki klasör parçaları korunur. dosya.dev her yol parçasını yerel çıkarmaya güvenli hale getirir. Çakışan yollar birbirinin üzerine yazılmaz; numaralı adlarla tutulur.

**Salt görüntüleme** dosyaları, parolalı dosyalar ve görünümünüzün dışındaki gizli içerik dışlanır. Böylece arşiv, erişemediğiniz adın varlığını açıklamaz. Beklediğiniz dosya yoksa kendi kilidini ve her üst klasörü inceleyin. Kişisel klasör açma izni uygun alt öğeleri sağlayabilir. Ancak kendi **Salt görüntüleme** veya **Parola** modu olan dosya, önizlemesi açılsa bile dışlanır. Yalnız indirme izni verilmesi amaçlanıyorsa izinli kişiden dosya kilidini kaldırmasını isteyin; sonra yeni arşiv isteyin.

## Klasör indirme sınırları

Ağaç **10.000 indirilebilir dosyayı** aşarsa hazırlık **“Too many files to archive at once (max 10000)”** ile reddedilir. Toplam kaynak boyutu **5 GiB** sınırını aşamaz; aşarsa **“Archive too large (max 5 GiB)”** yanıtı gelir. Her ZIP’in bu sınırları bilgisayarınızın boş disk alanından bağımsızdır.

Gerçekten boş klasör **“This folder is empty - there's nothing to download.”** döndürür. Toplu işlemle birkaç boş klasör seçildiyse **“These folders are empty - there's nothing to download.”** kullanılır. Erişimi kısıtlı veya kullanılamayan klasör, gizlenen içeriği açıklamadan **“No items found”** döndürebilir.

## Beklenen sonuç

ZIP’i yeni yerel klasöre çıkarın. Üst düzey klasör adını, alt yolları ve örnek dosya boyutlarını Dosyalar ile karşılaştırın. Arşiv açılmadan, beklenen dallar bulunmadan ve örnek dosyalar okunmadan bulut klasörünü silmeyin.

Dosya veritabanında listelenirken nesne depolamadan kaybolmuşsa dosya.dev ilgili yola `MISSING - <original filename>.txt` notu koyar. Örneğin `report.pdf`, `MISSING - report.pdf.txt` olur. Not, asıl baytların bu ZIP’te olmadığını belirtir. Dosyanın kendi **İndir** işlemini deneyin; o da çalışmazsa desteğe görünür dosya adını verin.

## İlgili kılavuzlar

- [Büyük klasör indirmesini yönetin](/uploading/large-folder-download)
- [İndirilen ZIP’i doğrulayın](/uploading/verify-downloaded-archive)
