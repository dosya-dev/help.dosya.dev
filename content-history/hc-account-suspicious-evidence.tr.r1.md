---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "tr",
  "revision": 1,
  "title": "Şüpheli hesap etkinliğini destek için belgeleyin",
  "summary": "Destek için oturum zamanını, cihazı, tarayıcıyı, varsa IP ve konumu kaydedin. Parolaları, kodları, çerezleri ve anahtarları gizli tutun.",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/sessions.tsx, apps/web/src/pages/profile/shared.tsx ve apps/api/src/pages/api/me/sessions/index.ts üzerinden yerel doğrulama yapıldı. Canlı destek başvuru süreci kullanılmadı.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "şüpheli hesap kanıtı",
    "Hesap oturumu ve güvenlik incelemesi",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
Desteğe ulaşmadan önce tanımadığınız oturumu belirlemek için **Profil → Oturumlar** yolunu kullanın. Liste tüm hesabı kapsar ve kimliği doğrulanmış tarayıcı oturumu gerektirir.


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="Tanımadığınız cihazı inceleme, Bu oturum rozeti ve Diğer tüm oturumları sonlandır ile etkin oturum akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce şüpheli oturum ayrıntılarını kaydedin. Ardından **Diğer tüm oturumları sonlandır** seçeneğini kullanıp **Oturumlar sonlandırıldı** bildirimini bekleyin. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Etkin oturumlar** altında şüpheli satırı bulun. Görünen cihazı, tarayıcıyı, varsa IP/konumu ve göreli etkinlik zamanını kaydedin. Başka satırda **Bu oturum** rozeti olup olmadığını not edin.
2. Cihazınızdaki saat dilimini ve ilgili dosya.dev URL'sinin veya çalışma alanı/dosya kimliğinin tamamını kaydedin. Gördüğünüz işlemi, ilk ve en son gerçekleştiği zamanı açıklayın.
3. İlgili bildirim veya hata metnini aynen saklayın. Etkilenen satırı veya kaynağı açıklığa kavuşturuyorsa hassas bilgileri kapatılmış ekran görüntüsü ekleyin.
4. Mevcut oturum dışındaki bir veya daha fazla oturumu tanımıyorsanız **Diğer tüm oturumları sonlandır** seçeneğini seçin. Başarılı işlemde **Oturumlar sonlandırıldı** bildirilir ve o oturumlar kapanır. Mevcut oturum kalır.
5. Kanıtları özel destek kanalı üzerinden gönderin. Parolaları, e-posta doğrulama kodlarını, iki adımlı doğrulama kodlarını, kurtarma anahtarlarını, API anahtarlarını, oturum çerezlerini, paylaşım parolalarını ve tam ödeme kartı bilgilerini eklemeyin.

Başarılı toplu işlem diğer tarayıcı oturumlarını siler, diğer mobil belirteçleri geçersiz olarak işaretler ve önbelleklerinin geçersiz kılınmasını planlar. Etkilenen cihazda kaydedilmemiş işi kurtaramaz. Şüpheli satır mevcut oturumsa başka güvenilir cihazdan hesabı güvenli hâle getirip parolayı değiştirin. Toplu denetim, isteği yapan oturumu bilerek korur.


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Kanıt toplamak için cihaz, tarayıcı, IP veya konum, son etkinlik zamanı ve Bu oturum durumu sunan Oturumlar sayfası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oturum satırları, kaydedilecek hesap kanıtlarını sağlar. Parolaları, kodları, çerezleri ve güvenlik anahtarlarını raporun dışında tutun. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/sessions-review-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Desteğe belirli oturum ve kaynakla bağlantılı, yeniden takip edilebilir zaman çizelgesi ulaşır. Yeniden kullanılabilir erişim bilgileri açıklanmaz. Sonlandırmadan sonra mevcut tarayıcı oturumu kalır. Aynı cihazda isteği yapanla bağlantılı Files veya File Provider erişim bilgileri ve sonradan kimliği doğrulanan oturumlar da korunur.

**Oturumlar** sayfasında **Oturum yok** görünürse veya sayfa yüklenmezse oturumunuz açıkken yeniden yükleyip hata zamanını kaydedin. Başarısız işlem sunucu iletisiyle **Geçersiz kılınamadı.** bildirir. **Oturumlar sonlandırıldı** görünene kadar diğer cihazlarda çıkış yapıldığını varsaymayın.

## İlgili rehberler

- [Etkin oturumları inceleme](/account/sessions)
- [Şüpheli etkinliğe müdahale](/account/suspicious-activity)
