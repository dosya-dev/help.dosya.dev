---
{
  "articleId": "hc-password-link",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya paylaşım bağlantısını parolayla koruyun",
  "summary": "Dosya, klasör veya dosya grubu bağlantısını parolayla oluşturup sınayın. Özel alıcı doğrulamasını, kilit açma sınırlarını ve çalışma alanı ilkesi hatalarını ele alın.",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, src/components/share/ShareShell.astro, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/folders/[id]/share.ts ile oluşturma, kilit açma, alıcı kodu ve erişim testleri yerel olarak incelendi. Paylaşım oluşturma izni, kenar boşlukları çıkarılmış sekiz karakter asgarisi, parola zorunluluğu ve tam kilit kuralları, 15 dakikada belirteç ve IP başına beş parola denemesi, 15 dakikalık beş denemeli ayrı alıcı kodu doğrulaması, ayrı 30 dakikalık alıcı/parola izinleri ve biçime göre salt görüntüleme görsel iletimi doğrulandı. Mevcut web ve alıcı görselleri doğruluğunu korur.",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "parolalı dosya paylaşımı",
    "güvenli paylaşım bağlantısı parolası",
    "özel dosya paylaşım bağlantısı",
    "paylaşım parolası yanlış",
    "alıcı doğrulama kodu",
    "30 dakikalık paylaşım erişimi",
    "dosya paylaşım güvenliği"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
Paylaşım bağlantısını oluşturmadan veya göndermeden önce parola ekleyin. Her bağlantının ayarı ayrıdır. Yeni URL’yi korumak aynı dosya veya klasöre giden eski URL’leri değiştirmez.

Gizli değer o herkese açık belirteç üzerinden erişimi denetler. Saklanan öğeyi şifrelemez, alıcıyı belirlemez, çalışma alanı üyeliğini değiştirmez veya indirilmiş kopyayı geri almaz.

## Adımlar: parolalı herkese açık bağlantı oluşturun

1. **Dosyalar** açıp dosya, klasör veya seçili dosya grubunu bulun.
2. **Paylaş**, ardından **Bağlantıyla** açın.
3. **Bağlantı süresi** inceleyin. Geçerlilik süresi ve parola ayrı denetimlerdir.
4. **Gelişmiş ayarlar** açın.
5. **Parola (isteğe bağlı)** alanına paylaşım parolasını girin. Yer tutucu: **En az 8 karakter**.
6. **Salt görüntüleme açık.**, **Remove photo metadata.** veya **İndirme sınırı (isteğe bağlı)** gibi ayrı denetimleri seçin.
7. **Bağlantı oluştur** seçin.
8. **Paylaşım bağlantısı oluşturuldu** altında URL’yi kopyalayıp **Tamam** seçin.

dosya.dev parolanın başındaki ve sonundaki boşlukları çıkarır. Boş olmayan sonuç sekiz karakterden kısaysa **Parola en az 8 karakter olmalıdır.** döner.

Üyenin rolünde **create_share_links** izni gerekir. Çalışma alanı ilkesi **Share links are disabled for this workspace** ile oluşturmayı reddedebilir. Parola zorunlu alanda boş bırakılırsa **Bu çalışma alanındaki her paylaşım bağlantısı için parola gerekli.** döner. **full_lock** bağlantısı da parola gerektirir.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full sharing-dialog password screenshot"><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="Gelişmiş ayarlar açık, Parola alanı maskeli ve korunan URL’yi oluşturmak için Bağlantı oluştur hazır olan Paylaş iletişim kutusu." /></a>
  <figcaption><strong>Bağlantı oluştur</strong> seçmeden önce <strong>Parola (isteğe bağlı)</strong> doldurun. Parola yalnızca oluşturulan URL’ye aittir. <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## İlk kez açan alıcının deneyimini sınayın

1. Bu URL’yi hiç ziyaret etmemiş yeni gizli tarayıcı penceresi açın.
2. Tam bağlantıyı yapıştırın. Kilitli dosya sayfasında **Bu dosya parolayla kilitli** yazar.
3. **Parola** alanına paylaşım parolasını girin.
4. İnsan doğrulama denetimi varsa tamamlayıp **Kilidi aç** seçin.
5. Beklenen dosya adı, klasör veya dosya grubunun göründüğünü doğrulayın.
6. Önizleme ve indirme denetimlerinin bağlantı ayarlarına uyduğunu kontrol edin. Deneme indirmesi, sınırlı indirme bağlantısının bir hakkını tüketebilir.

Doğru parola bu bağlantı belirteci için imzalı 30 dakikalık tarayıcı izni oluşturur. İzin geçerliyken yenileme tekrar parola sormadan devam edebilir. Yeni alıcının görünümünü yeniden üretmek istediğinizde yeni gizli pencereyle deneyin.

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full recipient password-prompt screenshot"><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="Parola alanı ve Kilidi aç işlemi işaretlenmiş, Bu dosya parolayla kilitli diyen herkese açık dosya sayfası." /></a>
  <figcaption>Alıcı bağlantı parolasını girip <strong>Kilidi aç</strong> seçer. Bu, dosya.dev hesabında oturum açmaktan ayrıdır. <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full unlocked-file header screenshot"><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="Parola kabul edilince project-notes.txt gösteren, kilidi açılmış herkese açık dosya sayfası başlığı." /></a>
  <figcaption>Kopyalanan parolayı yanlış URL’de denememek için kilidi açınca öğe adını doğrulayın. <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Parola denemesi sınırlarını anlayın

Parola uç noktası, 15 dakikada paylaşım belirteci ve istemci IP’si başına beş denemeye izin verir. IP’lere dağıtılan tahminlere karşı bağlantıda ardışık hata kilidi de tutar. Hatalar **Parola yanlış. Kontrol edip yeniden girin.** ve **Too many attempts, try again later.** içerir.

Parola çalışmıyorsa tahmin etmeyi bırakın. URL ve parolayı gönderenle bildiğiniz özel kanaldan doğrulayın. Tekrar denemek, kilit süresi bitene veya sahip API üzerinden parolayı değiştirene kadar doğru alıcıyı da engelleyebilir.

Parola büyük/küçük harfe duyarlıdır. Doğrulamadan önce baştaki ve sondaki boşluklar çıkarılır.

## Parolayı belirli alıcı erişimiyle birleştirin

**Paylaş → E-postayla** üzerinde gönderen **Only these people can open it.** seçebilir. Bu kısıtlı bağlantı oluşturur. O zaman URL ve parola yeterli değildir:

1. Alıcı, paylaşımı alan adresi girer.
2. **Kod gönder**, adres davetli olsa da olmasa da aynı genel yanıtı verir. Böylece alıcı listesi keşfedilemez.
3. Davetli adres, 15 dakikada süresi dolan altı haneli kod alır.
4. Kod beş yanlış tahmine izin verir. Süresi dolunca veya beş hatadan sonra yeni kod isteyin.
5. Başarılı doğrulama ayrı 30 dakikalık alıcı izni oluşturur.
6. Bağlantıda parola da varsa sayfa sonra parolayı sorar ve ayrı 30 dakikalık parola izni oluşturur.

İki izin farklı çerez ve imzalı özneler kullanır. E-posta doğrulaması parolanın yerini alamaz. Parola izni de belirli alıcı denetimini atlayamaz.

Herkese açık dosya istekleri farklı davet modeli kullanır. Alıcı URL’si, e-postayla doğrulama kodu göndermeden adresi ilişkilendirir.

## Erişim bilgilerini güvenle iletip saklayın

Mümkünse denenen URL ve tam parolayı ayrı güvenilir kanallardan gönderin. Bağlantı belirli alıcılarla da sınırlı değilse ikisini alan herkes başkasına iletebilir.

İlettikten sonra **Paylaşıldı → Paylaştıklarım** açıp hedefi, parola göstergesini, süreyi, erişim modunu ve indirme ayarını doğrulayın. Aynı öğenin eski bağlantılarını inceleyin. Artık çalışmaması gereken URL’yi geçersiz kılın. Bu işlem belirteci hemen sonlandırır, geri alınamaz.

Parola koruması alıcının kaydettiği indirmeyi kaldırmaz. **Salt görüntüleme açık.** normal indirme denetimlerini kaldırıp uygun içeriği sayfa içinde sunar. JPEG, PNG ve HEIC görselleri, uzun kenarı en fazla 1.600 px olan WebP türevlerine yeniden kodlanır. WebP, AVIF, GIF, SVG, BMP ve ICO özgün verisiyle sayfa içinde sunulabilir. Bu nedenle salt görüntüleme, önizlenebilen her görselde özgün veriyi saklamayı garanti etmez. Görünür içerik yine kaydedilebilir.

## Parolayı sonradan değiştirin veya kaldırın

Güncel web uygulaması mevcut bağlantının parolasını düzenlemez. Web kullanıcıları eski URL’yi geçersiz kılıp yeni parolayla yenisini oluşturur. Yeni bağlantı başka belirteç kullandığından erişim hemen kesilir.

API etkin bağlantıyı yerinde güncelleyebilir. Yeni kilit açmalar yeni parolayı gerektirir. Önceden verilmiş parola izni ise 30 dakikalık ömrünün kalanı boyunca sürebilir. Çalışma alanı ilkesi veya tam kilit parola gerektiriyorsa API güncellemesi parolayı kaldıramaz.

İki süreç için de [Paylaşım bağlantısı parolasını değiştirin](/sharing/share-change-password) rehberini izleyin.

## Sorun giderme

**Parola istemi yok.** Yeni gizli pencere kullanın. Eski korumasız bağlantı yerine korunan URL’yi kopyaladığınızı doğrulayın.

**Doğru parola özel bağlantı hatası veriyor.** Önce belirli alıcının e-posta doğrulamasını tamamlayın. Sunucu paroladan önce alıcı denetimini değerlendirir.

**API ile parola değişti ama bağlantı açık.** Tarayıcıda geçerli 30 dakikalık izin olabilir. Hemen kesmek için bağlantıyı geçersiz kılın.

**Korunan bağlantının süresi dolmuş veya geçersiz kılınmış.** Parola erişimi yenilemez. Gönderen düzenlenebilir etkin bağlantıyı uzatmalı veya geçersiz kıldıktan sonra yenisini oluşturmalıdır.

**Sayfa öğenin kullanılamadığını söylüyor.** Hedef silinmiş, tam kilit arkasına taşınmış veya oluşturandan gizlenmiş olabilir. Sahip hedef durumunu düzeltmeli veya başka bağlantı oluşturmalıdır.

## Beklenen sonuç

Herkese açık bağlantıyı ilk kez açan alıcı, dosya.dev içeriği göstermeden önce bağlantı parolasını girmelidir. İki denetim de açıksa kısıtlı alıcı önce davetli gelen kutusunu kontrol ettiğini kanıtlamalı, ardından parola doğrulamasını tamamlamalıdır.

## İlgili rehberler

- [Güvenli dosya paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Paylaşım bağlantısı parolasını değiştirin](/sharing/share-change-password)
- [Bağlantıyı belirli alıcılarla sınırlandırın](/sharing/named-recipients)
- [Dosya paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
- [Bağlantıyı gizli tarayıcıda sınayın](/sharing/share-preflight-private-window)
