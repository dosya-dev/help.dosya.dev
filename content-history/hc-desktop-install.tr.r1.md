---
{
  "articleId": "hc-desktop-install",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasını kurup oturum açın",
  "summary": "İşletim sisteminize uygun masaüstü uygulamasını indirin, mevcut hesabınızda oturum açın. Klasör senkronizasyonu kurmadan önce çalışma alanını kontrol edin.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-10 tarihinde mevcut yerel macOS masaüstü uygulaması 3.1.1 ile ayrı gerçek API üzerinde oturum açma ve çalışma alanı seçimi doğrulandı. Gerçek oturum açma ve çalışma alanı görüntüleri incelendi. Resmî indirme adımları kontrol edildi. Windows, Linux, mağaza kurulumu ve üretimde oturum açma denenmedi. Görsel ve tekrarlanan metinler rehberin mevcut görev adımları ve ekran görüntüsü konusu üzerinden incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "masaüstü",
    "kurulum",
    "indirme",
    "macOS masaüstü",
    "Windows masaüstü",
    "Linux masaüstü",
    "oturum açma",
    "çalışma alanı"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
dosya.dev uygulamasını [resmî masaüstü indirme sayfasından](https://dosya.dev/desktop/#downloads) indirin. Sisteminize uygun paketi kurup dosya.dev hesabınızda oturum açın. Dosya yüklemeden veya senkronizasyon klasörü eklemeden önce kenar çubuğunun üstündeki çalışma alanı seçicisini kontrol edin.

## Başlamadan önce

- dosya.dev hesabınız ve normalde kullandığınız oturum açma yöntemi hazır olsun. İki adımlı doğrulama açıksa kimlik doğrulama uygulamanız veya gereken diğer adım elinizin altında olsun.
- İndirme sayfasındaki güncel gereklilikleri kontrol edin. Kurucu sürümleri, desteklenen sistemler ve mağazalar değişebilir. Sayfadaki seçenekleri kullanın.
- İlk senkronizasyon için küçük örnek klasör seçin. Kurulum ve oturum açma bilgisayardaki her klasörü otomatik eşleştirmez.
- Kurumunuz yazılım kurulumunu yönetiyorsa onaylı sürecini izleyin.

## Adımlar: indirin ve kurun

1. **Resmî indirme bölümünü açın.** [Get the app](https://dosya.dev/desktop/#downloads) sayfasına gidin. Sayfa tarayıcınıza göre sistem seçer. Yanlışsa **Windows**, **macOS** veya **Linux** kullanın.
2. **Bu bilgisayara uygun paketi seçin.** Sisteminiz için gösterilen indirme veya mağaza seçeneğini kullanın. Yalnızca dosya adına göre seçmek yerine mimariyi ve sistem gerekliliklerini kontrol edin.
3. **Uygulamayı kurun.** Windows’ta indirilen kurucunun adımlarını izleyin. macOS’ta disk görüntüsünü açıp uygulamayı Uygulamalar’a kopyalayın ve oradan açın. Linux’ta sayfadaki paket adımlarını izleyin. AppImage çalıştırma izni, Debian paketi sistemin paket kurucusunu gerektirir. Mağaza kurulumunda mağazanın adımlarını izleyin.
4. **Beklenmeyen kurucu uyarısını kontrol edin.** Kaynağı doğrulayıp sayfadaki **Checksum and requirements** adımlarıyla SHA-512 sağlama toplamını karşılaştırın. Doğrulama başarısızsa resmî sayfadan yeni kopya indirin. Uyuşmayan paketi kullanmayı bırakın.
5. **dosya.dev uygulamasını açın.** Tanıtım ekranlarını izleyin veya oturum açmaya geçmek için **Tanıtımı atla** seçeneğini seçin.

## Adımlar: oturum açıp çalışma alanını kontrol edin

1. **Mevcut hesabınızı kullanın.** **Tekrar hoş geldiniz** ekranında **E-posta** ve **Parola** girip **Oturum aç** seçeneğini seçin. Sağlayıcı kullanıyorsanız ilgili **Google ile devam et**, **GitHub ile devam et** veya **Apple ile devam et** düğmesinin tarayıcı akışını tamamlayın.
2. **Ek doğrulamayı tamamlayın.** Hesabın iki adımlı doğrulama istemi görünürse izleyin. Eksik adımı aşmak için başka hesap oluşturmayın. Ayarladığınız kurtarma yöntemini kullanın veya destekle iletişime geçin.
3. **Hesabı kontrol edin.** Oturum açınca adınız ve e-postanız kenar çubuğunun altında görünür. Kullanmak istediğiniz dosyaların hesabına ait olduklarını doğrulayın.
4. **Hedef çalışma alanını kontrol edin.** Üstteki çalışma alanı adından istediğinizi seçin. Ekip alanının izinleri ve depolama sınırları kişisel alanınızdan farklı olabilir.
5. **Sonraki işi seçin.** Göz atmak için **Dosyalar**, elle aktarmak için **Yükle**, yerel klasör eşleştirmek için **Senkronizasyon** kullanın. Önemli çalışma klasörünü eklemeden önce senkronizasyon kurulum rehberini izleyin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="E-posta ve parola alanları, oturum açma düğmesi ve sağlayıcı seçenekleriyle masaüstü oturum açma ekranı." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Oturum aç</strong> düğmesi e-posta ve parola alanlarının altındadır. Sağlayıcı düğmeleri aynı ekranın daha altındadır. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Sol üstte Help guide samples çalışma alanı, sol altta örnek hesapla oturum açılmış masaüstü genel bakışı." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Aktarmadan önce <strong>sol üstteki çalışma alanını</strong> ve <strong>sol alttaki hesabı</strong> kontrol edin. Kenar çubuğunda Dosyalar, Yükle ve Senkronizasyon bulunur. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Genel bakış açılır. Kenar çubuğu doğru hesabı, seçici istediğiniz çalışma alanını gösterir. **Dosyalar** bölümünü açıp o alanın klasörlerini tanıdığınızı doğrulayın. Yeni hesapta boş dosya listesi normaldir.

Başarılı oturum açma, senkronizasyon kurulumu için ilk adımdır. Klasör eşleştirmesini ayrıca ekleyip doğrulayın. Bu adımlar yerel klasör seçmez.

## Sınırlamalar

Görüntüler mevcut macOS uygulamasını geçici örnek hesapla gösterir. Kurucu pencereleri ve izin istemleri platforma ve kurulum kaynağına göre değişir. Bu rehberde sağlayıcıyla oturum açma ve her sistemin kurucusu denenmedi.

Hesapta oturum açma ve bulut işlemleri ağ gerektirir. Senkronizasyon aktarımı seçilen çalışma alanının erişimine ve kullanılabilir depolamasına da bağlıdır. Normal masaüstü klasör senkronizasyonu ve **Vault** ayrı akışlardır. Senkronizasyon klasörü seçmek onu Vault klasörü yapmaz.

## Sorun giderme

**İndirme yanlış sistem için.** Get the app içinde doğru platformu seçin. Yeniden indirmeden önce mimari gerekliliklerini kontrol edin.

**Oturum açma reddediliyor.** E-postayı ve normal yöntemi doğrulayın. Parolalı hesapta **Parolanızı mı unuttunuz?** kullanın. Sağlayıcı hesabında ilgili düğmeyi deneyin. Gerekiyorsa ekrandaki iki adımlı doğrulamayı izleyin.

**Oturum açmada bağlantı hatası var.** Bilgisayarın çevrimiçi olduğunu, VPN, proxy veya güvenlik duvarının dosya.dev bağlantılarına izin verdiğini doğrulayın. [Hizmet durumunu](https://status.dosya.dev/) kontrol edip bağlantı gelince yeniden deneyin.

**Genel bakışta yanlış dosyalar var.** Hesap e-postasını ve çalışma alanı seçicisini kontrol edin. Ekip alanı yoksa sahibinden üyeliğinizi ve izinlerinizi doğrulamasını isteyin.

**Sağlayıcının tarayıcı akışı bitiyor ama uygulamada oturum açılmıyor.** dosya.dev uygulamasına dönün. Tarayıcının uygulamayı yeniden açmayı önerip önermediğine bakın. Uygulamadaki oturum açma düğmesinden yineleyin. [Desteğe](https://dosya.dev/contact/) hata ve işletim sistemini bildirin. Parola, doğrulama kodu veya oturum belirteci paylaşmayın.

## Sık sorulan sorular

### Masaüstü için yeni hesap gerekir mi?

Hayır. Web uygulamasında kullandığınız hesabı kullanın.

### Oturum açmak bilgisayarımın klasörlerini yükler mi?

Hayır. Elle yüklemek için dosya seçin veya belirli yerel klasör için senkronizasyon çifti oluşturun.

### Kişisel dosyalarla ekip dosyaları arasında geçebilir miyim?

Çalışma alanı seçicisini kullanın. Her senkronizasyon çiftini kurmadan önce kontrol edin.

## İlgili rehberler

- [Masaüstü senkronizasyonunu kurun](/desktop/sync-folder)
- [Masaüstü senkronizasyon modu seçin](/desktop/sync-modes)
- [Etkin oturumları inceleyin](/account/sessions)
