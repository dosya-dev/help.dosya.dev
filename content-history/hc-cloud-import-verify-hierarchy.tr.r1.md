---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "tr",
  "revision": 1,
  "title": "İçe aktarılan klasör ağacını doğrulayın",
  "summary": "Seçili köklerin ve alt klasörlerin sağlayıcı ağacını koruduğunu doğrulayın; ad değişimi, birleşme, dışa aktarma, atlama ve hataları hesaba katın.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts ve apps/web/src/components/file-detail-panel.tsx üzerinden yerel koddan incelendi. Canlı sağlayıcı hesabı kullanılmadı.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "buluttan aktarılan ağacı doğrulama",
    "bulut klasör yapısını koruma",
    "Google Drive klasör içe aktarma",
    "bulut depolama taşıma"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Sağlayıcı klasörünü seçmek, klasörü dosya.dev hedefinde gerçek kök olarak içe aktarır ve alt öğelerini tarar. İşaretlemeden her sağlayıcı düzeyini açmanız gerekmez. Ayrı seçilen dosya ise doğrudan hedefe yerleşir.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Seçili iki sağlayıcı kökünü ve alt klasörlerini ortaya çıkan dosya.dev Dosyalar ağacıyla karşılaştırarak yapı doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Seçili her kökü en az bir derin dal boyunca izleyin; korunan yapıyı bilinçli ad veya biçim değişikliklerinden ayırın. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Seçili her kökün adını, örnek alt yolu ve en sondaki dosya adını içeren küçük kaynak listesi kaydedin. Mümkünse aynı adlı alt klasör içeren iki kök ekleyin; böylece dalların kendi üst klasörleri altında ayrı kaldığı doğrulanır.

**İçe aktarma tamamlandı** bekleyin veya **Tamamlanamayan:** ve **Atlanan:** toplamlarını not edin. Kısmi ilerlemeden sonra iptal etmek veya kapatmak ulaşmış dosyaları kaldırmaz; kısmen tamamlanan iş tüm ağacı doğrulayamaz.

## Adımlar

1. İçe aktarma başlarken etkin olan çalışma alanında **Dosyalar** açın. Mevcut sağlayıcı pencereleri o alanın köküne gönderir.
2. İşaretli her sağlayıcı klasörünü dosya.dev üst düzeyinde bulun. Mevcut aynı adlı klasör kullanılabilir; aktarılan dalı alt öğeleriyle doğrulayın. Doğrudan seçilen dosya, çalışma alanı kökünde bu köklerin yanında olmalıdır.
3. Her aktarılan kökü açıp kaynak listenizdeki örnek yolu düzey düzey izleyin. Yalnızca son dosya adını aramak yerine her adımda üst klasörü karşılaştırın.
4. `2026` gibi aynı alt klasörü içeren iki kökte, her alt klasörün aktarılan kendi üst klasörü altında kaldığını doğrulayın. İçe aktarıcı klasörleri sağlayıcı kimliği ve yerel üst klasörle eşler; ağaçlar kökler arasında tek klasöre birleşmemelidir.
5. Kaynak belirsizse ulaşan dosyanın ayrıntı panelini açın. **Kaynak** ve **Hesap**, sağlayıcıyı ve kullanılan bağlı hesabı belirtir.
6. Başka iş başlatmadan önce eksik dosyaları tamamlanma bildirimindeki **Tamamlanamayan:** ve **Atlanan:** sayılarıyla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Üst-alt yollarını ve örnek son dosyaları kontrol etmek için dosya.dev Dosyalar içinde içe aktarılan Google Drive klasörleri." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya.dev hedefinde seçili her kök klasörü ve ardından keşfedilen alt yolu bulunmalıdır. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen farklar

dosya.dev, klasör adlarını oluşturmadan temizler. Eğik ve ters eğik çizgiler tire olur; baştaki noktalar, tireler ve boşluklar kırpılır. Boş sonuç `Untitled` olur; adlar en fazla **255 karakterdir**. Her normalleştirilmiş adı veri kaybı saymak yerine sonucu bu kurallarla karşılaştırın.

Aynı üstte aynı adlı mevcut klasör varsa yeniden kullanılır. Yeni içerik önceden var olan hedef klasörle birleşebilir. Bu yeni anlık görüntü dizini değildir; dolu çalışma alanına aktarmadan mevcut içeriği inceleyin.

Sağlayıcıya özgü belgeler, seçici satırının yanında belirtilen PDF veya Microsoft Office gibi biçime aktarılır. Desteklenmeyen alt öğeler atlanır. Hedefte aynı adlı dosya varsa üzerine yazılmaz; denemeler başarısız olunca tamamlanamayan sayısına eklenir.

## Sorun giderme

- Kök yok ama bazı alt öğeler çalışma alanı kökündeyse klasörün kendisi yerine tek tek dosyaları seçip seçmediğinizi kontrol edin.
- Dal erken bitiyorsa son atlanan/tamamlanamayan sayıları inceleyin; sağlayıcı öğesinin desteklenmediğini veya hedef dosya adının mevcut olduğunu kontrol edin.
- İçerik eski aynı adlı klasöre girdiyse bul veya oluştur davranışı, aynı üstte eşleşen mevcut klasörü bilerek kullanır.
- Kaynak klasör seçimden sonra değiştiyse işin çalışırken sağlayıcı durumunu taradığını unutmayın. Kayıtlı kaynak listesini kullanın; sonraki değişiklikler için kontrollü yeni içe aktarma çalıştırın.

## Beklenen sonuç

Seçili her klasör kendi adlı dosya.dev köküne eşlenir; bu kök mevcut klasörün yeniden kullanımı olabilir. Desteklenen alt öğelerin üst-alt ilişkileri korunur; her istisna temizleme, yeniden kullanım, dönüşüm, atlama veya hatayla açıklanır.

## İlgili kılavuzlar

- [İçe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Klasör yapısını doğrulayın](/integrations/cloud-import-verify-folders)
