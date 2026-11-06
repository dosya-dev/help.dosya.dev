---
{
  "articleId": "hc-mobile-choose-correct-account",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde doğru hesabı seçin",
  "summary": "Mobilde oturum e-postasını ve etkin çalışma alanını doğrulayın. Önbellek dosyalarını, yedek durumunu veya anlık bildirim yönlendirmesini taşımadan güvenle hesap değiştirin.",
  "category": "account",
  "articleSlug": "mobile-choose-correct-account",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/settings.tsx, apps/mobile/app/profile.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/purge.ts ve çalışma alanı deposu testleri üzerinden yerel olarak incelendi. Canlı hesap geçişi yapılmadı.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil doğru hesabı seç",
    "mobil kurulum ve izin ayrıntıları",
    "dosya.dev yardımı",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6105c55d4f89082379e031b5d2d004571e12cfbaa7b72085b94f40d9203ea026"
}
---
dosya.dev mobil uygulamasında aynı anda tek hesabın oturumu açıktır. Yüklemeden, özel bildirim açmadan veya yedekleme ayarlamadan önce hesap kartını ve çalışma alanını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp" alt="Ayarlardaki e-postadan çalışma alanı seçimine, kimlik yanlışsa temiz oturum açmaya giden mobil hesap denetimi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Yükleme ve yedekleme işlerini alacak çalışma alanını seçmeden önce kimliği doğrulayın. <a href="/screenshots/mobile-choose-correct-account-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Ayarlar** bölümünü açın. Üstteki hesap kartında güncel ad/e-posta görünür. Seçip aynı kimliğin **Profil** ekranını açın.
2. **Alan** altında **Çalışma alanlarım** seçeneğini seçin. Salt okunur ekran her alanı, **Sahip**, **Yönetici**, **Üye** veya **Görüntüleyen** rolünü ve katılma zamanını listeler.
3. Sekmeye dönüp başlıktaki çalışma alanı adını inceleyin. Dokunup **Çalışma alanlarınız** listesini açın ve doğru alanı seçin. Seçim sonraki açılışlar için güvenle saklanır.
4. E-posta yanlışsa **Ayarlar** bölümüne dönüp **Çıkış yap** seçeneğini seçin. Çıkış yapmadan kimlik değiştiren oturum içi hesap seçici yoktur.
5. **Tekrar hoş geldiniz** ekranında **Google ile devam et**, **Apple ile oturum aç**, **GitHub ile devam et** seçeneklerinden birini seçin veya doğru **E-posta**/**Parola** bilgilerini girin. **Son kullanım** bu cihazda son başarılı yöntemi gösterir. Sağlayıcının hangi hesabı seçeceğini kanıtlamaz.
6. Doğrulama ve varsa iki adımlı doğrulamadan sonra yedekleme veya dosya açmaya dönmeden hesap kartını ve alan listesini denetleyin.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Hesap ve çalışma alanı kimliği denetimleriyle kullanılan dosya.dev mobil kullanılabilirlik referansı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Oturum kimliğini doğrulamadan önce güncel tutulan mobil sayfadan yükleyin. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Çalışma alanı ve hesap değişimi farklıdır. Alan değiştirmek oturumu korur, iki saniye **Çalışma alanı değiştiriliyor…** mesajını ekranda gösterir. Farklı hesapla oturum açmak önceki sorgu önbelleğini hemen temizler. Sonra etkin alanı, yükleme kuyruğunu, yedek geçmişi/ayarlarını, kişi durumunu, ses geçmişini, Vault oturumunu, önbellek baytlarını ve iOS Dosyalar sağlayıcı bağını siler.

## Beklenen sonuç

**Ayarlar** içindeki e-posta, **Çalışma alanlarım** kayıtları ve başlıktaki çalışma alanı doğru kimliğe aittir. Yeni yüklemeler ve hesap genelindeki bildirimler bu oturumu kullanır.

## Sorun giderme

**Sağlayıcı yanlış kimliği seçti.** Çıkış yapıp aynı sağlayıcıyı yeniden açın. Onun hesap seçicisini kullanın. dosya.dev kendi arayüzünde Google, Apple veya GitHub seçimini değiştiremez.

**Çalışma alanı eksik.** Önce oturum e-postasını doğrulayın. Sonra **Çalışma alanlarım** listesini yenileyin. **Çalışma alanları yüklenemedi.** ve **Tekrar** yükleme hatasını belirtir. **Çalışma alanı yok**, API’nin hiç alan döndürmediğini belirtir.

**Hesap değişince eski içerik kısaca görünüyor.** Ekranı kullanmayı bırakıp uygulamayı yeniden başlatın. Uygulama yeni oturumu göstermeden bellek yanıtlarını temizler. Kalıcı hesap verilerini de mümkün olduğu ölçüde kaldırır.

## İlgili rehberler

- [Doğrulanmış mobil istemciyi yükleme](/account/mobile-install)
- [Hesap değişiminden sonra izinleri inceleme](/account/mobile-permissions)
