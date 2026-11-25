---
{
  "articleId": "hc-mobile-biometric-lock",
  "locale": "tr",
  "revision": 3,
  "title": "Mobil uygulamada PIN'i ve biyometrik kilit açmayı ayarlayın",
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
**Uygulama kilidi**, bu telefonda açık olan dosya.dev uygulamasını altı haneli PIN ile korur. PIN ayarlandıktan sonra Face ID veya parmak iziyle kilit açmayı da etkinleştirebilirsiniz. Uygulama kilidi, hesap parolanızdan ve iki adımlı doğrulamadan ayrıdır.

## Adımlar: PIN ayarlayın

1. **Ayarlar → Güvenlik** bölümünü açın. Ekranın başlığı **Parola ve 2FA** olur.
2. **Uygulama kilidi** altında **PIN iste** seçeneğini açın.
3. **6 haneli PIN belirleyin** ekranında yeni PIN'inizi girin.
4. **PIN'i yeniden girin** ekranında aynı PIN'i yazın. Girdiğiniz PIN'ler eşleşmezse yeniden başlayın.
5. **Kilit süresi** için bir değer seçin: **Hemen**, **1 dakika**, **5 dakika**, **15 dakika** veya **1 saat**. Varsayılan değer **1 dakika** olarak ayarlıdır.
6. Başka bir uygulamaya geçip en az seçtiğiniz süre boyunca orada kalın. Ardından dosya.dev'e dönüp PIN ile kilidi açmayı deneyin.

Uygulama yeni başlatıldığında daha uzun süre seçmiş olsanız da kilit açma gerekir. Biyometrik donanım olmadan PIN ayarlayabilirsiniz.

## Face ID veya parmak izi ekleyin

1. Telefon ayarlarında Face ID, Touch ID veya desteklenen parmak izi özelliği için biyometrik verilerinizi kaydedin.
2. Yukarıdaki adımlarla dosya.dev PIN'inizi ayarlayın.
3. **Ayarlar → Güvenlik → Uygulama kilidi** bölümüne dönüp **Biyometrik kilit açma** seçeneğini açın.
4. Sistemin biyometrik doğrulamasını tamamlayın. Seçenek yalnızca doğrulama başarılı olursa etkinleşir.
5. Uygulamayı seçilen süre boyunca arka planda bırakıp geri dönerek kilidi açmayı deneyin.

Tarama tamamlanamazsa veya iptal edilirse dosya.dev PIN'inizi girin. Telefonun kilit kodu bu PIN'in yerine geçmez. Biyometrik kilit açma seçeneği yoksa PIN'inizin ayarlı olduğunu ve desteklenen biyometrik verilerin telefonda kayıtlı olduğunu kontrol edin. Kayıtlı biyometrik verileri silmek mevcut PIN kilidini kaldırmaz.

Eski kurulumda yalnız biyometrik kilit kullanıldıysa başarılı biyometrik açmadan sonra **Uygulama kilidi için PIN** istenebilir. PIN'i oluşturup doğrulayın veya kilit artık gerekmiyorsa **Uygulama kilidini kapat** seçin.

## Kilidi değiştirin veya kapatın

**Ayarlar → Güvenlik → Uygulama kilidi → PIN değiştir** bölümünü açın. Geçerli PIN'i girip yenisini iki kez yazın.

Kapatmak için **PIN iste** seçeneğini kapatıp geçerli PIN'i girin. Bu işlem, biyometrik kilit açmayı da kapatır. Çıkış yaptığınızda uygulama kilidi kaldırılır. Bu telefonda yeniden oturum açtığınızda eski PIN istenmez.

## PIN'i unuttuysanız

1. PIN ekranında **PIN'imi unuttum** seçeneğini seçin.
2. Onay mesajını okuyun. Devam ederseniz bu telefondaki hesabınızdan çıkış yapılır, uygulama kilidi kapatılır ve çevrimdışı kopyalar dahil yerel hesap verileri temizlenir. Bulut hesabınızdaki dosyalar kalır.
3. Her zamanki oturum açma yönteminizle ve gerekiyorsa iki adımlı doğrulamayla yeniden oturum açmaya hazır olduğunuzda **Çıkış yap** seçeneğine dokunun.
4. Yeniden oturum açıp **Ayarlar → Güvenlik** altında yeni bir PIN belirleyin. Gerekli çevrimdışı dosyaları yeniden kaydedin.

On yanlış PIN girişinden sonra dosya.dev bu telefonda oturumu kapatır ve uygulama kilidini temizler. Uygulamayı yeniden başlatmak yanlış giriş sayısını sıfırlamaz. Tahmin etmeyi sürdürmek yerine **PIN'imi unuttum** kullanın.

## Beklenen sonuç

Seçilen süre geçtikten sonra uygulamaya döndüğünüzde dosya.dev kilidi açmanızı ister. PIN ile kilidi açabilirsiniz. Biyometrik kilit açma etkinse aynı oturuma Face ID veya parmak iziyle de erişebilirsiniz.

## İlgili rehberler

- [Mobilde oturum açın](/account/mobile-sign-in)
- [Oturumları inceleyip sonlandırın](/account/sessions)
- [Mobil uygulamada hesap değiştirin](/account/mobile-switch-account)
