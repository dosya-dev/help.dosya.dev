---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "tr",
  "revision": 1,
  "title": "İki adımlı doğrulama kurtarma kodlarını saklayın",
  "summary": "On dosya.dev kurtarma kodunun tümünü çevrimdışı saklayın. Tek kullanım kuralını öğrenin. Kopyalarda kayıp veya açığa çıkma şüphesinde kodları güvenle yenileyin.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts ve apps/api/src/pages/api/me/2fa/recovery-codes.ts üzerinden yerel kaynak doğrulaması yapıldı. Üretimde 2FA değişikliği yapılmadı.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "iki adımlı doğrulama kurtarma kodlarını saklama",
    "İki adımlı doğrulama işlemleri",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
Uygulama kurulumu XXXX-XXXX biçiminde 10 kurtarma kodu gösterir. dosya.dev o yanıtta kodları açık metin olarak gösterir ve özetlerini saklar. Eşleşen her kod yalnızca bir oturum açmayı tamamlayabilir.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="On kod ekranından Tümünü kopyala veya İndir, tek kullanım ve Kodları yeniden oluştur adımlarına uzanan kurtarma kodu saklama şeması." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kurtarma akışı kodları uygulamanın bulunduğu telefondan ayrı tutar ve yeniden oluşturmanın önceki her değeri geçersiz kıldığını gösterir. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Kurtarma kodları** ekranında güvenilir parola yöneticisi için **Tümünü kopyala** veya dosya-recovery-codes.txt adlı dosyayı indirmek için **İndir** seçin.
2. Kodları uygulamanın çalıştığı telefondan ayrı tutun. Aynı kayıp cihazdaki kurtarma kopyası işe yaramaz.
3. Oturum açarken **Kurtarma kodu kullan** seçin. Bir değer girip **Kurtarma kodu kullan** seçin. Büyük/küçük harf, boşluk ve kısa çizgiler normalleştirilir.
4. Kullanımdan sonra sunucu kodu tüketilmiş olarak kaydeder. Ayar satırı ilk on koddan kaçının kaldığını bildirir.
5. Herhangi bir kopya açığa çıktıysa veya sayı azaldıysa **Kodları yeniden oluştur** seçin. Geçerli parolayı girip **Yeniden oluştur** seçin.
6. Yeniden oluşturma, on yeni kod vermeden önce eski kodların tümünü siler. **Mevcut kodlarınız geçersiz olur.** uyarısı tam olarak bunu belirtir ve geri alınamaz.
7. Hesabın parolası yoksa önce belirleyin. Parolayla onay gerektiğinden yeniden oluşturma kontrolü kullanılamaz.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Kurulum öncesi Parola ve 2FA ekranında Kimlik doğrulama uygulaması Açık değil durumu ve etkinleştirme düğmesi." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Görsel Parola, İki adımlı doğrulama ve yeşil etkinleştirme kontrolüyle başlangıçtaki Kimlik doğrulama uygulaması satırını gösterir. <a href="/screenshots/two-factor-start-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Parola girilmezse **Parola gerekli — Devam etmek için mevcut parolanızı girin.** gösterilir. Yanlış parola **Incorrect password** döndürür. Kurtarma kodlarını yeniden oluşturma yalnızca uygulamayla 2FA’da çalışır.

## Beklenen sonuç

Güncel on kodun ayrı, korunan kopyası elinizdedir ve kaçının kaldığını belirleyebilirsiniz. Yeniden oluşturmadan sonra hiçbir eski kurtarma kodu kimlik doğrulayamaz. Zorunlu güvenlik bildirimi kodların yenilendiğini bildirir.

## İlgili kılavuzlar

- [İki adımlı doğrulamayı kurun](/account/two-factor)
- [İki adımlı doğrulama kurtarmasını kullanın](/account/two-factor-recovery)
