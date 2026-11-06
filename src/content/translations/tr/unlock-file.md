---
{
  "articleId": "hc-unlock-file",
  "locale": "tr",
  "revision": 1,
  "title": "Kilitli dosyayı açın",
  "summary": "Parolayla kilitli bulut dosyasını güncel parolayla açın; beş yanlış denemenin engelini ve kişisel bir saatlik erişimi öğrenin.",
  "category": "files",
  "articleSlug": "unlock-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/file-detail-panel.tsx, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/download-guard.ts ve apps/api/src/pages/api/files/[id]/lock.ts kaynakları incelendi. İstem ve hatalar, işlem örneği başına beş istek/900 saniye sınırı, beşinci yanlışta kaydedilen 900 saniyelik engel, üye başına 3.600 saniyelik belirteç, eski belirteçlerin değiştirilmesi, gizleme/kök klasör kontrolleri ve geçici erişimle kilit kaldırma ayrımı doğrulandı. Yalnız yerel kaynak incelemesi yapıldı; üretim erişim bilgisi girilmedi.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "dosya kilidini açma",
    "dosya ve klasör kısıtları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "b51f124f9ded1a9261e0b30cde5ddf78a0913bfe639e9dcd7cdcb49796fee5cf"
}
---
Parolayla kilitli dosyayı açmak hesabınıza geçici erişim verir; kayıtlı kilidi kaldırmaz veya zayıflatmaz. Dosya ayrıca görünür, atanmış kök klasörünüzün içinde ve çalışma alanı üyeliğinizin izin verdiği bir öğe olmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/unlock-file-workflow-map-2026-10-14.webp" alt="Kilitli satırı açma, parola istemi, hata durumları ve bir saatlik kişisel erişim belirtecini gösteren dosya açma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İstenen dosyayı açın, güncel parolasını bir kez gönderin ve geçici erişiminizle görüntüleyici veya ayrıntı panelinin açıldığını doğrulayın. <a class="workflow-map-full" href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/unlock-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/unlock-file-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde dosyanın satırını, adını veya görüntüleyici işlemini seçin. **Parola** modundaki dosya, önizleme veya ayrıntılar yerine **Dosya kilitli** iletişim kutusunu açar.
2. **“_filename_” adlı dosyaya erişmek için parolayı girin.** metnindeki adı doğrulayın. Böylece doğru parolayı başka klasördeki benzer adlı dosyaya göndermezsiniz.
3. Güncel parolayı **Parolanızı girin** alanına yazıp **Kilidi aç** düğmesine basın. Boş veya yalnız boşluk içeren API isteği `Password is required` ile reddedilir.
4. Başarıdan sonra istediğiniz görünüme devam edin. dosya.dev, o üye ve dosyaya özel 3.600 saniyelik belirteç verir; aynı hesap/dosyanın eski belirtecini değiştirir.
5. Hassas işlemleri yapmadan koşulları yeniden kontrol edin. Geçici açma parola koşulunu sağlar; indirme, düzenleme, paylaşma, taşıma ve silmenin rol, kilit modu ve üst klasör kuralları yine geçerlidir.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Parola erişimini Kilitsiz ve Salt görüntüleme modlarından ayıran dosya.dev erişim iletişim kutusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Geçici parola erişiminde dosya **Parola** modunda kalır. Yalnız ayrı kilit ayarı işlemi **Kilitsiz** seçip kilidi kaldırabilir. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Web istemcisi verilen belirteci mevcut Dosyalar sayfası oturumunda tutar. Yenileme veya yeni tarayıcı oturumu, sunucudaki bir saat dolmasa da istemci belirteci kaybettiğinden tekrar parola sorabilir. Süre dolunca da sonraki kilitli istek parola ister. Başka üye sizin erişiminizi almaz.

Yanlış giriş `Incorrect password` döndürüp alanı temizler. Kayıtlı dosya durumuna bakmadan önce bir Worker işlem örneği aynı dosya/IP için 900 saniyede en fazla beş istek kabul eder. Yerel sınır HTTP 429 ve `Retry-After` başlığıyla `Too many requests` döndürür; sayacı diğer işlem örnekleriyle paylaşılmaz.

Yanlış parolalar ayrıca IP ve geçen süreden bağımsız, sunucuda saklanan dosya hata sayısını artırır. Beşinci yanlış 900 saniyelik engel koyar ama o yanıt hâlâ `Incorrect password` olur. Bu kontrole ulaşan sonraki istekler `Too many attempts, try again later.` alır. Doğru parola, parola değişimi veya kilidin kaldırılması kayıtlı sayacı sıfırlar.

`This file is not locked with a password`, modun gönderimden önce değiştiğini belirtir. `File not found`, gizli veya üyenin kök klasör sınırı dışındaki öğeyi de gizleyebilir. `Access denied`, çalışma alanı üyeliğinin olmadığını belirtir. Bağlantı hatasında **Sunucuya ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.** görünür; bağlantı dönünce yeniden denemeniz için girilen değer korunur.

Satır menüsündeki **Kilidi aç** ile bu erişim istemini karıştırmayın. **Dosya ve klasörleri kilitle** izni olan kişide menü kilit ayarlarını açar; mevcut parola sorulmadan **Kilidi kaldır** seçilebilir. Modu kaldırmak tüm üyeleri etkiler; paylaşım ve senkronizasyon koşulları yeniden değerlendirilir. Parolayı girmek yalnız istekte bulunan üyenin geçici oturumunu etkiler.

## Beklenen sonuç

İstediğiniz dosya görünümü hesabınız için açılır. Kayıtlı mod **Parola** kalır; diğer üyeler kilidi görmeye devam eder. Bir saat dolması veya istemcinin belirteci kaybetmesi, hangisi kilitli isteği önce kimliksiz bırakırsa erişimi sona erdirir.

## İlgili kılavuzlar

- [Dosyaları kilitleme ve gizleme](/files/lock-and-hide)
- [Çalışma alanı ilkeleri](/workspaces/policies)
