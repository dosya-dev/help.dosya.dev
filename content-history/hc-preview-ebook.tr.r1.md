---
{
  "articleId": "hc-preview-ebook",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev üzerinde EPUB veya e-kitap önizleyin",
  "summary": "Desteklenen kitapları webde okuyun. İçindekiler, arama, yer imleri, temalar ve yerel ilerlemeyi kullanın. Kitap açılmadığında sorunu giderin.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts, apps/web/src/lib/helpers.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "e-kitap önizleme",
    "belge ve veri önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
Web okuyucusu EPUB, MOBI, AZW3, FB2 ve CBZ dosyalarını uygulamadaki kitap motoruyla açar. Sayfa gezinmesi, içindekiler, arama, yer imleri, okuma temaları ve metin boyutu denetimleri sunar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="E-kitap önizleme akışı: desteklenen kitabı açın, bölüm ve konum yüzdesine bakın, yerel yer imi ekleyin, aynı tarayıcının kayıtlı konumdan devam ettiğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>E-kitap önizleme akışı: desteklenen kitabı açın, bölüm ve konum yüzdesine bakın, yerel yer imi ekleyin, aynı tarayıcının kayıtlı konumdan devam ettiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Konum satırı mevcut bölüm ve yüzdeyi gösterir. Sayfa değişirken konum kayıtları kısa gecikmeyle birleştirilir. Yer imleri ve ilerleme o dosya için bu tarayıcıda saklanır. Başka tarayıcıya veya mobil uygulamaya senkronize edilmez.

## Adımlar

1. Web Dosyalar görüntüleyicisinden desteklenen kitabı açıp ilk okunabilir konumu bekleyin.
2. Bilinen bölüme gitmek için **İçindekiler**, **Önceki sayfa** veya **Sonraki sayfa** kullanın.
3. E-kitap önizlemesinde konum satırındaki bölüm başlığını ve yüzdeyi doğrulayın.
4. Gerektikçe **Kitapta ara**, okuma teması veya küçük/büyük metin denetimlerini kullanın.
5. **Sayfayı yer imlerine ekle** seçip kalıcı yerel işaretini **Yer imleri** içinde doğrulayın.
6. Aynı tarayıcıda aynı kitabı kapatıp açın. Kayıtlı konumun yakınından devam ettiğini doğrulayın.

Okuyucu bir arama oturumunda en fazla 200 birikmiş eşleşme tutar. Ham dosya isteği başarısızsa mesaj **Could not download the book (_status_)** içerir. Okuyucu hatasında **Bu kitap açılamadı.** görünebilir. Başka okuyucuda sınamak için özgün dosyayı indirin. Tarayıcı depolamasını temizlemek bu cihazdaki ilerleme ve yer imlerini de siler.

## Beklenen sonuç

Kitap, gezinme denetimleri ve okuma yüzdesiyle açılır. Aynı tarayıcı kayıtlı konumdan devam eder. İndirme veya ayrıştırma hatası boş okuyucu yerine hata üretir.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Arşivi inceleyin](/files/archive-preview)
