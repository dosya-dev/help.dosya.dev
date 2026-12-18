---
{
  "articleId": "hc-album-share",
  "locale": "tr",
  "revision": 1,
  "title": "Albümü ekibinizle veya bağlantıyla paylaşın",
  "summary": "Çalışma alanı üyelerine bir albüm için görüntüleyen, katkıda bulunan veya editör erişimi verin ya da parola, sona erme süresi ve yorumlarla herkese açık bir albüm bağlantısı gönderin.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* ve apps/desktop/src/renderer/pages/album/AlbumLayout.tsx kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Ziyaretçilerin gördüğü herkese açık albüm sayfası ve yorum e-postalarının zamanlaması canlı ortamda denenmedi.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "albüm paylaşma",
    "albüm bağlantısı",
    "fotoğrafları aileyle paylaşma",
    "albüm izinleri",
    "katkıda bulunan",
    "albüm yorumları",
    "albüm bağlantısını geçersiz kılma"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Bir albüm iki şekilde paylaşılabilir. Çalışma alanınızın üyeleri albümde bir rol alabilir ve onu **Benimle paylaşılanlar** altında bulur. Çalışma alanı için bağlantılar açıksa çalışma alanı dışındaki kişiler albümü bir bağlantıdan açabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Dört panel: bir albümde Paylaş’ı açma, üyeleri ve rolleri seçme, bağlantı oluşturma ve kimlerin erişimi olduğunu kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Üyeler albümü dosya.dev içinde görür. Bağlantı ise çalışma alanı dışındaki kişilerin albümü görüntülemesini sağlar. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Üye rolleri

- **Görüntüleyen:** albümü ve fotoğraflarını görür.
- **Katkıda bulunan:** ayrıca fotoğraf ekleyebilir ve albüme yükleme yapabilir.
- **Editör:** ayrıca albümü yeniden adlandırabilir, türünü değiştirebilir, fotoğraf çıkarabilir, alt yazı yazabilir ve albümü paylaşabilir.

Albümü yalnızca sahibi silebilir. Çalışma alanı sahipleri ve yöneticileri başka bir üyenin özel albümünü görmez. Bu yüzden onlara göstermenin tek yolu paylaşmaktır.

## Adımlar

1. Albümü açıp **Paylaş** seçin. Albümün sahibi veya editörü olmanız gerekir.
2. Tüm üyelerle paylaşmak için **Bu çalışma alanındaki herkes** ayarını açın ya da istediğiniz üyeleri işaretleyin.
3. Her kişiye bir rol verin: **Görüntüleyen**, **Katkıda bulunan** veya **Editör**.
4. Kaydedin, ardından albüm kartını kontrol edin. Kartta artık kişi sayısıyla birlikte “Ortak” yazar.
5. Bir kişiden **Albümler** sekmesini açıp **Benimle paylaşılanlar** seçmesini isteyin.
6. Albümü düşündüğünüz rolle gördüğünü doğrulayın. Örneğin bir görüntüleyende **Fotoğraf ekle** düğmesi olmamalıdır.

Bir albümün paylaşım listesinde en fazla 100 giriş olabilir. Rolünüz üye listesini göremiyorsa pencere bunu belirtir. Yine de çalışma alanındaki herkesle paylaşabilirsiniz.

## Bağlantıyla paylaşın

Çalışma alanı albüm bağlantılarına izin veriyorsa, paylaşım bağlantısı oluşturabilen sahipler ve editörler albümün **⋯** menüsünde **Bağlantıyla paylaş…** seçeneğini görür. **Bu albümü bağlantıyla paylaşın** penceresinde şunları seçebilirsiniz:

- **İndirmeye izin ver** veya **Salt görüntüleme**
- bir **Parola** ve 1 saatten 90 güne kadar ya da süresiz bir **Sona erme** süresi
- bir **İndirme sınırı**
- varsayılan olarak açık olan ve indirmelerden kamera ile konum bilgilerini silen **Fotoğraf üstverilerini kaldır**
- üstveri kaldırmanın kapalı olmasını gerektiren **Yerleri göster**
- ziyaretçilerden **Yorumlar** ve **Kalpler** ile **Yeni yorumları bana bildir**

Her bağlantıda **Bağlantıyı kopyala**, **QR kodu** ve **Bağlantıyı geçersiz kıl** bulunur. Geçersiz kılma bağlantıyı kalıcı olarak kapatır. Bir albümde aynı anda 20 bağlantı olabilir. **Bağlantı etkinliği** yorumları listeler. **Ziyaretçiyi engelle**, bir ziyaretçinin yorumlarını ona haber vermeden diğer herkesten gizler. Yorum e-postaları albüm başına saatte en fazla bir kez gelir.

Albümün klasörü Silindi bölümündeyse klasör geri yüklenene kadar bağlantıları duraklatılır.

## Beklenen sonuç

Seçtiğiniz kişiler albümü doğru denetimlerle görür. Bağlantı yalnızca parolayla ve belirlediğiniz sona erme zamanına kadar açılır.

## İlgili rehberler

- [Albüm oluşturup yönetin](/files/album-create)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
