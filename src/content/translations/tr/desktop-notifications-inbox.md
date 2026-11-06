---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü bildirimlerini inceleyin",
  "summary": "Masaüstü bildirim zilini ve gelen kutusunu kullanın. Öğeleri işaretleyin veya kaldırın, eskileri yükleyin, hangi işlemlerin masaüstü hedefi olduğunu öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts ve apps/api/src/pages/api/notifications/index.ts üzerinden yerel olarak doğrulandı. Üretim davranışı denenmedi, bildirim durumu değiştirilmedi.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü bildirim gelen kutusu",
    "masaüstü gezinme ve bildirimler",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
Masaüstü bildirimleri oturum açılan dosya.dev hesabına aittir. Başlık çubuğundaki zil on öğelik önizleme verir. **Tümünü görüntüle**, eski kişisel ve toplu mesajlar için sayfalı gelen kutusunu açar.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Okunmamış rozeti, on öğelik zil önizlemesi, tümünü görüntüleme bağlantısı ve tam gelen kutusu işlemleriyle masaüstü bildirim akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Son etkinlik için zili kullanın. Öğe önizlemeden daha eskiyse tam gelen kutusunu açın. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Bildirimin ait olması gereken hesapta oturum açın. Gelen kutusu hesap kapsamındadır, plan veya çalışma alanı rolüyle sınırlanmaz.
- Masaüstü uygulamasının çevrimiçi olduğunu doğrulayın. Okunmamış özeti 60 saniyede bir yenilenir. Zili açmak yeni önizleme ister.
- Bildirim işlemini gerçek ürün işlemi olarak değerlendirin. Seçmeden önce başlığı, metni, işlemi yapanı, zamanı ve hedefi okuyun.

## Adımlar

1. Başlık çubuğundaki **Bildirimler** zilini seçin. Erişilebilir etikette tam okunmamış sayısı vardır. Sayı 99’u aşınca rozet **99+** gösterir.
2. **Bildirimler** içinde güne göre gruplanan en yeni on öğeyi inceleyin. Okunmamış öğede nokta ve daha kalın başlık vardır. Alttaki satır göreli zamanı ve işlemi yapanın adını gösterebilir.
3. Okundu olarak işaretlemek için satıra tıklayın. Kayıtlı web yolunun masaüstü karşılığı varsa dosya.dev o hedefi de açar. Yoksa öğe bozuk sayfaya gitmeden okunabilir kalır.
4. Hesaptaki tüm etkin kişisel ve toplu bildirimlerin okunmamış durumunu temizlemek için **Tümünü okundu olarak işaretle** kullanın.
5. Öğeyi gizlemek için **Bildirimi kaldır: _title_** denetimini seçin. Bildirimin kendi işlem etiketleri de öğeyi kaldırabilir veya desteklenen masaüstü hedefe götürebilir.
6. Tam **Bildirimler** sayfası için **Tümünü görüntüle** seçeneğini seçin. Sayfa başına 30 öğe ister, devam imleci varken **Daha eskileri yükle** düğmesini gösterir. Sunucu istek başına en fazla 50 kabul eder.
7. Bildirim tercihlerini değiştirmek için önizlemede **Ayarlar** seçeneğini seçip masaüstü profil ayarlarını açın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Platforma özgü başlık çubuğundaki bildirim zilini gösteren dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zil başlık çubuğundadır. Her masaüstü platformunda pencerenin görünür tarafına doğru açılır. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Okuma, kaldırma ve gezinme davranışı

Okuma ve kaldırma sunucuyu günceller, okunmamış özetini geçersizleştirir. Tam gelen kutusu değişikliği arayüzde hemen uygular. İstek başarısızsa iyimser durumu bırakıp sunucudaki esas listeyi yeniden alır.

Kaldırma okumadan farklıdır. Okunan öğe geçmişte kalır. Kaldırılan öğe sonraki gelen kutusu sorgularından çıkarılır. Masaüstünde kaldırmayı geri alma düğmesi yoktur. X seçmeden önce başlığı doğrulayın.

Bildirim yolları web yolu olarak yazılır ve bilinen masaüstü hedefleriyle eşlenir. Desteklenmeyen gezinme işlemleri bilerek gizlenir. Bu yüzden satırına tıklamak gelen kutusundan çıkarmasa bile mesaj geçerli olabilir.

## Sorun giderme

- Sürekli **Yükleniyor…**, genellikle süresi dolan oturumu veya ağ hatasını belirtir. Yeniden bağlanın, gerekirse oturum açıp zili yeniden açın.
- **Yeni bildirim yok.** mevcut sorguda görünür öğe olmadığını belirtir. Son öğe kaldırılınca da görünebilir.
- Okundu olarak işaretlenince rozet eski kalırsa işlemi ve özet yenilemesini bekleyin ya da zili kapatıp açın.
- **Daha eskileri yükle** başarısızsa mevcut sayfayı koruyup sonra yeniden deneyin. Yüklenen bildirimler kimliğe göre tekilleştirilir, yeniden deneme aynı satırları çoğaltmaz.
- Hesap değiştirince başka hesaba ait bildirim görünmez. Bildirimi alan hesaba dönün.

## Beklenen sonuç

Zil ve tam gelen kutusu yalnızca oturumdaki hesabın görünür bildirimlerini gösterir. Okunma durumu saklanır. Kaldırma öğeyi sonraki listelerden çıkarır. Eski sayfalar kronolojik gruplarla yüklenir. Yalnızca geçerli masaüstü hedefi olan işlemler gezinme yapar.

## İlgili rehberler

- [Masaüstü sistem tepsisini kullanın](/desktop/desktop-system-tray)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
