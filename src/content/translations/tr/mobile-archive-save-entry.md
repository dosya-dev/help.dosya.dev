---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde arşivden tek kayıt kaydedin",
  "summary": "Desteklenen arşiv kaydını dosya.dev mobil uygulamasında kaydedin. İzinli hedefi, 4 GiB sınırını, ad çakışmalarını, izinleri ve kotayı inceleyin.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts ve apps/api/src/pages/api/files/[id]/archive/save.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobil arşiv kaydı kaydet",
    "mobil dosya araçları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
dosya.dev mobil uygulaması, kayıtlı ZIP, ISO veya IMG’den bir kaydı yeni bulut dosyası olarak saklayabilir. Arşiv değişmez. Çıkarılan dosya, hedef çalışma alanında depolama alanı kullanır.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Arşiv kaydını, kaydetme seçimini, hedef seçimini, sonuç doğrulamasını ve yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Akışta mobilde arşiv açılır. Tek kayıt ve hedef seçilip kaydedilir. Ardından sonuç yeniden açılır. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Uygunluk ve erişim**

Kayıt STORE veya DEFLATE kullanmalı, şifreli olmamalıdır. Sıkıştırılmamış boyutu 4 GiB’yi aşamaz. Hedefte yükleme izni gerekir. Kaynak arşivin baytlarına önizleme kontrolünden erişilebilmelidir. Uç nokta ayrıca indirme izni istemese bile engellenmiş veya salt görüntüleme modundaki kaynak, çıkarmayı önleyebilir.

## Adımlar

1. dosya.dev mobil uygulamasında arşivi açıp dosya kaydına gidin. Parolayla kilitli satır **Bu öğe parolayla kilitli ve açılamıyor.**, desteklenmeyen sıkıştırma **Bu öğede uygulamanın açamadığı bir sıkıştırma yöntemi kullanılıyor.** gösterir.
2. **dosya.dev'e kaydet: _filename_** satır işlemini açın. Hedef ekranı **Hedef seç** başlığını ve **arşiv içinden _filename_ kaydediliyor** bilgisini gösterir.
3. Yükleme yapabildiğiniz klasörü seçin. Tam kilitli hedef, atanmış kök sınırı, eksik yükleme izni, dosya boyutu ilkesi veya yetersiz yer kaydetmeyi reddedebilir.
4. **Buraya kaydet** seçeneğini seçip **_name_ dosya.dev'e kaydedildi** mesajını bekleyin. Ad çakışmasında mevcut dosyanın üzerine yazmak yerine güvenli sayısal ek verilir.
5. Hedefte yeni dosyayı açıp adını ve bayt boyutunu arşiv kaydıyla karşılaştırın.


**Hatalar ve kurtarma**

API **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** veya **Could not write the extracted file to storage** döndürebilir. Bildirilen hedef, erişim, kota veya arşiv sorununu düzeltip yeniden deneyin.

Klasör kaydetme, birden çok kaydı içeren farklı bir işlemdir. En fazla 500 uygun dosyayı kapsar. İptal veya sonraki hata, önceden kaydedilenleri yerinde bırakabilir. Tek kayıt hatası kullanılabilir hedef kaydı oluşturmamalıdır. Çıkarılan dosyayı sonradan silmek arşivdeki kaynağını kaldırmaz.

## Beklenen sonuç

Uygun kayıt, seçili klasöre ayrı dosya.dev dosyası olarak akışla yazılır. Gerekirse çakışmaya karşı güvenli ad alır. Kaynak arşiv değişmez.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Yinelenen dosyaları inceleme](/files/review-duplicates)
