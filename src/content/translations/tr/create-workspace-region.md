---
{
  "articleId": "hc-create-workspace-region",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı oluşturun ve depolama konumunu seçin",
  "summary": "Otomatik oluşturulan kişisel çalışma alanını öğrenin. Başka çalışma alanı oluşturup dosya eklemeden önce kalıcı depolama konumunu seçin.",
  "category": "workspaces",
  "articleSlug": "create-and-choose-region",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde mevcut İngilizce çalışma alanı oluşturma akışı ayrı sahip hesabıyla doğrulandı. Canlı görüntüde konum kataloğu arandı, Sydney Australia seçilip form gönderildi. API üzerinden yeni çalışma alanının default_region ap-southeast-2 olduğu doğrulandı, iki çalışma alanlı seçiciden yeniden açıldı. Güncel kaynak API testleri önerilen konumları, geçerli ve bilinmeyen bölge kodlarını, yedek seçimi, sahip üyeliğini, depolama tahsisini, çalışma alanı sınırlarını ve oluşturma sonrası konum değişikliğinin reddini kapsar. Bu makale için bölgeler arası dosya geçişi ve üretimde nesne yerleşimi denenmedi. Görsel ve tekrarlanan metinler rehberin mevcut görev adımları ve ekran görüntüsü konusu üzerinden incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi.",
  "related": [
    "hc-navigate-web-app",
    "hc-invite-team",
    "hc-upload-files",
    "hc-webdav-connect"
  ],
  "keywords": [
    "çalışma alanı oluşturma",
    "depolama konumu",
    "depolama bölgesi",
    "çalışma alanı seçici",
    "Sydney bölgesi",
    "çalışma alanı depolama sınırı",
    "veri konumu"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3712fbdbb1da8eb4dedb75ef66158e1539e5a2ab3f5aad8d5147150b96937e5"
}
---
Her yeni hesap için otomatik kişisel çalışma alanı oluşturulur. dosya.dev, ilk konumu kayıt isteğinin coğrafi önerisine göre seçer. Konum bilgisi yoksa platformun yedek konumu kullanılır.

Ek çalışma alanı oluştururken depolama konumunu formda seçersiniz. Bu alan için seçim sabittir. Yeni dosyalar çalışma alanının konumunu kullanır. Alanı oluşturmadan ve coğrafi veya sözleşmeye dayalı gereklilikleri olan verileri yüklemeden önce konumu kontrol edin.

## Başlamadan önce

- Web uygulamasında oturum açıp ayrı çalışma alanı gerekip gerekmediğine karar verin. Dosyalar, ekip ve ilkeler bir arada kalabiliyorsa mevcut alanda klasör yeterli olabilir.
- Ayırmayı düşündüğünüz depolama alanını tahmin edin. İsteğe bağlı çalışma alanı depolama sınırı, formda görünen ayrılmamış miktarı aşamaz.
- Konumu kendi işleyiş, sözleşme ve yasal gerekliliklerinize göre seçin. Şehir etiketi tek başına belirli bir yasaya veya standarda uygunluk belgelemez.
- Yeni çalışma alanının adını ve konumunu doğrulamadan dosya yüklemeyin. Çalışma alanı oluşturulduktan sonra konum değiştirilemez.

## İlk kişisel çalışma alanınızı tanıyın

Parolayla veya desteklenen kimlik sağlayıcısıyla kaydolurken hesapla birlikte **Personal** adlı çalışma alanı oluşturulur. Doğrulama veya sağlayıcıyla oturum açma sonrasında karşılama akışı bu alanı açar.

İlk konumu kayıt formunda seçmezsiniz. dosya.dev, kayıt isteğinden elde edilen en yakın katalog önerisini kullanır. Belirli konum gerekiyorsa ilgili dosyaları yüklemeden önce o konumda başka çalışma alanı oluşturun.

## Adımlar: başka çalışma alanı oluşturun

1. Sol kenar çubuğunun üstündeki mevcut çalışma alanı adını seçin.
2. **Çalışma alanı oluştur** seçeneğini seçin. **Çalışma alanı genel bakışı** bölümünden de başlatabilirsiniz.
3. En fazla 80 karakterlik, açık bir **Çalışma alanı adı** girin. Önizleme kutusunda seçicide görünecek baş harfler gösterilir.
4. Hesabınızdaki diğer alanlardan ayırmak için bir renk seçin.
5. **Depolama konumu** altındaki öneriyi inceleyin. Belirli kayıt için şehir, ülke veya bölge koduyla arayıp ilgili satırı seçin.
6. İsterseniz GB cinsinden **Depolama sınırı** girin. Hesabın kullanılabilir alanı içinde bu çalışma alanına özel sınır istemiyorsanız **Sınırsız** olarak bırakın.
7. Adı, seçilen konumu ve ayrılan miktarı inceleyip **Çalışma alanı oluştur** seçeneğini seçin.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Onboarding samples adı girilmiş ve depolama konumu Sydney Australia seçilmiş yeni çalışma alanı formu." width="448" height="780" loading="lazy" decoding="async" /></a>
  <figcaption>Arama kataloğu şehir veya ülkeye göre daraltır. Bu ayrı örnekte Sydney, <strong>ap-southeast-2</strong> bölge koduna karşılık gelir. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

Oluşturulunca dosya.dev yeni çalışma alanını etkinleştirip genel bakışını açar. Boş alanda ilk yükleme ekranı görünür. Dosya eklemeden önce kenar çubuğunun üstündeki çalışma alanı adını doğrulayın.

## Sonucu doğrulayın

1. Seçiciyi yeniden açmak için çalışma alanı adını seçin.
2. Yeni adın **Çalışma alanlarınız** altında etkin işaretiyle göründüğünü doğrulayın.
3. **Ayarlar** bölümünü açıp çalışma alanı genel bakışını inceleyin. Konum değiştirilebilir alan değil, çalışma alanı bilgisi olarak görünür.
4. Ad ve konum doğruysa zararsız bir örnek dosya yükleyin.
5. Seçiciden başka alana geçip her birinin kendi dosyalarını, depolama kullanımını, üyelerini ve ayarlarını koruduğunu doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Help guide samples ve Onboarding samples adlarıyla etkin çalışma alanı işaretini gösteren seçici." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Etkin işareti sonraki yükleme veya ayar değişikliğinin hedefini doğrular. Bağlam değiştirmek dosyaları bu çalışma alanları arasında aktarmaz. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Yeni çalışma alanı seçicide görünür, etkinleşir ve bilgilerinde oluştururken seçilen konumu gösterir. Kendi boş dosya ağacı, üyeliği ve ayarlarıyla başlar. Doğrulanmış örnek yüklemeye hazırdır.

## Konum seçme

Konum çalışma alanı düzeyinde seçilir. Bu alana yüklenen her normal dosya alanın konumuyla etiketlenir. Seçici kayıtları kıtaya göre gruplar, şehir, ülke veya bölge koduyla aramaya izin verir.

Önceliğiniz gecikmeyse yakın konum kullanın. Birlikte çalışanların yerini ve kurumunuzun gerekliliklerini de düşünün. İsteğin aktarım yolu ile kalıcı çalışma alanı depolaması için seçilen konum farklıdır. Yakın ağ uç noktası, seçilen çalışma alanı konumunu değiştirmez.

Web formu bilinmeyen bölge kodunun seçilmesini önler, API de bilinmeyen kodları reddeder. Konum listesi yüklenmezse form, çalışma alanı oluşturmayı sürekli engellemek yerine sunucunun mevcut önerisini seçmesine izin verebilir. Konum önemliyse kataloğu bekleyip açıkça seçim yapın.

## Depolama sınırları ve sahiplik

İsteğe bağlı sınır, çalışma alanının kullanabileceği depolama miktarını kısıtlar. Hesaba alan eklemez. Oluşturma ekranında plan toplamı ve henüz ayrılmamış miktar görünür. Kalanı aşan değer reddedilir.

Oluşturan kişi çalışma alanının sahibi olur. Sonra **Ekip** bölümünden üye davet edip uygun roller atayın. Çalışma alanı rolleri hesapları birleştirmez, başka alandan dosya kopyalamaz.

Hesaplar ve planlar kişinin sahip olabileceği çalışma alanı sayısını sınırlayabilir. Bu sınır nedeniyle oluşturma reddedilirse aynı formu tekrar tekrar göndermek yerine kullanılmayan alanları veya planı inceleyin.

## Sorun giderme

**Çalışma alanı oluştur düğmesi kullanılamıyor.** Boş olmayan ad girip yüklenen listeden konum seçin. Katalog yüklenmediyse **Yeniden dene** seçeneğini kullanıp yüklenmesini bekleyin.

**Gereken konum görünmüyor.** Şehir, ülke ve bilinen bölge koduyla arayın. Gerekliliklerinizi karşıladığını doğrulamadan benzer adlı şehri seçmeyin. Katalog gereken konumu sunmuyorsa özel destekle iletişime geçin.

**Depolama sınırı reddediliyor.** Görünen ayrılmamış miktarı aşmayan pozitif sayı girin. Çalışma alanı sınırı hesap planının ötesinde kapasite oluşturamaz.

**Çalışma alanını yanlış konumda oluşturdum.** Başka dosya yüklemeden durun. Konum sabittir, çalışma alanı ayarlarında değiştirilemez. Verileri yeniden düzenlemeden önce çalışma alanının adını ve gerekliliğinizi belirterek özel desteğe başvurun. Etiket değiştirmenin mevcut baytları taşıdığını varsaymayın.

**Eski dosyalarım yok.** Yeni çalışma alanı kendi dosya ağacıyla başlar. Seçiciyi açıp önceki alana dönün. Oluşturmak veya alan değiştirmek dosyaları taşımaz.

**Çalışma alanı oluştur görünmüyor.** Hesap veya plan sahiplik sınırına ulaşmış olabilir ya da mevcut arayüz kısıtlı olabilir. **Çalışma alanı genel bakışı** bölümündeki işlemi inceleyin. Neden açık değilse destekle iletişime geçin.

## Sık sorulan sorular

### Çalışma alanı konumunu sonra değiştirebilir miyim?

Hayır. Mevcut web uygulamasında konum, çalışma alanı oluşturulduktan sonra sabittir. Konum değişiklikleri reddedilir.

### Çalışma alanı değiştirmek mevcut dosyaların depolandığı yeri değiştirir mi?

Hayır. Etkin görünümü değiştirir. Mevcut dosyalar ilk çalışma alanında kalır.

### İsteğe bağlı depolama sınırı daha fazla alan satın alır mı?

Hayır. Hesaptaki kullanılabilir miktar içinde üst sınır atar. Toplam hakkı plan ve faturalandırma denetimleri belirler.

### İlk çalışma alanım neden bu seçici olmadan oluşturuldu?

Kayıt, kişisel çalışma alanını otomatik oluşturup istekteki önerilen konumu kullanır. Belirli konum gerekiyorsa yüklemeden önce başka çalışma alanı oluşturun.

## İlgili rehberler

- [Web uygulamasında gezinme](/account/navigate-web-app)
- [Çalışma alanına kişi davet edin](/workspaces/invite-team)
- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [WebDAV ile dosya.dev bağlantısı kurun](/integrations/webdav)
