---
{
  "articleId": "hc-mobile-switch-account",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil uygulamada hesap değiştirin",
  "summary": "Mevcut dosya.dev hesabından çıkıp cihazdaki verilerini temizleyin. İkinci hesapla oturum açın; yedeklemeyi yeniden başlatmadan çalışma alanlarını doğrulayın.",
  "category": "account",
  "articleSlug": "mobile-switch-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts, apps/mobile/src/auth/sessionDrop.ts, apps/mobile/app/_layout.tsx ve hesap değiştirme testleriyle yerel kaynaktan doğrulandı. Fiziksel cihazda geçiş, üretimde belirteç iptali veya gerçek bulut hesabı kullanılmadı.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions",
    "hc-mobile-backup-setup"
  ],
  "keywords": [
    "dosya.dev mobil hesap değiştirme",
    "bulut depolama uygulamasından çıkış",
    "mobil oturum değiştirme",
    "ayrı yedek hesapları",
    "dosya.dev hesap önbelleği"
  ],
  "sourceRevision": 6,
  "sourceHash": "cd26b96935b07efbd1e0067a7e2e35402d5c12e602e00b0b2dfa52a43f555042"
}
---
Mobil uygulama oturum açılmış hesapların görünür listesini tutmaz. Geçiş için mevcut kimlikte **Çıkış yap** seçeneğini kullanıp diğer hesapla kimlik doğrulayın. Bu sınır, bir hesabın diğerinin önbellekteki dosyalarını, etkin alanını veya fotoğraf yedek kayıtlarını devralmasını önler.

Başlamadan önemli yüklemelerin tamamlanmasını bekleyin. Telefon çıkış uç noktasına erişemese de açıkça çıkış yapmak bekleyen cihaz işlerini temizler. Tamamlanmış bulut dosyaları asıl hesap ve çalışma alanında kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" alt="Yüklemeyi tamamlama, açıkça çıkış yapma, ikinci hesapla oturum açma ve çalışma alanını doğrulama üzerinden hesap değişikliği." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yerel işleri tamamlayıp çıkış yapın. İkinci hesabın yedeğini açmadan önce kimliğini doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-account-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- İlk hesapta **Yedek** bölümünü ve yükleme kuyruğunu açın. Temizlik kuyruktaki ve hazırlanmış öğeleri sildiğinden gerekli aktarımların tamamlanmasını bekleyin.
- Tek yerel asıllar bu telefondaysa ilk hesabın önemli dosyalarını başka dosya.dev istemcisinden doğrulayın.
- İkinci hesabın parolasını veya sağlayıcı erişimini ve gereken iki adımlı doğrulama yöntemini hazır tutun.
- Hangi çalışma alanlarının ve yedek hedeflerinin hangi kimliğe ait olduğunu not edin. Benzer adlar aynı depolama sınırı oldukları anlamına gelmez.

## Adımlar

1. **Ayarlar** bölümünde hesap kartının adını ve e-postasını okuyun.
2. **Yedek** bölümünün boşta olduğunu, elle başlatılan hiçbir dosya yüklemesinin kuyrukta veya sürmekte olmadığını doğrulayın.
3. **Ayarlar** bölümüne dönüp **Çıkış yap** seçeneğine dokunun.
4. dosya.dev önce telefonun anlık bildirim kaydını silmeye çalışır. Sonra sunucudan mevcut yenileme oturumunu ve bağlı iOS Dosyalar oturumunu iptal etmesini ister. Çıkış isteği en fazla dört saniye bekler. Telefon çevrimdışıysa veya istek başarısızsa yerel çıkış devam eder.
5. **Tekrar hoş geldiniz** ekranında ikinci hesabın bilgilerini **E-posta** ve **Parola** alanlarına girin veya Google, GitHub ya da Apple sağlayıcısını seçin. Çıkarsa **İki adımlı doğrulama** adımını tamamlayın.
6. **Ayarlar** bölümünde ikinci hesabın adını ve e-postasını doğrulayın. Klasöre girmeden veya yedeği başlatmadan bunu yapın.
7. **Dosyalar** bölümünde başlıktan doğru alanı seçip ikinci hesaba ait bildiğiniz bir öğeyi açın.
8. **Ayarlar → Yedekleme** bölümüne gidin. İkinci hesabın hedeflerini ve cihaza özel tercihlerini yeniden ayarlayın. Çıkış fotoğraf yedek ayarlarını varsayılanlara sıfırlar.
9. Küçük bir deneme yedeği alın. Bulut kopyasını seçili ikinci hesap alanında doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Mobil dosya.dev hesabını değiştirdikten sonra e-postayı kontrol etmek için profil kimlik görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>İkinci hesap yükleme veya paylaşım oluşturmadan önce en net kontrol noktası profil e-postasıdır. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Hesap kartı, çalışma alanı listesi ve dosya görünümleri ikinci kimliğe aittir. Sunucu çıkış isteğini aldığında ilk hesabın mobil erişim bilgisi iptal edilir. Yerel önbellekteki verileri telefonda artık görünmez. İki hesapta da önceden saklanan dosyalar değişmez.

## Bu telefondan kaldırılan veriler

Çıkış oynatmayı ve yedeklemeyi durdurur, desteklenen arka plan işlerini iptal eder. Yükleme kuyruğu, yedek kayıtları/geçmişi/ayarları, etkin alan, kişi yedek durumu, bildirim kaydı, saklanan API yanıtları, küçük görseller, indirilen baytlar, CarPlay geçmişi, Vault kilit açma durumu ve ilk hesabın karşılama kaydı temizlenir. Temizlikte bir adımın hatası hesabı açık tutmaz; her adım uygulanmaya çalışılır.

Cihaz düzeyindeki tercihler kalır: **Biyometrik kilit açma**, son oturum açma yöntemi ipucu, tema ve dosya görünüm ayarları. Biyometrik kilit kaldığı için sonraki hesabı hemen koruyabilir.

## Önemli sınırlar

- Çıkış için rol veya plan şartı yoktur. İkinci hesap alan açınca üyelik ve izinler yeniden değerlendirilir.
- Çıkış yapmak hesap silmekten farklıdır. Sunucu dosyalarını, çalışma alanlarını veya faturalama kayıtlarını silmez.
- Ağda iptal başarısızsa yerel belirteçler silinse bile eski sunucu erişim bilgisi başka bir kontrol iptal edene veya süresi dolana kadar etkin kalabilir. Cihaz kayıpsa veya çevrimdışıyken çıkıldıysa başka açık istemciden **Oturumlar** bölümünü kullanın.
- Yalnızca etkin çalışma alanını değiştirmek hesap e-postasını değiştirmez. Proje sınırları için çalışma alanı başlığını, kimlik sınırları için bu çıkış akışını kullanın.

## Sorun giderme

**Çıkıştan sonra ilk hesap hâlâ görünüyor.** Ekran geçişini bekleyip dosya.dev uygulamasını yeniden açın. İşlem kesildiyse **Ayarlar → Çıkış yap** seçeneğini kullanın. Ardından başka yerde **Oturumlar** bölümünü inceleyin.

**İkinci hesapta Dosyalar boş.** Önce hesap e-postasını kontrol edip etkin alanı değiştirin. Hesap geçerli olsa bile beklediğiniz çalışma alanına üye olmayabilir.

**Önceki yedek ayarları kayboldu.** Hesapları ayırmak için bu sıfırlama bilinçlidir. Yeni kimlik için hedef, medya türü, tarih, boyut, Wi-Fi ve şarj kurallarını yeniden ayarlayın.

**Biyometrik kilit açık kaldı.** Bu tercih hesaba değil kuruluma aittir. Yeni kişi için uygun değilse **Ayarlar → Güvenlik → Biyometrik kilit açma** ayarını kapatın.

## İlgili rehberler

- [Mobilde dosya.dev hesabınızda oturum açın](/account/mobile-sign-in)
- [Oturumları inceleyip iptal edin](/account/sessions)
- [Mobil fotoğraf yedeğini ayarlayın](/files/mobile-photo-backup)
