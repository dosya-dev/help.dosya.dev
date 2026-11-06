---
{
  "articleId": "hc-search-current-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru klasörün içinde arayın",
  "summary": "Tek klasörde dosya ve klasör adlarını arayın; alt klasörleri kapsamayan aramayı, 300 ms gecikmesini ve beklenen sonuçlar görünmediğinde ne yapacağınızı öğrenin.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts ve apps/api/src/lib/repo/repo-d1/listing.ts üzerinden yerel olarak incelendi; canlı arama verisine erişilmedi. Klasör araması düzeltmesi, 2026-10-22 tarihinde apps/api/src/lib/listing/folder-listing-core.ts ve apps/api/src/pages/api/files/index.search-sort.unit.test.ts üzerinden dar kapsamda kontrol edildi: mevcut dizin ad sorgusu, dosyalarla birlikte klasör satırlarını da süzer; alt klasörlerde yinelemeli arama yapılmaz. Tam makale inceleme tarihi ve mevcut görseller asıl kapsamını korur. Canlı arama yapılmadı.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "mevcut klasörde arama",
    "arama sıralama ve görünümler",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
Normal **Dosyalarda ara…** alanı, gezinti yolundaki klasörün doğrudan içindeki dosya ve klasör adlarını arar. Ayrı kapsam seçici yoktur; alt klasörlerdeki eşleşen öğeler dâhil edilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Gezinti yolu, dosya adı girişi, 300 milisaniyelik yenileme, doğrudan alt öğe kapsamı ve sayfalamayla mevcut klasörde arama akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce klasöre gidip doğrudan içindeki dosya satırlarını arayın; iç içe eşleşme kapsam dışında kalırsa gezinti yolunu inceleyin. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web **Dosyalar** sayfasında gezinti yolunu kullanarak veya klasörleri açarak hedef klasöre gidin. Klasörle sınırlı üyenin görünen kökü atanmış kök klasördür; arama bunun üstüne çıkamaz.
2. **Dosyalarda ara…** alanına dosya adının bir bölümünü yazın. ASCII metinde büyük/küçük harf ayrımı yoktur; % ve _ joker değil olağan karakter olarak aranır.
3. Son tuştan sonra 300 milisaniye bekleyin. dosya.dev sorguyu URL’de q alanına yazar ve sonuç sayfasını 1’e döndürür.
4. Doğrudan o klasördeki eşleşen dosya ve klasör satırlarını inceleyin. Ad sorgusu klasörleri de süzer; eşleşen alt klasör açılana kadar içindeki dosyalar dâhil edilmez.
5. **Sayfa X / Y** görünüyorsa **Önceki** veya **İleri** kullanın. Web isteği sayfa başına 100 satır ister; API, 10–500 arası sayfa boyutlarını kabul eder.
6. Başka klasörü aramak için sorguyu koruyarak oraya gidin. Klasör geçişi q değerini korur, yeni doğrudan alt öğelerde yeniden çalıştırır ve sayfalamayı sıfırlar.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Eşleşen her dosya adını geçerli gezinti yolu ve sayfa denetimleriyle karşılaştırmak için dosya.dev Dosyalar sonuçları." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Geçerli gezinti yolunu ve dönen her dosya adını kontrol edin; görünen alt klasörler gezinme seçeneğidir, alt dosyaların yinelemeli eşleşmesi değildir. <a href="/screenshots/search-files-results-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sonuçta adı sorguyu içeren, klasör kimliği mevcut konumla birebir eşleşen, listelenmiş ve silinmemiş dosya satırları vardır. Kendi kilidi `full_lock` olan öğe kısıtlı satır olarak görünebilir; dosya verisini açmadan kilidini açın. Çalışma alanı kökünde aynı kural kök dosyalarına uygulanır. Arama; belge metnini, ses etiketlerini, yorumları veya diğer üstveriyi incelemez.

İşlem salt okunurdur. Dosyalar sayfası iznine, klasör kapsam sınırına, gizli dosya kurallarına ve tam kilit görünürlüğüne uyar; sorguyu temizlemek üyenin erişimi dışındaki içeriği açığa çıkaramaz.

## Sorun giderme

- **Alt klasördeki eşleşme yok.** Alt klasörü açıp korunan sorguyu orada çalıştırın; mevcut klasör araması bilerek alt klasörleri taramaz.
- **Eşleşen dosyaların yanında klasörler var.** Ad sorgusu hem dosya hem klasör satırlarını süzer. Eşleşen klasör gezinme seçeneğidir; içindeki dosyaların da eşleştiği anlamına gelmez.
- **Aramanızla eşleşen dosya yok** görünüyorsa noktalama işaretlerini kaldırın veya ad parçasını kısaltıp gecikmeyi bekleyin.
- **Bu klasör yüklenemedi** görünüyorsa altındaki özel hatayı okuyup **Yeniden dene** seçin. Erişim değiştiyse atanmış kapsamınızdaki klasöre dönün.

## İlgili kılavuzlar

- [Dosyalarda arayın](/files/search-files)
- [Dosyaları düzenleyin](/files/organize-files)
