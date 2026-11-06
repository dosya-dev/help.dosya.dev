---
{
  "articleId": "hc-activity-filter-action",
  "locale": "tr",
  "revision": 1,
  "title": "Etkinliği işleme göre filtreleyin",
  "summary": "Çalışma alanı olay türlerini seçip diğer etkinlik filtreleriyle birleştirin. Sayfalama başa dönerken yalnızca eşleşen işlemlerin kaldığını doğrulayın.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel tarayıcı filtre bileşenleri, üretilen işlem sözlüğü, API sorgu oluşturma, sayfalama ilkesi ve apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts ve apps/web/src/pages/activity.test.tsx içindeki izin/yanıt testleri incelendi. Canlı ortamda doğrulama yapılmadı.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "denetim günlüğünü işleme göre filtreleme",
    "çalışma alanı olay türü",
    "dosya indirme denetim olayı",
    "dosya.dev işlem geçmişi"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
İndirme, kalıcı silme, daveti geçersiz kılma veya çalışma alanı ayarı değiştirme gibi belirli işlemleri ayırmak için **İşlem** filtresini kullanın. Seçim salt okunurdur. Satırda kaydedilen işlemi geri alamaz.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="İşlem türlerini seçme, ilk sayfaya dönme ve kalan her olayın eşleştiğini kontrol etme için dört aşamalı dosya.dev akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Belirli olay türünün kayıtları değiştirmeden denetim akışını nasıl daralttığını gösteren işlem filtresi adımları. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kullanılabilir işlem etiketleri

**Kategori** değeri **Tüm kategoriler** olduğunda tarayıcı şu işlemleri filtrelemeye sunar:

- Dosyalar: **Dosya yüklendi**, **Sürüm yüklendi**, **Dosya indirildi**, **Dosya silindi**, **Kalıcı olarak silindi**, **Dosya geri yüklendi**, **Dosya adı değişti**, **Dosya taşındı**, **Dosya kopyalandı**, **Dosya kilitlendi** ve **Dosya gizlendi**.
- Klasörler: **Klasör oluşturuldu.**, **Klasör adı değişti**, **Klasör taşındı** ve **Klasör silindi**.
- Paylaşım: **Dosya bağlantıyla paylaşıldı**, **Dosya e-postayla paylaşıldı**, **Klasör paylaşıldı**, **Bağlantı geçersiz kılındı**, **Dosya isteği oluşturuldu**, **Dosya isteğine yükleme** ve **İstek geçersiz kılındı**.
- Üyeler: **Üye davet edildi**, **Üye katıldı**, **Üye kaldırıldı**, **Üye ayrıldı**, **Davet geçersiz kılındı**, **Sahiplik devredildi**, **Üye rolü değiştirildi** ve **Klasör erişimi değiştirildi**.
- Çalışma alanı: **Çalışma alanı oluşturuldu**, **Çalışma alanı güncellendi**, **Ayarlar değiştirildi**, **Rol güncellendi** ve **Rol silindi**.
- Yorumlar: **Yorum eklendi** ve **Yorum silindi**.

Etkinlik satırlarında bu filtre listesinde bulunmayan başka olay kodları da görünebilir. Örneğin ortak etiket kataloğunda senkronizasyon, grup, profil, plan, kupon ve favori olayları vardır. Bu satırlar **Tüm işlemler** altında görünür kalır. Kodları filtre seçeneği olana kadar bu menüyle ayrı seçilemez.

Web yolu **Etkinlik günlüğünü görüntüle** izni ister ve tek klasörle sınırlı üyeleri reddeder. İşlem filtresinin ayrı bir ücretli plan koşulu yoktur. Masaüstünde etkinlik şu anda **Kategori**, **Üye** veya **İşlem** menüsü olmadan 50 satırlık sayfalarda sunulur. Bu işlemi tarayıcı uygulamasında yapın.

## Adımlar

1. İstediğiniz çalışma alanını seçin. Üst arama alanını açıp `Activity` yazın.
2. **Etkinlik** sayfa sonucunu seçip **Etkinlik günlüğü** göründüğünü doğrulayın.
3. İşlem menüsü beklenenden kısaysa önce **Kategori** filtresini inceleyin. Seçili kategoriler sunulan işlem adlarını bilinçli olarak sınırlar.
4. **İşlem** menüsünü açın. İlk etiketi **Tüm işlemler** şeklindedir.
5. **İşlem** içinde dahil edeceğiniz her işlemi işaretleyin. Menü açık kalır, tek seferde birden fazla işlem seçebilirsiniz.
6. Menüyü kapatıp **(filtrelenmiş)** işaretli toplamı inceleyin. İşlem değişince akış hemen yeniden yüklenir ve **Page 1** açılır.
7. İsterseniz **Kategori** veya **Üye** filtresini de ekleyin. Seçili işlemler birbirine alternatiftir. Diğer menülerdeki koşullar ise aynı anda sağlanmalıdır.

Adım 5'ten sonra **Kategori** seçimini değiştirirseniz dosya.dev, **İşlem** işaretlerini kaldırır. Böylece yeni kategori grubunun gizlediği işlem görünmez bir kısıt olarak kalmaz.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="En yeni çalışma alanı denetim satırları üzerinde Kategori ve Üye yanındaki İşlem menüsüyle tarayıcı Etkinlik günlüğü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>İşlem denetimi onay kutuları kullanır, seçilen etiketi veya sayıyı bildirir ve 30 öğelik sayfayı otomatik yeniler. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Her satır işaretli işlem türlerinden birine sahiptir ve etkin **Kategori** veya **Üye** koşulunu da sağlar. Tek seçimde **Tüm işlemler** yerine o etiket, çoklu seçimde seçilen sayı görünür. Eşleşme sayısı 30'u aşarsa numaralı sayfalar oluşur. Sonuç sayısı yalnızca görünen satırları değil, tüm sayfaları kapsar.

## Seçim sorunlarını giderin

**Yalnızca bazı işlem etiketleri görünüyor.** **Kategori** altındaki işaretleri kaldırıp **İşlem** menüsünü yeniden açın. Kategori seçili değilse menü katalogdaki tüm güncel işlem türlerini sunar.

**Bilinen olay görünmüyor.** **Filtreleri temizle** seçeneğini seçin. Olayın en yeni önce sıralanan tam akışta bulunduğunu doğrulayıp tam işlem etiketini seçin. Benzer işlemlerin **Dosya silindi** ve **Kalıcı olarak silindi** gibi ayrı değerleri vardır.

**Sayfada “Etkinlik bulunamadı” yazıyor.** Tüm filtre koşullarını birlikte sağlayan olay yoktur. Denetim kaydının eksik olduğuna karar vermeden önce **Üye** veya **Kategori** koşulunu gevşetin.

**“Etkinlik günlüğü yüklenemedi” görünüyor.** **Yeniden dene** ile deneyin. Hatada **You don't have permission to view the activity log** yazıyorsa sahip veya yönetici rolü değiştirmelidir. Denemek erişim vermez.

## İlgili rehberler

- [Çalışma alanı denetim kayıtlarını yorumlama](/workspaces/activity)
- [Özel ve yerleşik rolleri inceleme](/workspaces/roles)
- [Olayları ürün kategorisine göre gruplama](/workspaces/activity-filter-category)
- [Etkinliği açıp sayfalar arasında gezinme](/workspaces/activity-open-log)
