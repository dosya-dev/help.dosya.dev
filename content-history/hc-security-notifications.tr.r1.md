---
{
  "articleId": "hc-security-notifications",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenlik bildirimlerini inceleyin",
  "summary": "Zorunlu dosya.dev güvenlik uyarılarını yorumlayın. Cihaz ve konum kanıtlarını karşılaştırıp parola, oturum, 2FA veya kurtarma kodu değişikliklerine yanıt verin.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts ve apps/api/src/lib/notifications/notify.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde güvenlik olayı tetiklenmedi.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "güvenlik bildirimleri",
    "hesap gizliliği ve erişimi",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Güvenlik bildirimleri yeni cihazdan oturum açmayı, hatalı deneme eşiklerini, parola ve e-posta değişikliklerini, iki adımlı doğrulama değişikliklerini, kurtarma kodlarının yeniden oluşturulmasını ve oturum geçersiz kılmayı kapsar. Çoğu zorunludur. Bildirim tercihleri kapalı olsa bile e-posta gönderilir. Tek oturumun geçersiz kılınması istisnadır. E-posta göndermez, uygulama içi ve anlık bildirim kullanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Bildirimler ve Profil güvenliğini, kanıt karşılaştırmasını, tanınan veya şüpheli etkinlik yollarını ve yenilemeyi gösteren dört adımlı uyarı şeması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kartlar tanınan veya şüpheli etkinliğe ayrılıp kayıtlı sonucu kontrol etmeden önce cihaz, zaman ve konumu karşılaştırır. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Bildirimi açıp tam başlığını ve zamanını kendi işleminizle eşleştirin. Yeni cihaz e-postası şehir, ülke, IP adresi, tarayıcı, işletim sistemi ve kesin zaman içerir.
2. Konumu tek başına kanıt olarak değil, bağlam bilgisi olarak değerlendirin. VPN, mobil operatör, kurum ağ geçidi ve IP veritabanları meşru oturum açmayı başka yerde gösterebilir.
3. **New sign-in from …** için **Review sessions** kullanın. Tanımıyorsanız **Parolayı değiştir** seçip kalan oturum listesini doğrulayın.
4. Oturum açma deneme engeli eşiği aşılınca hatalı deneme uyarısı gönderilir. İlk parola eşiği, bir saatlik sayaç kaydı geçerliyken aynı hesap ve IP için 5 hatadır. Bu eşik aynı hesap ve IP çiftini 15 dakika engeller. Bildirim denetim geçmişinden ölçülen hata zaman aralığını bildirir. Yalnızca o sorgu başlangıç zamanı veremiyorsa **15 dakika** kullanır. Metin kimsenin erişim kazanmadığını belirtir. Denemeler sizden gelmediyse 2FA’yı açın.
5. Parola değişikliği bildirimleri diğer tüm açık oturumların sonlandırıldığını belirtir. E-posta değişikliği bildirimleri istenmiş ve tamamlanmış değişikliği ayırır. Tamamlandı uyarısı eski adresle artık oturum açılamadığını söyler.
6. Beklenmeyen 2FA açma/kapatma, kurtarma kodu yenileme veya oturum geçersiz kılmada önce parolayı ve geçerli oturumu güvene alın. Ardından desteğe ulaşın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Oturum açılmış hesap ayrıntıları yanında Parola ve 2FA, Oturumlar ve Bildirimler menülerini gösteren Profil Kimlik sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel sol menüde güvenlik sayfalarını, yanında hesap adı, doğrulanmış e-posta ve üyelik bilgisini gösterir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Zorunlu bildirim, katalog kaydına göre uygulama içinde ve anlık bildirimle de görünebilir. Bu kanallarda teslim garantisi yoktur. Güvenlik e-postası ise bildirim tercihinin kapatamadığı kanaldır.

## Beklenen sonuç

Tanıdığınız işlem, uyarıdaki cihaz, zaman ve hesap değişikliğiyle eşleşir. Tanımadığınız olayda yeni parola belirlenir, diğer erişim bilgileri geçersiz kılınır, 2FA durumu incelenir ve gerekirse destek kaydı açılır. Zorunlu güvenlik e-postalarında abonelikten çıkma seçeneği yoktur. Neden gönderildiklerini açıkça belirtirler. Olağan tek oturum geçersiz kılma, e-posta dışındaki etkin kanallarda görünür kalır.

## İlgili kılavuzlar

- [Profil bilgilerini ve hesap ayarlarını değiştirin](/account/profile-settings)
- [Etkin oturumları inceleyin](/account/sessions)
