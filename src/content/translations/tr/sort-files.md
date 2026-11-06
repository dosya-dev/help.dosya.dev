---
{
  "articleId": "hc-sort-files",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyaları ada, boyuta veya tarihe göre sıralayın",
  "summary": "Dosyalar’ı altı araç çubuğu seçeneği veya görünen sütunla sıralayın. İlk tıklama yönünü anlayın; kayıtlı dosyaları değiştirmeden sırayı doğrulayın.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts ve apps/web/src/lib/file-columns.tsx ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya sıralama",
    "arama, sıralama ve görünümler",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
Sıralamak, etkin normal Dosyalar görünümünün sonuç sırasını değiştirir. Kayıtlı öğeleri yeniden adlandırmaz, taşımaz veya yazmaz. Normal klasör, Silindi ve grup görünümlerinde altı araç çubuğu seçeneği vardır. Liste, görünen desteklenmiş her sütunla sıralanabilir. Fotoğraf kitaplığı kendi durum ve seçeneklerini kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Dosyalar’ı açma, alan/yön seçme, ilk/son satırları kontrol etme ve sırayı doğrulamanın açık/koyu akış haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, etkin Dosyalar görünümünü sıralamak için araç çubuğu ve tablo başlığı yollarını gösterir. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Hazır sıralamalar.** Fotoğraf kitaplığı dışında araç çubuğunda **En yeni**, **En eski**, **Ad A-Z**, **Ad Z-A**, **En büyük** ve **En küçük** vardır. Varsayılan, en yeni oluşturulanın önce gelmesidir.

## Adımlar

1. **Dosyalar** bölümünü açıp sıralanacak normal klasöre, Silindi görünümüne veya gruba girin. Yalnızca eşleşenler sıralanacaksa önce arama uygulayın.
2. Arama yanındaki menüden altı hazır seçenekten birini seçin. Tercih yalnızca mevcut sayfa durumundadır. Yenilemek veya URL’yi paylaşmak normal görünümü **En yeni** yapar.
3. Başka alan için listeye geçin. **Sütunlar** seçip sütunu açın. Tür, Uzantı, Sürüm, Yükleyen, Bölge, Kaynak, Paylaşımlar ve Yorumlar desteklenir.
4. Başlığa bir kez tıklayın. Metinler artan sırayla; boyut, tarih, sürüm numarası, paylaşım ve yorum sayıları azalan sırayla başlar.
5. Aynı başlığı yeniden seçip yönü ters çevirin. Etkin başlık yanındaki ok yönü gösterir. Araç çubuğu **Yükleyen ↑** gibi oluşturulmuş etiket gösterir.
6. İlk/son satırları kontrol edin. Klasörler üstte sabit kaldığı için klasör ve dosyaları kendi bölümlerinde karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Tek PDF üzerinde En yeni sıralama menüsü ve Oluşturulma tarihi sütunu görünen roadmap dosya araması." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Bu Dosyalar görünümü, mevcut sonuç kümesi için araç çubuğu sıralamasını ve sıralanabilir Oluşturulma tarihi sütununu gösterir. <a href="/screenshots/search-files-results-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Özel tarih etiketleri.** Silindi bölümünde normal **Değiştirilme tarihi** sütunu **Silindi** adıyla silinme zamanını kullanır. Fotoğraf kitaplıkları **Çekim tarihi** için önce çekilme, sonra kaynak oluşturulma, sonra yükleme zamanına bakar. Kitaplık düzeninin ayrı sıralama seçenekleri ve yükleme durumu vardır; yukarıdaki altı hazır seçenek onu anlatmaz.

## Beklenen sonuç

Etkin ok veya sıralama etiketi alanı ve yönü belirtir. Her klasör/dosya bölümünün satırları o sırayı izler. Listeyi sıralamak üstveri veya baytları değiştirmez.

## İlgili kılavuzlar

- [Dosyalar listesini aramayla daraltın](/files/search-files)
- [Dosyaları kalıcı bir düzende düzenleyin](/files/organize-files)
