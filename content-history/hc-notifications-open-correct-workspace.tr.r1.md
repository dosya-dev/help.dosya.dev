---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Bildirimi doğru çalışma alanında açın",
  "summary": "Birkaç çalışma alanı varken bildirimi güvenle açın, etkin alanı doğrulayın. Üyelik veya kaynak görünürlüğü değiştiyse sorunu giderin.",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "2026-10-14 tarihinde apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/workspaceStore.ts, apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/api/src/lib/notifications/query.ts ve çalışma alanı geçiş testleri yerel olarak incelendi. Üretimde kaynak açılmadı.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirimi doğru çalışma alanında açma",
    "bildirim iletimini tanılama",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
Bildirim geçmişi hesaba, dosyalar, ekipler, paylaşımlar ve izinler ayrı çalışma alanlarına aittir. Alanlarda aynı adlar varsa işlem yapmadan bağlamı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="Hesap bilgilerini, etkin çalışma alanını, güncel üyeliği ve desteklenen mobil yolu kontrol eden bildirim kaynağı akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hesap geneli bildirimde de kaynağın açılması için doğru çalışma alanı bağlamı gerekir. <a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Bildirimi açmadan Ayarlar veya Profil bölümünde oturum açılan e-postayı kontrol edin.
2. Bildirim başlığında/metninde çalışma alanı veya kaynak adı arayın. Kutunun kendisi, üstte gösterilen çalışma alanıyla filtrelenmez.
3. Alan adına dokunup **Çalışma alanlarınız** altında beklediğiniz öğeyi seçin. Sorgular yenilenirken telefonda iki saniye **Çalışma alanı değiştiriliyor…** görünür.
4. Bildirime dönüp desteklenen işlemini veya satır hedefini açın.
5. Düzenlemeden, indirmeden veya kaynağa özel uyarıyı kapatmadan dosya/ekip/paylaşım adını seçilen alanla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Hesap geneli bildirimi çalışma alanı üyeliğiyle eşleştirmek için dosya.dev profil bilgileri görseli." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlı kaynakta işlemden önce hem hesap bilgileri hem çalışma alanı bağlamı eşleşmelidir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Mobil uygulamadaki yol eşlemesi, `/files/:id` yolunu dosya ekranına dönüştürür. Dosyalar, Paylaşımlar, Ekipler, Çalışma alanları, Profil, Bildirimler ve Vault kökünü destekler. Yol tek başına erişim vermez. Güncel üyelik, klasör sınırı, kilitler, gizli öğe kuralları ve rol izinleri hedef API tarafından kontrol edilir.

Aynı alanı seçtiğinizde işlem yapılmaz ve geçiş ekranı gösterilmez. Kayıtlı etkin alan yoksa uygulama dönen ilk üyeliği gösterip kaydeder. Bu yedek seçim başka alandan gelen bildirime uygun olmayabilir. Bu nedenle adı inceleyin.

## Beklenen sonuç

Kaynak doğru hesap ve çalışma alanında açılır ya da kullanıcının erişemediği alandaki içerik gösterilmeden erişim reddedilir.

## Sorun giderme

**Bildirim farklı görünen dosya listesi açıyor.** Çalışma alanı başlığına bakın. Hesap geneli kutu satırları etkin üyelikten başka bir üyeliğe başvurabilir.

**Çalışma alanı yok.** Üyelik bitmiş veya mevcut hesap yanlış olabilir. Yeni davet istemeden **Çalışma alanlarım** bölümünü inceleyin.

**Yol açılıyor ama öğe yok.** Bildirim oluşturulduktan sonra taşınmış, çöp kutusuna alınmış, gizlenmiş, kilitlenmiş veya kalıcı silinmiş olabilir. Güncel çalışma alanı sahibinden durumunu doğrulamasını isteyin.

## İlgili rehberler

- [Alanlar arası bildirim ayarlarını inceleyin](/account/notification-preferences)
- [Bildirimde çalışma alanı uyuşmazlığını giderin](/troubleshooting/notifications)
