---
{
  "articleId": "hc-account-workspaces",
  "locale": "tr",
  "revision": 1,
  "title": "Hesabınızdaki tüm çalışma alanlarını inceleyin",
  "summary": "Çalışma alanlarım listesindeki üyelikleri ve rolleri belirleyin. Dosya veya ayarları incelemek için çalışma alanı seçicisini kullanın.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts ve apps/api/src/lib/workspace/member-workspaces.ts üzerinden inceleme yapıldı. İnceleme yerelde kaldı. Canlı ortama, veritabanına veya sağlayıcıya istek gönderilmedi.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "hesap çalışma alanları",
    "çalışma alanı üyeliği",
    "çalışma alanı rolü",
    "bulut depolama çalışma alanları"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
Profildeki **Çalışma alanlarım**, tüm hesabın üyelik listesidir. Oturum açmış kişinin erişebildiği, silinmekte olmayan tüm çalışma alanlarını gösterir. Başkalarının sahip olduğu alanlar da dahildir. Etkin çalışma alanını değiştirmez veya çalışma alanı satırını açmaz.

Her kayıtta çalışma alanı adı, simge, katılmanızın üzerinden geçen süre ve rol rozeti bulunur. Yerleşik rozetler **Sahip**, **Yönetici**, **Üye** ve **Görüntüleyen** şeklindedir. Çalışma alanının tanımladığı rol burada **Özel rol** görünür. Listeye özel rolün adı iletilmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="İncelemek için çalışma alanı değiştirmeden önce üyelik adlarını ve rol rozetlerini gösteren hesap çalışma alanı incelemesi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce üyelik satırını inceleyin. O çalışma alanının dosya veya ayarlarına bakmanız gerekiyorsa çalışma alanı seçicisini kullanın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Profil** sayfasını açıp **Çalışma alanlarım** seçeneğini seçin. Telefon genişliğindeki web görünümünde önce **Profil** sayfasını açıp **Çalışma alanlarım** satırını seçin.
2. Çalışma alanı adı ve simgesini beklediğiniz üyelikle eşleştirin. Liste çalışma alanı oluşturma zamanına göre sıralanır. Son kullanılan alanlar listesi değildir.
3. Rol rozetini okuyun. **Sahip** çalışma alanının sahibini belirtir. **Yönetici**, **Üye** ve **Görüntüleyen** farklı izinlere sahiptir. **Özel rol** için tam adı o çalışma alanının ekip ayarlarında kontrol edin.
4. Tanımadığınız üyeliği inceliyorsanız **Katılma tarihi** zamanını not edin.
5. İçeriği incelemek için ana çalışma alanı seçicisinden aynı alanı seçin. Dosyaları, üyeleri, depolama kurallarını veya paylaşım ayarlarını değiştirmeden önce çalışma alanı adını tekrar doğrulayın.
6. Çalışma alanından ayrılmak veya alanı silmek için desteklenen üyelik ya da çalışma alanı işlemini kullanın. Profil listesi salt okunurdur.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Hesaptaki Çalışma alanlarım üyelik listesine ulaşmak için kullanılan dosya.dev profil bölümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Profil gezinmesinden <strong>Çalışma alanlarım</strong> sayfasına ulaşılır. Burada mevcut çalışma alanı değiştirilmeden hesap üyelikleri listelenir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Liste neleri içerir?

Sunucu, içerik durumu zaten **deleting** olan çalışma alanını hariç tutar. Normal tarayıcı ve mobil oturumlarına mevcut kişinin tüm üyelikleri verilir. Tek çalışma alanıyla sınırlandırılmış API anahtarına yalnızca o alan verilir. API anahtarı normal profil akışı değildir.

Başkalarının çalışma alanlarına üyelik, ücretsiz planın oluşturma sınırına dahil değildir. Bu sınır hesabın sahip olduğu çalışma alanlarına uygulanır. Hesap en fazla **3** çalışma alanına sahip olabilir. Bu nedenle sayfada üçten fazla üyelik görünebilir.

## Sorun giderme

Sayfada **Çalışma alanı yok** yazıyorsa profil başlığındaki e-postayı doğrulayıp yenileyin. Eksik çalışma alanı üyeliklerinizden kaldırılmış veya silinmeye başlamış olabilir. Rozette **Özel rol** yazıyorsa rol adını ve izinlerini görmek için o alanın ekip sayfasını açın.

Tanımadığınız üyeliğin sahibini ve hangi davetten kaynaklandığını belirleyene kadar içeriği değiştirmeyin. Sorunu bildirirken katılma tarihini ve çalışma alanı adını kullanın.

## Beklenen sonuç

Listedeki her çalışma alanını açıklayabilir, gösterilen rolü anlayabilir ve yalnızca daha fazla inceleme gerektiğinde ilgili çalışma alanına geçebilirsiniz.

## İlgili rehberler

- [Çalışma alanı değiştirme](/account/switch-workspaces)
- [Çalışma alanından ayrılma veya alanı silme](/workspaces/member-removal)
