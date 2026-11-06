---
{
  "articleId": "hc-first-upload-share",
  "locale": "tr",
  "revision": 1,
  "title": "İlk dosyanızı yükleyip paylaşın",
  "summary": "Zararsız bir örnek dosya yükleyin, bulut kopyasını doğrulayın. Paylaşım bağlantısı oluşturup göndermeden önce alıcı görünümünü test edin.",
  "category": "uploading",
  "articleSlug": "first-upload-and-share",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Bu uçtan uca akış, 2026-10-12 tarihinde yerel olarak doğrulanmış güncel yükleme ve paylaşım akışlarıyla karşılaştırıldı. Ekran görüntüleri, yalıtılmış tamamlanmış yükleme ve bağlantı oluşturma kontrollerinden alındı. 2026-10-23 tarihli dar kapsamlı kaynak kontrolünde, apps/web/src/pages/uploads.tsx dosyasının bırakma alanında upload.action.selectFiles ve upload.action.selectFolder etiketlerini kullandığı doğrulandı. Yalnızca seçici etiketleri Select files ve Select folder olarak güncellendi. Üretim ortamında yükleme yapılmadı.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "ilk yükleme",
    "ilk dosyayı paylaş",
    "yükle ve paylaş",
    "paylaşım bağlantısını test et",
    "alıcı görünümü",
    "başlangıç"
  ],
  "sourceRevision": 2,
  "sourceHash": "79b3ae5cabce8b1c871df65217f3bb0a4f27d86f92c820fa9d78cb5d10da50e0"
}
---
Bu kısa akışta, cihazınızdaki zararsız bir örnek dosyayı yükleyip alıcının açabildiğini test edersiniz. Önemli içerikleri göndermeden önce çalışma alanını, yükleme iznini ve paylaşım ayarlarını doğrulayabilirsiniz.

## Başlamadan önce

- Tanıyabileceğiniz ve açabileceğiniz küçük, gizli bilgi içermeyen bir örnek dosya kullanın.
- İstenen çalışma alanını seçip kenar çubuğunun üstündeki adını kontrol edin.
- Rolünüzün yüklemeye ve paylaşım bağlantısı oluşturmaya izin verdiğinden emin olun.
- Alıcının dosyayı indirip indiremeyeceğini, bağlantıya parola gerekip gerekmediğini ve ne zaman sona ereceğini belirleyin.
- Açık oturumunuzun erişim sorunlarını gizlememesi için alıcı testinde gizli tarayıcı penceresi kullanın.

## Adımlar: örneği yükleyip doğrulayın

1. **Yüklemeler** sayfasını açın.
2. **Yükleme seçenekleri** altında hedef klasörü doğrulayın. **Kök (en üst düzey)**, çalışma alanının en üst düzeyidir.
3. **Dosya seç** seçeneğini seçin. Örneği seçip tarayıcı sekmesini açık tutun.
4. Yükleme satırında **Bitti** yazmasını bekleyin.
5. **Dosyayı görüntüle** veya **Klasörüne git** seçeneğini seçin.
6. **Dosyalar** sayfasında adı, boyutu ve hedefi doğrulayın. Biçimi önizlemeyi destekliyorsa örneği açın.

<figure class="help-screenshot"><a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Tamamlanan bulut kopyasını doğrulamak için Bitti durumundaki örnek dosyayı ve Dosyayı görüntüle işlemini gösteren dosya.dev yükleme kuyruğu." width="1160" height="460" loading="lazy" decoding="async" /></a><figcaption>**Bitti** yazmasını bekleyin. Paylaşmadan önce **Dosyayı görüntüle** veya **Klasörüne git** ile saklanan sonucu doğrulayın. <a href="/screenshots/upload-completed-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: paylaşım bağlantısını oluşturup test edin

1. Doğruladığınız dosyada **Paylaş**, ardından **Bağlantıyla** seçeneğini seçin.
2. **Bağlantı süresi** ayarını inceleyin. Parola, salt görüntüleme veya indirme sınırı gerekiyorsa **Gelişmiş ayarlar** bölümünü açın.
3. **Bağlantı oluştur** seçeneğini seçin.
4. **Paylaşım bağlantısı oluşturuldu** altında gösterilen URL’nin tamamını kopyalayın.
5. Gizli tarayıcı penceresi açıp URL’yi yapıştırın.
6. Alıcı sayfasında doğru dosyanın gösterildiğini ve parola ya da seçtiğiniz diğer erişim koşullarının uygulandığını doğrulayın.
7. Test başarılıysa bağlantıyı gönderin. Mümkünse parolayı ayrı bir kanaldan iletin.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Alıcı URL’sini, kopyalama denetimini ve Tamam düğmesini gösteren dosya.dev Paylaşım bağlantısı oluşturuldu iletişim kutusu." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Oluşturulan URL’nin tamamını kopyalayıp oturum açılmamış gizli pencerede test edin. Bağlantıyı kaydettikten sonra **Tamam** seçeneğini seçin. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Örnek, istenen çalışma alanındaki **Dosyalar** sayfasında görünür. Test ettiğiniz URL, açık oturumunuza gerek kalmadan doğru alıcı sayfasını açar. Ayarladığınız parola, geçerlilik süresi, salt görüntüleme veya indirme sınırı uygulanır.

## Sınırlar ve güvenlik kontrolleri

- **Bitti**, yüklemeyi doğrular. Dosyayı seçmek veya kısmi ilerleme görmek yeterli değildir.
- Herkese açık bağlantılar başkalarına iletilebilir. Yalnızca dosyaya uygun erişim ayarlarını uygulayın.
- Kendi test indirmeniz, ayarlanan indirme hakkından düşebilir.
- Paylaşım bağlantısının parolası, o alıcı erişimini korur. Normal depolamayı Vault şifrelemesine dönüştürmez.
- Bağlantının kullanılabilirliği; geçerlilik süresine, geçersiz kılınmasına, indirme sınırlarına, kaynak dosyaya ve çalışma alanı ilkelerine bağlıdır.

## Sorun giderme

**Yükleme Bitti durumuna geçmiyor.** Kuyruktaki hatayı okuyun. Bağlantıyı, boş depolama alanını, hedefe erişimi ve çalışma alanı ilkelerini kontrol edin. Sunuluyorsa yalnızca yüklenemeyen öğeyi yeniden deneyin.

**Paylaş kullanılamıyor.** Yüklemenin bittiğini, dosyanın etkin çalışma alanında olduğunu ve rolünüzün paylaşım bağlantısı oluşturmaya izin verdiğini doğrulayın. Çalışma alanı ilkesi de bağlantıları kapatabilir.

**Gizli pencere testi beklenmedik erişim istiyor.** Bağlantı ayarlarına dönün. Herkese açık bağlantı, belirtilen alıcılara gönderim veya parola ile korunan bağlantı seçeneklerinden hangisini oluşturduğunuzu doğrulayın.

**Bağlantı yanlış dosyayı açıyor.** **Paylaşıldı** sayfasında URL’yi geçersiz kılın. İstenen dosyaya dönüp yeni bir bağlantı oluşturun. Yanlış URL’yi göndermeyin.

**Test başarılı ama alıcı bağlantıyı açamıyor.** URL’yi yeniden kopyalayıp kesilmediğini doğrulayın. **Paylaşıldı** sayfasında durumunu ve geçerlilik süresini kontrol edin. Parola varsa alıcının doğru parolayı ayrı bir kanaldan aldığını doğrulayın.

## İlgili rehberler

- [Dosya ve klasör yükleme](/uploading/files-and-folders)
- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Paylaşım bağlantısına parola ekleme](/sharing/password-link)
- [Açılamayan paylaşım bağlantısında sorun giderme](/sharing/unavailable-link)
