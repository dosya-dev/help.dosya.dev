---
{
  "articleId": "hc-activity-filter-category",
  "locale": "tr",
  "revision": 1,
  "title": "Etkinliği kategoriye göre filtreleyin",
  "summary": "Bir veya daha fazla etkinlik kategorisi seçin. Her grubun olaylarını öğrenin. Değişiklikten sonra eşleşme toplamıyla ilk sayfaya dönüldüğünü doğrulayın.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts ve apps/api/src/pages/api/activity.*.unit.test.ts üzerinden yerel tarayıcı etkinlik arayüzü, ortak etkinlik kataloğu, API filtre ve sayfalama uygulaması, izin denetimleri ve etkinlik testleri incelendi. Canlı ortamda doğrulama yapılmadı.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "denetim günlüğünü kategoriye göre filtreleme",
    "çalışma alanı denetim kategorileri",
    "dosya etkinliği olayları",
    "dosya.dev etkinlik kategorisi"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Çalışma alanının ilgili bölümünü biliyor ancak tam olay adını bilmiyorsanız **Kategori** filtresini kullanın. Tarayıcı uygulaması birden fazla kategoriyi birlikte gösterebilir. Bu seçimi **Üye** veya **İşlem** ile birleştirebilirsiniz.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="dosya.dev etkinlik günlüğünü kategoriyle daraltma, filtreli toplamı kontrol etme ve ilk sonuç sayfasına dönme için dört aşamalı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>**Tüm kategoriler** menüsünü açmaktan yenilenen olay listesini ve sayfa numarasını kontrol etmeye kadar kategori akışı. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kategori seçenekleri neleri kapsar?

Güncel **Kategori** menüsünde altı grup vardır:

- **Dosyalar**; yükleme, indirme, sürüm, dosya silme ve kurtarma, yeniden adlandırma, taşıma, kopyalama, kilitleme ve görünürlük değişikliklerini kapsar.
- **Klasörler**; klasör oluşturma, yeniden adlandırma, taşıma ve silmeyi gruplar.
- **Paylaşım**; dosya veya klasör paylaşımı, geçersiz kılınan bağlantılar ve dosya isteği oluşturma, yükleme veya geçersiz kılmayı içerir.
- **Üyeler**; davetleri, katılmayı, kaldırılmayı, ayrılmayı, geçersiz davetleri, sahiplik devrini, rol ve klasör erişimi değişikliklerini içerir.
- **Çalışma alanı**; çalışma alanı oluşturma veya güncelleme, ayar değişiklikleri ve rol güncelleme veya silme işlemlerini kapsar.
- **Yorumlar**; akışı eklenen ve silinen yorumlarla sınırlar.

Bu gruplar, dosya.dev etkinlik kataloğundaki işlem kimliklerini kapsar. İşlem kimliği henüz bir gruba atanmamış yeni olay filtresiz akışta görünebilir. Kategori seçildiğinde ise döndürülmez.

Sayfa için **Etkinlik günlüğünü görüntüle** izni gerekir. Tek klasörle sınırlı üye, rolünde bu izin olsa bile tüm çalışma alanını kapsayan günlüğü açamaz. Yol abonelik düzeyini kontrol etmez. Erişimi üyelik kapsamı ve rol izinleri belirler. Kategori filtresi yalnızca denetim kayıtlarını okur. Çalışma alanı öğelerini değiştiremez, geri alamaz veya silemez.

## Adımlar

1. Tarayıcı uygulamasında inceleyeceğiniz etkin çalışma alanını seçin.
2. **Genel bakış** sayfasında **Etkinlik** kartını bulup **Tümü** seçeneğini seçin. Alternatif olarak üst arama alanına `Activity` yazıp **Etkinlik** sonucunu açın.
3. Başlığın **Etkinlik günlüğü** olduğunu doğrulayıp altındaki toplamı not edin.
4. Filtresiz değeri **Tüm kategoriler** olan **Kategori** menüsünü açın.
5. Bir veya daha fazla kategori adını işaretleyin. Her işaretleme hemen yeni sonuç ister. Ayrı Uygula düğmesi yoktur.
6. Sayıyı tekrar okuyun. Kategori değişince dosya.dev **(filtrelenmiş)** ekler ve sayfalamayı **Page 1** konumuna döndürür.
7. Gerekirse **Üye** veya **İşlem** koşulları ekleyin. Kategorilerden herhangi biri eşleşebilir. Diğer menülerdeki filtre koşulları da sağlanmalıdır. Örneğin **Dosyalar** ve Ada üyesi seçimi, Ada'ya atfedilen dosya kategorisi olaylarını gösterir.

Kategori seçimi değişince mevcut **İşlem** seçimlerinin tümü temizlenir. Kullanılabilir işlem listesi seçilen gruplardan yeniden oluşturulur. İki menüyü de kullanacaksanız önce kategorileri seçin.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="En yeni çalışma alanı olaylarının üzerinde Kategori, Üye ve İşlem menüleri ve sayfa denetimleriyle dosya.dev tarayıcı Etkinlik günlüğü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Tarayıcı günlüğünde **Tüm kategoriler** diğer filtrelerin yanındadır. Eşleşen toplam 30 satırlık sayfaların üzerinde gösterilir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Başlıkta tüm filtreleri birlikte sağlayan olay sayısı ve ardından **(filtrelenmiş)** görünür. Satırlar en yeniden en eskiye sıralı kalır. 30 satırdan uzun sonuçta **Page 1 of N** ve önceki/sonraki denetimleri gösterilir.

## Sonuç yanlış görünüyorsa

**Kategori hiç satır döndürmüyor.** **Etkinlik bulunamadı** ve **Filtreleri değiştirmeyi deneyin** görünür. **Üye** veya **İşlem** koşulunu kaldırın. Menüleri `All` yapmak için **Filtreleri temizle** seçeneğini kullanın.

**Kategori seçince gereken işlem kayboldu.** **Kategori** menüsünü açıp işlemin grubunu ekleyin. Ya da tüm kategori işaretlerini kaldırın. Böylece **İşlem**, katalogdaki her türü sunar.

**Etkinlik açılamıyor.** İzin kontrolünde **Bu sayfaya erişiminiz yok.** görünür. Sahipten veya yöneticiden **Etkinlik günlüğünü görüntüle** izni isteyin. Klasörle sınırlı erişim bu ekrandan genişletilemez.

**Sıfır olay yerine istek hatası dönüyor.** Hata kartında **Etkinlik günlüğü yüklenemedi** ve **Yeniden dene** bulunur. Bağlantıyı kontrol edip yeniden deneyin. Başarılı boş sorguda ayrı **Etkinlik bulunamadı** durumu kullanılır.

## İlgili rehberler

- [Olay alanlarını ve gizlilik sınırlarını okuma](/workspaces/activity)
- [Rol izinlerini anlama](/workspaces/roles)
- [Günlüğü belirli işlemlerle daraltma](/workspaces/activity-filter-action)
- [Seçilen üyelerin olaylarını inceleme](/workspaces/activity-filter-member)
