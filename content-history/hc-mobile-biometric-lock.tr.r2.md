---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "tr",
  "revision": 2,
  "title": "Mobil uygulama PIN'i ve biyometrik kilit açma ayarlayın",
  "summary": "Mobil uygulamayı altı haneli PIN ile koruyun, Face ID veya parmak izi ekleyin, kilit süresini seçin ve unutulan PIN için güvenli adımları izleyin.",
  "category": "account",
  "articleSlug": "mobile-biometric-lock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 7. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı. Bu özellik fiziksel cihazda ayrıca doğrulanmalıdır.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil uygulama PIN",
    "Face ID",
    "parmak izi uygulama kilidi",
    "PIN unuttum",
    "kilitleme süresi"
  ],
  "sourceRevision": 7,
  "sourceHash": "3c6e6dc7e9aa0ee2656c91f8b577798ec3932c64805ca95717a90ecd826541f7"
}
---
**Uygulama kilidi**, bu telefondaki açık dosya.dev uygulamasını altı haneli PIN ile korur. PIN ayarlandıktan sonra Face ID veya parmak iziyle açmayı da ekleyebilirsiniz. Hesap parolası ve iki faktörlü doğrulamadan ayrıdır.

## Adımlar: PIN ayarlayın

1. **Ayarlar → Güvenlik** açın. Ekranın başlığı **Parola ve 2FA** olur.
2. **Uygulama kilidi** altında **PIN iste** açın.
3. **6 haneli PIN seç** ekranında yeni PIN'inizi girin.
4. **PIN'i yeniden girin** ekranında aynı PIN'i yazın. Girişler eşleşmezse yeniden başlayın.
5. **Kilit süresi** seçin: **Hemen**, **1 dakika**, **5 dakika**, **15 dakika** veya **1 saat**. Varsayılan **1 dakika**dır.
6. Başka uygulamaya en az seçilen süre boyunca geçin, sonra dosya.dev'e dönüp PIN ile kilidi sınayın.

Uygulama yeni başlatıldığında daha uzun süre seçmiş olsanız da kilit açma gerekir. Biyometrik donanım olmadan PIN ayarlayabilirsiniz.

## Face ID veya parmak izi ekleyin

1. Telefon ayarlarında Face ID, Touch ID veya desteklenen parmak izini kaydedin.
2. Yukarıdaki adımlarla dosya.dev PIN'i ayarlayın.
3. **Ayarlar → Güvenlik → Uygulama kilidi** bölümüne dönüp **Biyometrik kilit açma** açın.
4. Sistem biyometri denetimini tamamlayın. Seçenek ancak başarılı denetimden sonra etkinleşir.
5. Seçilen süre boyunca uygulamayı arka planda bırakıp geri dönerek sınayın.

Tarama başarısız olur veya iptal edilirse dosya.dev PIN'inizi girin. Telefonun kendi geçiş kodu bu PIN'in yerine geçmez. Biyometri seçeneği yoksa PIN'in ayarlı ve desteklenen biyometrinin telefona kayıtlı olduğunu kontrol edin. Kayıtlı biyometriyi silmek mevcut PIN kilidini kaldırmaz.

Eski kurulumda yalnız biyometrik kilit kullanıldıysa başarılı biyometrik açmadan sonra **Uygulama kilidi için PIN** istenebilir. PIN'i oluşturup doğrulayın veya kilit artık gerekmiyorsa **Uygulama kilidini kapat** seçin.

## Kilidi değiştirin veya kapatın

**Ayarlar → Güvenlik → Uygulama kilidi → PIN'i değiştir** açın. Geçerli PIN'i girip yenisini iki kez yazın.

Kapatmak için **PIN iste** seçeneğini kapatıp geçerli PIN'i girin. Bu biyometrik açmayı da kapatır. Oturumu kapatmak uygulama kilidini temizler; bu telefondaki sonraki oturum eski PIN olmadan başlar.

## PIN'i unuttuysanız

1. PIN ekranında **PIN'imi unuttum** seçin.
2. Onayı okuyun. Devam etmek bu telefonda oturumu kapatır, uygulama kilidini kapatır ve çevrimdışı kopyalar dahil yerel hesap verilerini temizler. Bulut hesabınızdaki dosyalar kalır.
3. Olağan hesap girişiniz ve gerekiyorsa iki faktörlü doğrulama ile yeniden giriş yapmaya hazır olduğunuzda **Oturumu kapat** seçin.
4. Yeniden oturum açıp **Ayarlar → Güvenlik** altında yeni PIN belirleyin. Gerekli çevrimdışı dosyaları yeniden kaydedin.

On yanlış PIN girişinden sonra dosya.dev bu telefonda oturumu kapatır ve uygulama kilidini temizler. Uygulamayı yeniden başlatmak yanlış giriş sayısını sıfırlamaz. Tahmin etmeyi sürdürmek yerine **PIN'imi unuttum** kullanın.

## Beklenen sonuç

Seçilen süre geçip uygulamaya dönünce dosya.dev kilit açmanızı ister. PIN çalışır; etkinleştirilmiş biyometri aynı açık uygulamaya başka giriş yoludur.

## İlgili rehberler

- [Mobilde oturum açın](/account/mobile-sign-in)
- [Oturumları inceleyip sonlandırın](/account/sessions)
- [Mobil uygulamada hesap değiştirin](/account/mobile-switch-account)
