---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "tr",
  "revision": 1,
  "title": "Kimlik doğrulama QR kodunu güvenle tarayın",
  "summary": "dosya.dev uygulama QR kodunu cihazınızda tarayın. İçindeki ortak gizli değeri koruyup erişim bilgilerini açığa çıkarmadan altı haneli kurulum kodunu doğrulayın.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/password.tsx ve apps/api/src/lib/totp.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde 2FA değişikliği yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iki adımlı doğrulama QR kodunu güvenle tarama",
    "İki adımlı doğrulama işlemleri",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
Uygulama QR kodu, altında yazan ham ortak gizli değeri içerir. İkisinden birini kopyalayan herkes gelecekteki kodlarınızı üretebilir. Kurulum ekranını parola gibi koruyun.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Uygulamayı etkinleştirme, QR’ı yerel oluşturma, kontrollü tarama, Doğrula ve etkinleştir ve ayrı kod saklama adımlarını gösteren güvenli kurulum şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kurulum akışı tekrar kullanılabilir QR gizli değerini kontrolünüzdeki cihazlarda tutar. Etkinleştirmeden önce yeni altı haneli kod gerektirir. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Size özel cihazda **Profil → Parola ve 2FA → Kimlik doğrulama uygulamasını etkinleştir** yolunu izleyin.
2. dosya.dev QR kodunu otpauth URI’sinden tarayıcınızda oluşturur. Üçüncü taraf QR görsel hizmetine göndermez.
3. Kontrolünüzdeki kimlik doğrulama uygulamasıyla tarayın. Tarama çalışmazsa gösterilen gizli değeri elle girin.
4. Uygulama kaydının **dosya.dev** ve hesap e-postanızı gösterdiğini doğrulayın. URI, SHA-1, altı hane ve 30 saniyelik dönem belirtir.
5. QR kodunu veya gizli değeri sohbet, e-posta, talep veya ekran görüntüsüyle göndermeyin. QR görseli tekrar kullanılabilir erişim bilgisidir. Tek kullanımlık oturum açma kodu değildir.
6. Yeni kodu **6 haneli kod** alanına yazıp **Doğrula ve etkinleştir** seçin. dosya.dev saat sapması için önceki ve sonraki birer 30 saniyelik adımı da kabul eder.
7. Kurtarma kodları görününce ayrı saklayıp **Tamam** ile pencereyi kapatın.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="QR kurulumundan önce, Kimlik doğrulama uygulaması Açık değil durumunda ve etkinleştirme seçeneği yeşil vurgulanmış iki adımlı doğrulama ayarları." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Seçili Parola ve 2FA görünümünde yeşil kurulum düğmesinin üstündeki Kimlik doğrulama uygulaması Açık değil olarak görünür. <a href="/screenshots/two-factor-start-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Onaylamadan önce QR kodunu açığa çıkardıysanız iptal edip kurulumu yeniden açarak farklı gizli değer oluşturun. Etkinleştirdikten sonra açığa çıktıysa kontrollü kapatma/açma döngüsüyle ikinci adımı değiştirin.

## Beklenen sonuç

Uygulama dosya.dev’in doğruladığı kodları üretir. QR kodu kontrolünüzdeki kurulum cihazlarından çıkmaz. Ayarlar sayfasında **Kimlik doğrulama uygulaması** rozeti görünür. **Doğrula ve etkinleştir** seçeneğini kullanmadan yalnızca taramak 2FA’yı etkinleştirmez.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [İki adımlı doğrulama kurtarmasını kullanın](/account/two-factor-recovery)
