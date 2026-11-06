---
{
  "articleId": "hc-search-file-type",
  "locale": "tr",
  "revision": 1,
  "title": "Arama sonuçlarını dosya türüne göre filtreleyin",
  "summary": "Fotoğraflar, Videolar veya Belgeler ile erişilebilir klasörlerde desteklenen dosya uzantılarını arayın. Web’de tüm eşleşmeleri yükleyip doğrulayın.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx ve apps/api/src/lib/library/kinds.ts üzerinden yerel olarak incelendi. Üretim kitaplığı sonuçları istenmedi.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya türüne göre arama",
    "arama, sıralama ve görünümler",
    "dosya.dev yardımı",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
Kenar çubuğundaki **Görseller**, **Videolar** ve **Belgeler** seçenekleri, çalışma alanının erişilebilir tüm klasörlerini kapsayan web kitaplıklarını açar. Yalnızca gezinti yolundaki klasörü daraltmaz, dosya içeriğini incelemez veya MIME verisinden tür çıkarmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Görseller, Videolar ve Belgeler seçimlerini, ad aramasını, tarihe göre sıralamayı ve 60 öğe yüklemeyi gösteren dosya türü kitaplık akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uzantıya dayalı kitaplık seçip o türdeki adları arayın. Toplam sayı, erişilebilir tüm eşleşmelerin yüklendiğini doğrulayana kadar yüklemeye devam edin. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Desteklenen uzantılar

- **Görseller**: .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif ve .tiff.
- **Videolar**: .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg ve .wmv.
- **Belgeler**: .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp ve .epub.

Uzantısı bu listelerde bulunmayan dosya, üç kitaplıktan hiçbirine girmez.

## Adımlar

1. Web **Dosyalar** sayfasında kenar çubuğundan **Görseller**, **Videolar** veya **Belgeler** seçin. Rolünüz dosya sayfasına erişime izin vermelidir. Klasörle kısıtlı üyeler yalnızca atanan alt ağaçtan sonuç alır.
2. İlgili alanı kullanın: **Fotoğraflarda ara…**, **Videolarda ara…** veya **Belgelerde ara…**. Arama, 300 milisaniye bekledikten sonra büyük/küçük harf ayırmadan dosya adında geçen metni karşılaştırır. % ve _ gerçek karakter sayılır.
3. Tarih sırası seçin. Fotoğraflarda **Çekim tarihi · en yeni**, **Çekim tarihi · en eski** ve **Yüklenme tarihi · en yeni** vardır. Video ve belgelerde ilk iki etiket **Oluşturulma tarihi** kullanır.
4. Ay gruplarını ve toplamı inceleyin. İlk istekte en fazla 60 öğe yüklenir.
5. Başka eşleşmeler varsa **N öğe daha yükle** seçin. En fazla 60 ek öğe yüklenir. Tamamlanınca **Tümü gösterildi: N fotoğraf.**, **Tümü gösterildi: N video.** veya **Tümü gösterildi: N belge.** görünür.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Uzantıya dayalı Fotoğraflar, Videolar veya Belgeler kitaplığına girdikten sonra adları ve sayıları kontrol etmek için dosya.dev sonuç listesi örneği." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Seçili tür kitaplığından öğe açmadan önce adları ve yüklenen/toplam sayısını doğrulayın. <a href="/screenshots/search-files-results-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Her sonuç satırı seçili türün uzantılarından birine sahiptir ve üyenin erişebildiği kapsamdadır. Silinen dosyalar dâhil edilmez. Dosya gizleme izni olmayan üyeler gizli dosyaları veya gizli klasörlerin alt öğelerini almaz; gizli öğeleri yönetebilenler bunları görebilir. Dosyanın kendi kilidi, kısıtlı öğe olarak görünür kalabilir. Tam kilitli klasörün alt öğeleri, üyede süresi dolmamış klasör kilit açma belirteci olana kadar kitaplıkta görünmez. Sorgu yalnızca dosya adını arar; belgenin içindeki metnin eşleşmesi belgeyi sonuçlara getirmez.

**Tümü** seçmek kitaplıktan çıkarıp URL’deki klasöre döndürür. Seçili tür ve sorgu salt okunurdur; dosyaları dönüştürmez, taşımaz veya yeniden etiketlemez.

## Sorun giderme

- **Kitaplık eşleşme bulamıyor.** Dosya adının daha kısa bölümünü deneyin veya alanı temizleyin.
- **Bilinen biçim görünmüyor.** Son uzantıyı yukarıdaki listelerle karşılaştırın. Desteklenmeyen uzantılar bilerek bu kitaplıkların dışındadır.
- **Toplamın yalnızca bir bölümü görünüyor.** Son sayı mesajına kadar **N öğe daha yükle** kullanın.
- **Sayfada Yüklenemedi: fotoğraf, Yüklenemedi: video veya Yüklenemedi: belge yazıyor.** Gösterilen hatayı okuyup **Yeniden dene** seçin.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Dosyaları düzenleyin](/files/organize-files)
