---
{
  "articleId": "hc-clear-file-filters",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyaları gizleyen filtreleri temizleyin",
  "summary": "Arama metnini, kenar çubuğu filtrelerini, grup görünümünü ve harita tarih/klasör filtrelerini temizleyin. İstediğiniz dosya.dev listesini web üzerinde yeniden görün.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx ve apps/web/src/components/map-filter-panel.tsx yerel kaynaklarından doğrulandı. Üretim ortamındaki filtre durumu değiştirilmedi.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "dosya filtrelerini temizleme",
    "arama sıralama ve görünümler",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
Web Dosyalar sayfasında sorgu, klasör, kenar çubuğu filtresi ve grup durumları bağımsızdır. Tek bir tümünü temizle düğmesi yoktur. Hâlâ ihtiyaç duyduğunuz kapsamı koruyarak öğeyi gizleyen durumu kaldırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Aramayı temizlemeyi, kenar çubuğunda Tümü seçimini, klasör gezinmesini, sayfa sıfırlamasını ve ayrı Harita Temizle kontrolünü gösteren dosya filtresi akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Her daraltıcı kontrolü ayrı kaldırın. Dosyanın eksik olduğunu varsaymadan önce mevcut klasörü ve URL durumunu karşılaştırın. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Önce gezinti yolunu denetleyin. Yanlış klasör açıksa gereken gezinti yolu öğesini veya **Ana klasör** seçin. Klasör gezinmesi mevcut arama metnini ve tür filtresini korur. Bu yüzden kalan denetimlere devam edin.
2. **Dosyalarda ara…** alanını temizleyin. Sayfa boş sorguyu uygulamadan önce 300 milisaniye bekler. Sayfalamayı otomatik olarak 1. sayfaya döndürür.
3. Kenar çubuğunda **Tümü** seçerek **Belgeler**, **Videolar**, **Görseller**, **Paylaşılanlar**, **Silindi** veya **Gizli** görünümünden çıkın ve etkin grup görünümünü kapatın. **Tümü** mevcut klasörü ve metin sorgusunu korur. **Silindi** görünümüne girmek veya ondan çıkmak ise görünümün köküne döndürür. Çöpteki klasör kimliklerinin anlamı farklıdır.
4. URL adresinde istenmeyen q, filter veya group değeri kalmadığını doğrulayın. Klasör ayrı temsil edilir. İstediğiniz kapsama göre koruyun veya temizleyin.
5. Sunumu değiştirmek istemiyorsanız düzeni, kutucuk boyutunu, sütunları veya sıralamayı sıfırlamayın. Bunlar filtre değil görünüm tercihleridir.
6. Gizlenen öğe **Harita** üzerindeyse oradaki **Temizle** düğmesini kullanın. Harita **Temizle** kontrolü seçilen klasörü, **Başlangıç** ve **Bitiş** değerlerini kaldırır. **Yaklaşık konumları göster** değişmez.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Sonuç filtrelerini kaldırmak için kullanılan arama alanını, mevcut sonuç listesini ve kontrolleri gösteren dosya.dev Dosyalar arama sonucu örneği." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Bu sonuç alanında dosya adı sorgusunu temizleyin. Başka kenar çubuğu veya klasör kapsamı hâlâ geçerliyse **Tümü** ve gezinti yolunu kullanın. <a href="/screenshots/search-files-results-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Dosyalar listesi etkin sorgu, grup veya kenar çubuğu filtresi olmadan seçilen klasöre döner. Sorgu, filtre ve klasör geçişleri sayfalamayı sıfırlar. İlk sonuç sayfası gösterilir. Kontrolleri temizlemek salt okunur işlemdir. Silinen dosyaları geri yüklemez, kilitli dosyaları açmaz veya üyenin atanan klasör ağacı dışındaki öğeleri göstermez.

## Sorun giderme

- **Tümü seçildikten sonra dosyalar hâlâ eksik.** **Dosyalarda ara…** alanını boşaltın. Gezinti yolunu doğrulayın. Öğenin silinmiş, gizli veya tam kilitli olup olmadığını denetleyin.
- **Arama açıkken klasörler görünüyor.** Bu normaldir. Dosya adı sorgusu doğrudan dosya satırlarını filtreler. Klasör satırları bağımsız yüklenir.
- **Sonuçta Aramanızla eşleşen dosya yok yazıyor.** Dosya adı sorgusunu temizleyin veya değiştirin. Sorun yüklemeyse **Bu klasör yüklenemedi** altında **Yeniden dene** kullanın.
- **Temizle sonrasında harita işaretçisi hâlâ gizli.** Öğede yalnız yükleme kaynağı koordinatı varsa **Yaklaşık konumları göster** seçeneğini açın.

## İlgili kılavuzlar

- [Dosyaları arayın](/files/search-files)
- [Dosyaları düzenleyin](/files/organize-files)