---
{
  "articleId": "hc-cancel-account-deletion",
  "locale": "tr",
  "revision": 1,
  "title": "Planlanmış hesap silme işlemini iptal edin",
  "summary": "Hesabı ve depolanan dosyaları korumak için 30 günlük kurtarma süresi içinde silme işlemini iptal edin; daha önce iptal edilen aboneliğin neden yeniden başlamadığını öğrenin.",
  "category": "account",
  "articleSlug": "cancel-account-deletion",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/profile/delete.tsx, apps/web/src/components/deletion-banner.tsx, apps/api/src/pages/api/me/delete-cancel.ts, apps/api/src/pages/api/me.ts ve apps/api/src/lib/account/preview.ts içinde doğrulandı. Üretim hesabında, e-postada veya faturalandırma sağlayıcısında işlem yapılmadı. Kaynak düzeltmesi, 2026-10-22 tarihinde apps/api/src/pages/api/me.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/pages/api/me/delete.password.unit.test.ts, apps/web/src/pages/profile/delete.tsx, apps/api/src/lib/account/preview.ts ve apps/api/src/lib/account/purge.ts üzerinden dar kapsamda kontrol edildi: planlama, çağrıyı yapan erişim bilgisini ve aynı cihaza bağlı erişim bilgilerini korurken diğerlerini geçersiz kılar. Yıkıcı çalışma alanı kapsamı, sahip olunan ve başka üyesi olmayan alanlardır. Tam makale inceleme tarihi ve mevcut görseller asıl kapsamını korur. Hesap veya faturalandırma işlemi yapılmadı.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "hesap silme işlemini iptal etme",
    "30 günlük kurtarma süresi",
    "dosya.dev hesabını kurtarma",
    "bulut depolama hesabını silme"
  ],
  "sourceRevision": 7,
  "sourceHash": "8505dfacfacf4c356fe1b3dede74e98ffdec251bfde91d4f9ef473f4c0f1b1ff"
}
---
Hesap silme işlemini onayladığınızda silme **30 gün** sonra gerçekleşmek üzere planlanır; dosyalar hemen silinmez. Yeniden oturum açtığınızda dosya.dev, kesin silme tarihini ve kalan gün sayısını gösteren kalıcı bir bant görüntüler. İptal işlemi açıkça yapılmalıdır: son bir dosyayı indirmek için oturum açmanız silme işlemini kendiliğinden iptal etmez.

Planlanan tarihten önce **Silme işlemini iptal et** seçin. İptal işlemi silme zaman damgalarını ve deneme sayacını temizler, henüz kullanılmamış silme kodlarını geçersiz kılar ve hesabı, uygun çalışma alanlarını ve dosyaları yerinde tutar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" alt="Son tarihten önce kalıcı tarih bandını ve Profil içindeki Silme işlemini iptal et kontrolünü kullanarak silinmesi planlanan hesabı kurtarma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bantta gösterilen planlı tarihi okuyun, silme sayfasını açın ve 30 günlük süre hâlâ etkin durumdayken iptal edin. <a class="workflow-map-full" href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-account-deletion-workflow-map-2026-10-14-dark.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## Adımlar

1. Silinmesi planlanan hesabı kullanın. Silmeyi planlayan oturum veya belirteç ve bağlı erişim bilgileri etkin kalır; diğer tarayıcı oturumları, mobil belirteçler ve bağlı uzantı erişim bilgileri geçersiz kılınır. Planlamayı yapan tarayıcı oturumunda yeniden oturum açmadan devam edin. Başka cihazdaysanız o hesapta oturum açın.
2. Banttaki şu metni okuyun: **Hesabınız [date] tarihinde silinmek üzere planlandı — [n] gün kaldı.** Bağlantısındaki **Silme işlemini iptal et** seçeneğine tıklayın.
3. **Profil → Hesabı sil** sayfasında **Silme işlemi planlandı** yazdığını ve aynı tarihin gösterildiğini doğrulayın. Ayrıca **Henüz hiçbir şey silinmedi.** ifadesi bulunur.
4. **Silme işlemini iptal et** seçeneğini seçin. Silme işlemini durdurmak için e-posta kodu veya parola onayı gerekmez.
5. **Silme işlemi iptal edildi — Hesabınız silinmeyecek.** onayını bekleyin.
6. Planlanan silme bölümünün temizlendiğini doğrulayın. Hesap durumu yenilendikten sonra genel bant kaybolmalıdır; geçici olarak görünmeye devam ederse sayfayı bir kez yenileyin.
7. Erişimin sürdüğünü doğrulamak için beklediğiniz bir çalışma alanını ve bilinen bir dosyayı açın.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Silme işlemi iptal edilecek hesabın e-posta adresini doğrulamak için Profil kimlik bilgileri referansı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>İptalin doğru hesaba uygulandığından emin olmak için yeni oturum açtıktan sonra profil e-posta adresini doğrulayın. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Tam boyutlu ekran görüntüsünü açın</a>.</figcaption></figure>

## İptal işlemi neleri korur?

Silme önizlemesi, hesapla birlikte yok edilecek çalışma alanlarındaki çöp kutusundaki dosyalar dâhil dosyaları sayar. Başka birinin çalışma alanına yüklediğiniz dosyalar bu silme sayımına dâhil değildir ve bir tombstone kimliği altında korunur. Temizleme işlemi başlamadan iptal ederseniz hesap ve hâlâ mevcut olan verileri olduğu gibi kalır.

Hesap silme işlemi planlandığında, kurtarma süresi boyunca ücret alınmaması için Stripe aboneliği de hemen iptal edilmeye çalışılır. **Silme işlemini iptal etmek aboneliği yeniden başlatmaz.** Hesabı kurtardıktan sonra Faturalandırma'yı açıp yeni bir aboneliğe veya başka bir ücretli kapasiteye ihtiyaç olup olmadığını kontrol edin.

Son tarihte saatlik temizleme kalıcı silmeyi başlatabilir. Hesap ve hesabın sahibi olduğu, başka üyesi bulunmayan çalışma alanlarının verileri silindikten sonra destek ekibi bu iptal işlemiyle bunları geri getiremez. Son saati beklemek yerine gösterilen planlı tarihi son tarih kabul edin.

## Sorun giderme

**Bu hesap için planlanmış bir silme işlemi yok.** iletisi, sunucuda bekleyen bir zaman damgası bulunmadığı anlamına gelir. Profili yenileyin ve oturum açtığınız e-posta adresini doğrulayın; silme işlemi iptal edilmiş veya tamamlanmış olabilir.

Bant görünmeye devam ederken düğme başka bir hata verirse normal bir tarayıcı oturumunda hesabınızla oturum açarak yeniden deneyin. API anahtarları hesap silme işlemini iptal edemez. Destek ekibine başvururken parolaları, silme kodlarını veya oturum çerezlerini paylaşmadan planlanan kesin tarihi ve hata metnini kaydedin.

## Beklenen sonuç

Silme bandı ve planlanan tarih kaybolur, hesaba ve kalan bulut dosyalarına erişim sürer; Faturalandırma da ücretli hizmeti yeniden başlatmanız gerekip gerekmediğini doğru biçimde gösterir.

## İlgili kılavuzlar

- [Profil ayarlarını güncelleyin](/account/profile-settings)
- [Oturumları inceleyin](/account/sessions)
