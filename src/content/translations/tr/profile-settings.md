---
{
  "articleId": "hc-profile-settings",
  "locale": "tr",
  "revision": 1,
  "title": "Profil bilgilerini ve hesap ayarlarını değiştirin",
  "summary": "Profil ayarlarında gezinin, bilgilerinizi güncelleyin, yalnızca OAuth kullanan hesapları tanıyın. Hangi güvenlik değişikliklerinin cihaz oturumlarını kapattığını öğrenin.",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/name.ts, apps/api/src/pages/api/me/avatar.ts, apps/api/src/lib/access/rest-scope.ts ve apps/api/src/lib/auth-guards.ts kaynakları yerel olarak doğrulandı. Üretimde profil kaydedilmedi. Arayüz dili paragrafı 2026-10-22 tarihinde apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/language-field.tsx ve apps/web/src/components/language-menu.tsx kaynaklarından doğrulandı.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "profil",
    "ad değiştirme",
    "e-posta değiştirme",
    "profil fotoğrafı",
    "hesap ayarları",
    "bildirimler",
    "güvenli bulut depolama",
    "dosya.dev yardım"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
dosya.dev hesap ayarlarını ayrı profil sayfalarına ayırır. Masaüstünde sol panel **Profil bilgileri**, **Görünüm**, **Parola ve 2FA**, **API anahtarları**, **Oturumlar**, **Bildirimler**, **Entegrasyonlar**, **Bağlı yapay zekâ uygulamaları**, çalışma alanı üyeliği, gizlilik ve hesap silmeyi gruplar. Telefon genişliğindeki tarayıcı ekranında /profile aynı hedefleri liste hâlinde gösterir. Web ayarları oturum açılan hesabı kullanır. API sınırında tam kapsamlı anahtarlar şu anda `PUT /api/me/name` ile görünen adı güncelleyip `POST /api/me/avatar` ile profil fotoğrafı yükleyebilir. Kısıtlı anahtarlar bunları yapamaz. E-posta, parola, 2FA, oturum, gizlilik ve silme akışlarının ayrı, yalnızca oturumla çalışan korumaları vardır.

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Profil menüsü, 2MB altı fotoğraf, e-posta değiştirme denetimi ve güncel parola istemini gösteren dört aşamalı profil haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görsel kartlar Profil açmaktan küçük fotoğraf seçmeye, e-posta değiştirmeye ve mevcut parolayı girmeye ilerler. <a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. **Profil → Profil bilgileri** açıp oturum açılan ad, e-posta, fotoğraf, üyelik ayı ve alan sayısını inceleyin.
2. Adı düzenleyip **Kaydet** seçin. Baştaki ve sondaki boşluklar çıkarılınca boş kalan ad gönderilmez. Başarıda **Kaydedildi — Adınız güncellendi.** görünür.
3. Fotoğrafı değiştirmek için fotoğrafı seçin. Tarayıcı seçicisi PNG, JPEG, WebP veya GIF kabul eder. İstemci 2 MB üstünü **Dosya çok büyük. — Görselin boyutu 2 MB'tan küçük olmalı** ile reddeder.
4. E-posta değiştirmeyi güvenlik işlemi sayın. Yeni adresi girin, güncel parolayı doğrulayın ve yeni kutuya gelen altı haneli kodu kullanın. Kod 10 dakika geçerli, 5 denemelidir. İstekler arası 30 saniye beklenir. Onaya kadar eski adres oturum kimliğidir. Yalnızca OAuth kullanan hesapta önce parola belirlenmelidir.
5. Parola ve ikinci doğrulama için **Parola ve 2FA** kullanın. Yalnızca Google, GitHub veya Apple ile açılan hesap **Yok** ve **Parola belirle** gösterir. Parola belirlemek, e-posta ve parolayla oturum açmayı etkinleştirir.
6. Parola değişince **Oturumlar** inceleyin. Parola güncellemesi isteği yapanın erişim bilgisini korur, diğer tarayıcı ve mobil erişim bilgilerini hemen geçersiz kılar.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Ad soyad, Kaydet, doğrulanmış e-posta, üyelik başlangıcı ve alan sayısıyla dosya.dev Profil bilgileri sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görünen profil bilgileri kartında kayıtlı hesap adı, salt okunur doğrulanmış e-posta ve üyelik bilgilerinin üstündedir. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Arayüz dilini **Profil → Görünüm → Dil** altında seçin. Seçim bu tarayıcıda kaydedilir. Hesap silme ayrı kritik işlem sayfasındadır, olağan profil düzenlemesinin dışındadır.

## Beklenen sonuç

Kaydedilen her değişiklik profili yeniler ve başarı mesajını gösterir. Profil bilgisi değişiklikleri hesabı tüm çalışma alanlarında etkiler. Güvenlik işlemleri hesap sahibine e-posta gönderip diğer cihazları geçersiz kılabilir. Fotoğraf veya görünen ad değişikliği dosyaları veya çalışma alanı rollerini değiştirmez.

## İlgili rehberler

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [Etkin oturumları inceleyin](/account/sessions)
- [API anahtarı oluşturun](/developers/api-key)
