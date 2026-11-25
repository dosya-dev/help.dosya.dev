---
{
  "articleId": "hc-restore-deleted",
  "locale": "tr",
  "revision": 3,
  "title": "Silinen dosya ve klasörleri geri yükleyin",
  "summary": "Silindi bölümünde öğeyi bulup çalışma alanınıza geri yükleyin. Klasör kurtarmayı ve saklama süresi sınırlarını öğrenin.",
  "category": "files",
  "articleSlug": "restore-deleted",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-10 tarihinde gerçek web uygulamasında, yalıtılmış yerel API ile dosya kurtarma doğrulandı. Görseller Silindi menüsünü ve geri yüklenen dosyayı gösterir. Klasör kurtarma ve saklama ayrıntıları güncel ürün davranışıyla kontrol edildi. Üretim akışı denenmedi.",
  "related": [
    "hc-version-history",
    "hc-upload-files"
  ],
  "keywords": [
    "geri yükle",
    "silinenler",
    "çöp kutusu",
    "kurtar",
    "klasör",
    "saklama süresi"
  ],
  "sourceRevision": 1,
  "sourceHash": "c71323d5dd5e2ce960e38228fd2829066e9a296027e0037d26aa1e88030389a2"
}
---
**Dosyalar** bölümünü açıp dosya kenar çubuğundan **Silindi** seçin. Öğenin üç noktalı menüsünde **Geri yükle** seçin. Dosya silinen bir klasördeyse önce o klasörü geri yükleyin.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp öğenin silindiği çalışma alanını seçin.
- Rolünüzün öğeyi geri yükleme izni olmalı. dosya.dev bu işlemde de kendi dosyalarınızı veya başkalarının dosyalarını silme iznini kullanır. İkisi de yoksa **Silindi** görünmeyebilir.
- Öğe hâlâ Silindi bölümünde bulunmalı. Kalıcı olarak kaldırılan dosyalar bu yolla kurtarılamaz.
- Gecikmeden geri yükleyin. Çöp kutusunda saklama süresi çalışma alanı sahibinin planına bağlıdır: ücretsiz planda 7 gün, ücretli planlarda 30 gün.

## Adımlar: bir dosyayı geri yükleyin

1. Uygulama gezinmesinden **Dosyalar** açın.
2. Dosya kenar çubuğunda **Silindi** seçin. Çubuk daraltılmışsa etiketleri göstermek için **Genişlet** kullanın. Bu görünüme [Dosyalar → Silindi](https://app.dosya.dev/files?filter=deleted) yolundan da ulaşabilirsiniz.
3. Dosyayı adıyla bulun. Bir klasörle birlikte silindiyse önce klasörü bulun. Silinen klasörü açıp içindeki kalan silinmiş öğeleri görebilirsiniz.
4. Dosyanın üç noktalı menüsünde **Geri yükle** seçin. Bağlam menüsü destekleyen cihazlarda dosyaya sağ tıklayıp **Geri yükle** seçeneğini de kullanabilirsiniz. Silinen dosyaya yalnızca tıklamak onu seçer, geri yüklemez.
5. **Geri yüklendi** mesajını bekleyin. Liste yenilenince dosya Silindi’den çıkar.
6. **Tümü** bölümüne dönüp dosyanın asıl klasörünü açın ve dosyanın bulunduğunu kontrol edin. Amaçladığınız öğe olduğunu doğrulamak için açın veya indirin.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-restore-2026-10-10.webp">
    <img src="/screenshots/deleted-restore-2026-10-10.webp" alt="Silinen dosyanın menüsü açık olan Silindi görünümü. 1 kenar çubuğundaki Silindi’yi, 2 Kalıcı olarak sil üzerindeki Geri yükle’yi gösterir." width="1440" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Dosya kenar çubuğunda Silindi’yi açın. <strong>2.</strong> Öğenin menüsünde Geri yükle’yi seçin. <a href="/screenshots/deleted-restore-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/restored-file-2026-10-10.webp">
    <img src="/screenshots/restored-file-2026-10-10.webp" alt="Geri yükleme sonrası Dosyalar görünümü. 1, diğer dosyalar arasındaki restore-example.txt dosyasını vurgular." width="1140" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Geri yüklenen dosya yeniden Dosyalar bölümünde kullanılabilir. <a href="/screenshots/restored-file-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Klasör veya birden fazla öğe geri yükleyin

Klasörü kurtarmak için bütün olarak silinen klasörü bulun. Üç noktalı menüsünde **Geri yükle** seçin. Klasör ve onunla birlikte Silindi’ye taşınmış kalan dosya ve alt klasörler geri gelir. Üst klasörüyle birlikte silinen iç içe bir klasörde ayrı **Geri yükle** işlemi yoktur. Üst klasörü geri yükleyin.

Klasörün asıl üst klasörü yoksa çalışma alanının en üst düzeyine döner. **Geri yüklendi** mesajı bunu belirtir. Hedefte aynı adı taşıyan mevcut klasör varsa dosya.dev numaralı ek içeren ad gibi kullanılabilir bir ad seçer. Geri yüklenen adı mesajdan kontrol edin.

Birden fazla öğeyi geri yüklemek için Silindi’de kutularını işaretleyin. Seçim sayısını kontrol edip seçim araç çubuğunda **Geri yükle** kullanın. Sonuç mesajını okuyun. Toplu işlem bazı öğeleri geri yüklerken diğerleri için hata bildirebilir. Üst klasörü hâlâ silinmiş bir dosyayı yeniden denemeden önce klasörünü geri yükleyin.

## Beklenen sonuç

Geri yüklenen dosya aynı adla asıl klasöründe yeniden kullanılabilir. Klasör ise o silme işlemiyle ilişkilendirilmiş kalan öğelerle, yukarıda açıklanan hedefe ve ada döner. Klasörü silmeden önce ayrı sildiğiniz dosyalar, ayrı ayrı geri yükleyene kadar Silindi’de kalır.

## Sınırlamalar

- **Kalıcı olarak sil** geri alınamaz. Kalıcı olarak kaldırılan dosyalar Silindi üzerinden kurtarılamaz.
- Silinen dosyalar kalıcı olarak kaldırılana kadar depolama alanından sayılır. Geri yüklemek toplam kullanıma ikinci kopya eklemez.
- İçindeki bazı dosyaların saklama süresi dolmuş olsa bile silinen klasör görünebilir. Geri yüklemek, kalıcı olarak kaldırılmış dosyaları kurtarmaz.

## Sorun giderme

**Uygulama önce klasörü geri yüklemenizi söylüyor.** Dosyanın bulunduğu klasör hâlâ Silindi’dedir. Üst klasörü bulup geri yükleyin. Dosyanın onunla birlikte dönüp dönmediğini kontrol edin. Dosya ayrı silinmişse ardından onu da geri yükleyin.

**İç içe klasörün menüsünde Geri yükle yok.** Başta bütün olarak silinen klasöre dönün. Üst klasörüyle birlikte silinen klasör onun üzerinden geri yüklenir. Orada da Geri yükle yoksa çalışma alanı sahibinden izinlerinizi kontrol etmesini isteyin.

**Dosya Silindi’de yok.** Çalışma alanını kontrol edip aramayı temizleyin. Silinen üst klasörünün içine bakın. Saklama süresi veya kalıcı silme nedeniyle kaldırılmış olabilir. Öğeyi kurtarırken **Kalıcı olarak sil** kullanmayın.

**Geri yüklenemedi. Yeniden deneyin.** mesajı sürerse çalışma alanı adı, yaklaşık silme zamanı ve tam hatayla [özel destek kanalına](https://app.dosya.dev/support) başvurun. Herkese açık sorularda özel dosya ve hesap ayrıntıları paylaşmayın.

## Sık sorulan sorular

### Çöp kutusunda saklama süresi geçince dosyayı geri yükleyebilir miyim?

Geri yükleme, yalnızca silinen dosya hâlâ mevcutken kullanılabilir. Planın saklama süresi sonrasında otomatik kaldırma uygulanır. Bu süreyi aşan kurtarmaya güvenmeyin. Yayımlanan süreler için [adil kullanım ve saklama ilkesine](https://dosya.dev/fair-use/) bakın.

### Klasörü geri yüklemek geçmişte içindeki her şeyi geri getirir mi?

Klasörle birlikte silinen kalan öğeler geri yüklenir. Daha önce silinen öğeler ve kalıcı olarak kaldırılmış dosyalar otomatik dönmez.

### Hâlâ Dosyalar’da bulunan dosyanın eski kopyasını nasıl kurtarırım?

[Sürüm geçmişini](/files/version-history) kullanın. Silindi, silinen öğeyi geri yükler. Sürüm geçmişi mevcut dosyanın önceki kayıtlı sürümünü seçer.

## İlgili kılavuzlar

- [Sürüm geçmişini kullanma ve önceki sürümü geri yükleme](/files/version-history)
- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Mevcut silinmiş dosya eğitimini izleyin](https://dosya.dev/tutorials/restore-a-deleted-file/)
