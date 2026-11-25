---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "tr",
  "revision": 3,
  "title": "Günlere göre gruplanan bildirimleri inceleyin",
  "summary": "Bugün, Daha önce, göreli süreler, okunmamış noktaları ve Devamını yükle ile dosya.dev bildirimlerini hesabın aldığı sırayla sayfa sayfa inceleyin.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts ve apps/api/src/pages/api/notifications/index.ts kaynakları yerel olarak doğrulandı. Üretim bildirim kutusu verileri incelenmedi.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "bildirimleri güne göre inceleme",
    "bildirim kutusu",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
Bildirim kutusu, kişisel mesajlarla etkin toplu bildirimleri birleştirip en yeniler önce gelecek şekilde sıralar. İlk istek 30 öğe döndürür. Hizmet sayfa başına en fazla 50 kabul eder. Web istemcisi sonraki 30 için **Devamını yükle** kullanır.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Zil menüsü, Bugün ve Daha önce grupları, okunmamış noktası, Kapat işlemi ve Devamını yükle sayfalamasını gösteren kutu haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Bildirim kutusunda öğeler, iletim zamanına değil oluşturulma zamanına göre gruplanır. Devamını yükle imleciyle eski bildirimler 30 öğelik sayfalar halinde yüklenir. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Zili açıp tam **Bildirimler** görünümünü seçin.
2. Önce **Bugün** bölümünü okuyun. Sınırı tarayıcınızın yerel saat diliminde gece yarısıdır. Cihaz saati veya saat dilimi değişince bildirim grubu değişebilir.
3. Yüklenmiş tüm eski öğeler için **Daha önce** kullanın. Arayüz ayrı Dün veya takvim tarihi grupları oluşturmaz.
4. Küçük yazıyla gösterilen zamanı geçen süre olarak okuyun: **az önce**, 8m gibi dakika, 3h gibi saat veya 2d gibi tam gün.
5. Okunmamış öğede yeşil nokta vardır. Hedefi olan bir öğeyi açtığınızda öğe okundu olarak işaretlenir ve ilgili hedefe yönlendirilirsiniz. **Kapat** görünür kutudan kaldırır. Kapatmak, okumaktan farklıdır.
6. Eski geçmiş gerektiğinde düğme kaybolana kadar **Devamını yükle** seçin. Süresi dolan, kapatılan veya kapalı **Uygulama** kanalının gizlediği öğeler dönmez.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="İncelenen bildirim geçmişinin oturumu açık olan hangi hesaba ait olduğunu doğrulamak için dosya.dev hesap bilgileri ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Bugün ve Daha önce bildirim gruplarını karşılaştırmadan Profil bölümünde etkin hesabı doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

İki gün başlığı, e-postanın geldiği veya anlık bildirim afişinin göründüğü zamanı değil bildirim kaydının oluşturulma zamanını anlatır. İletim yöntemleri bağımsızdır, farklı zamanlarda tamamlanabilir.

## Beklenen sonuç

Yüklenen bildirimler **Bugün** veya **Daha önce** altında en yeniden eskiye oluşturulma sırasıyla görünür. Sonraki sayfa gün kuralını değiştirmeden listenin altına eklenir. Sunucu imleç döndürmeyince **Devamını yükle** kaybolur. Uygun bildirim olmayan kutu **Henüz bir şey yok.** gösterir.

## İlgili rehberler

- [Bildirim tercihlerini ayarlayın](/account/notification-preferences)
- [Bildirim sorunlarını araştırın](/troubleshooting/notifications)
