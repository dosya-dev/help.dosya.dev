---
{
  "articleId": "hc-account-deletion",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev hesabınızı silin",
  "summary": "Hesap silmenin neleri kaldırdığını inceleyin. Çalışma alanı engellerini giderin. E-posta koduyla silmeyi planlayın veya bekleme süresinde iptal edin.",
  "category": "account",
  "articleSlug": "delete-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Hesap silme önizlemesi, doğrulama, bekleme süresi ve iptal akışları 2026-10-12 tarihinde güncel yerel web uygulaması ve API üzerinden incelendi. Ekran görüntüsünde bağımsız, temsili hesap verileri kullanıldı.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "hesabı silme",
    "hesabı kapatma",
    "hesap silme",
    "silme kodu",
    "silmeyi iptal etme",
    "sahibi olunan çalışma alanı"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab1fbb24ad2969ff9f957736ee59f32bf64155d3705c173c0e3fc2e97a2a7882"
}
---
Hesabınızı silmek, bekleme süresinden sonra hesabı ve verilerini kalıcı olarak kaldırır. dosya.dev, doğrulama kodunu göndermeden önce silme özetini gösterir. Böylece verileri kopyalayıp çalışma alanı sahipliğiyle ilgili işlemleri tamamlayabilirsiniz.

## Başlamadan önce

- Saklamak istediğiniz dosyaları, faturalandırma kayıtlarını veya hesap bilgilerini indirin.
- Sahibi olduğunuz tüm çalışma alanlarını kontrol edin. Başka üyeleri olan çalışma alanı, sahipliği devredene veya o üyeleri kaldırana kadar silmeyi engeller.
- Yalnızca ücretli planı durdurmak veya bir çalışma alanından ayrılmak istiyorsanız o alanın faturalandırma ya da üyelik denetimlerini kullanın.
- Hesap e-postanıza erişimi koruyun. dosya.dev altı haneli doğrulama kodunu buraya gönderir.
- Önemli yükleme, aktarım veya indirmeler sürerken başlamayın.

## Adımlar: hesap silmeyi inceleyin ve planlayın

1. dosya.dev'de oturum açıp **Profil** sayfasını açın.
2. **Hesabı sil** seçeneğini seçin.
3. Silme özetini inceleyin. Sahibi olduğunuz çalışma alanı ve dosya sayılarını, bekleme süresini ve varsa engelleri kontrol edin.
4. dosya.dev çalışma alanı engeli gösterirse o alanı açın. Sahipliği devredin veya kalan üyeleri kaldırın. Silme sayfasına dönüp incelemeyi yenileyin.
5. Doğrulama kodu isteme seçeneğini seçin.
6. Hesap e-postanıza gelen iletiyi açıp altı haneli kodu girin. Kodun süresi dolar. Artık kabul edilmiyorsa yenisini isteyin.
7. Silme isteğini onaylayın. dosya.dev silmeyi planlar ve oturumunuzu kapatır.

<figure class="help-screenshot"><a href="/screenshots/account-delete-review-2026-10-12.webp"><img src="/screenshots/account-delete-review-2026-10-12.webp" alt="Onaydan önce sahip olunan çalışma alanlarını, dosyaları, silme gecikmesini ve çalışma alanı engellerini gösteren dosya.dev Hesabı sil sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>E-posta kodunu istemeden önce silme incelemesinin tamamını okuyun. Buradaki değerler bağımsız, temsili verilerdir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-delete-review-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

dosya.dev silmenin planlandığını doğrular, son silme tarihini gösterir ve oturumunuzu kapatır. Güncel bekleme süresi hesabınıza ait silme özetinde görünür. Bu rehberden hesaplamayın.

O tarihten önce yeniden oturum açıp planlanan silmeyi iptal edebilirsiniz. Başarılı iptalden sonra hesabınız etkin kalır ve normal kullanılabilir.

## Sınırlar ve sonuçlar

- İşlem tüm hesaba uygulanır. Abonelik iptali veya çalışma alanından ayrılmaktan daha kapsamlıdır.
- Sahibi olduğunuz çalışma alanında başka üyeler varken silme planlanamaz.
- Silme incelemesinin kapsadığı her şey geri sayım sonunda yok edilir. Son tarihi kesin kabul edin.
- Doğrulama kodu yalnızca e-postaya erişimi kanıtlar. Çalışma alanı engellerini aşmaz.
- Vault kullanıyorsanız şifrelenmiş dosyaların kilidini hâlâ açabiliyorken gereken yerel kopyaları alın.

## Sorun giderme

**Sayfa bir çalışma alanının silmeyi engellediğini söylüyor.** Adı verilen alanı açın. Alan devam edecekse sahipliği uygun başka üyeye devredin. Hesabınızla birlikte silinecekse diğer üyeleri kaldırın. Sonra incelemeyi yeniden yükleyin.

**Kod ulaşmadı.** Sayfadaki e-postayı doğrulayın. Spam veya filtreleme klasörlerini kontrol edin. Birkaç dakika bekleyip yeni kod isteyin. Yalnızca en yeni geçerli kodu kullanın.

**Kod reddediliyor.** Altı haneyi de başında veya sonunda boşluk olmadan girin. Kodun süresi dolduysa veya ardından başka kod istediyseniz yenisini isteyin.

**Fikrinizi değiştirdiniz.** Gösterilen silme tarihinden önce oturum açıp iptal işlemini kullanın. Tarih geçtiyse iptal akışıyla silme geri alınamaz.

**Yalnızca faturalandırmayı durdurmanız gerekiyor.** İlgili çalışma alanının faturalandırma ayarlarına dönün. Yalnızca planı durdurmak için hesap silmeyi planlamayın.

## İlgili rehberler

- [Profil ayarlarını güncelleme](/account/profile-settings)
- [Parolayı sıfırlama](/account/reset-password)
- [İki adımlı doğrulama kullanılamadığında erişimi kurtarma](/account/two-factor-recovery)
