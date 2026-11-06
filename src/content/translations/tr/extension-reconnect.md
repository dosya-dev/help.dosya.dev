---
{
  "articleId": "hc-extension-reconnect",
  "locale": "tr",
  "revision": 1,
  "title": "Uzantıdan çıkış sonrası Save to dosya bağlantısını yeniden kurun",
  "summary": "Yeni tarayıcı yetkilendirmesi başlatın. dosya.dev onay sayfasını onaylayın. Yeniden yakalamadan önce hesabı ve kaydetme klasörünü doğrulayın.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx ve apps/web/src/pages/connect/extension.tsx üzerinden yeni PKCE dönüşü, beş dakikalık bekleyen istek süresi, onay etiketleri, sınırlı erişim ve dönüş sonrası kimlik kontrolleri doğrulandı. Yalnızca yerel kaynak kodu kanıtı kullanıldı. Üretim isteği yapılmadı.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "Save to dosya yeniden bağlama",
    "tarayıcı uzantısı çıkış yapıldı",
    "uzantı oturumu süresi doldu",
    "Sign in with dosya oturumu",
    "uzantı yetkilendirme"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
Uzantı web sitesinden ayrı dosya.dev oturumu tutar. Pencere oturum kapalı ekrana dönünce veya desteklenen tarayıcı bildirimi **Signed out of dosya** ve **Sign in again from the popup** diyorsa yeniden bağlayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Oturumu kapalı uzantı penceresinden dosya.dev hesap onayına ve geri gelen Saving to hedefine bağlantı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oturumu kapalı pencereden başlayın. Yeni dosya.dev isteğini onaylayın. Dönünce hesap e-postasını ve <strong>Saving to</strong> satırını inceleyin. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Yeniden bağlamadan önce

- Yakalamaların gideceği dosya.dev hesabının oturumunu açın. Geçiş anahtarı veya iki adımlı doğrulamayı da tamamlayın.
- Uzantıyı kurulu olduğu tarayıcı profilinde açın. Başka profilin uzantı depolaması ve oturumları ayrıdır.
- Hesap bağlantısı geri gelene kadar başarısız öğeyi olduğu gibi bırakın. Aksi halde yeniden deneme **Signed out** ile sonuçlanır.

## Adımlar: hesabı yeniden bağlayın

1. Tarayıcı araç çubuğundan **Save to dosya** penceresini açıp **Sign in with dosya** seçeneğini seçin.
2. Tarayıcı `api.dosya.dev` ve `app.dosya.dev` erişimini sorarsa iki dosya.dev kaynağını onaylayın. Reddetmek oturumu kapalı bırakır ve **dosya needs permission to reach api.dosya.dev to save files** gösterir.
3. Açılan sekme veya pencerede normal dosya.dev oturumunu açın. Uzantı onaylı sonucu alır. Hesap sayfasına girilen parolayı hiç almaz.
4. **Save to dosya uzantısını bağla:** başlığında tarayıcı adını kontrol edin. Erişim listesini inceleyip **İzin ver** seçeneğini seçin. Bağlantı dosya kaydedebilir, klasör oluşturabilir, kaydettiği dosyaya paylaşım bağlantısı oluşturabilir. İçerik silemez, yeniden adlandıramaz, taşıyamaz veya hesap, ekip, faturalandırma yönetemez.
5. Pencereye dönün. Safari sekme dönüşü önce **Save to dosya bağlantısı kuruldu** ve **Bu sekmeyi kapatabilirsiniz.** gösterir. Sekmeyi kapatıp araç çubuğu penceresini yeniden açın.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Hesap e-postası, Saving to hedefi ve iki tarayıcı yakalama düğmesiyle bağlı Save to dosya penceresi." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Başarılı dönüş oturum ekranının yerine hesap e-postasını, hedef seçiciyi ve kaydetme kontrollerini getirir. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Geri gelen oturumu doğrulayın

Başlıktaki e-postayı, ardından tam **Saving to** çalışma alanı ve klasörünü okuyun. Süresi dolan belirteç genelde önceki hedef tercihini tarayıcıda bırakır. Ancak bağlantı kesikken klasör yeniden adlandırılmış, kaldırılmış veya erişilemez olmuş olabilir.

Zararsız bir görünür ekran görüntüsü alıp **Recent saves** satırını izleyin. Yeşil işaret bulut yüklemesinin tamamlandığını gösterir. Bitmiş satırı seçmek dosyayı dosya.dev üzerinde açar. Başarısız öğelerde **Retry now** kalır. Yalnızca yeni hesap ve hedef doğru olduktan sonra deneyin.

## Beklenen sonuç

Araç çubuğu penceresi amaçlanan e-postayı, erişilebilir **Saving to** konumunu ve etkin yakalama kontrollerini gösterir. Küçük test klasöre bir kez ulaşır ve tamamlanmış Recent saves satırından açılır.

## Yeniden bağlantı bitmiyorsa

**Pencere hâlâ oturum açma sayfasını gösteriyor.** Eski onay yer imi veya dönüş sekmesi yerine güncel **Sign in with dosya** düğmesinden başlayın. Bekleyen deneme beş dakika güncel sayılır. Birini bıraktıysanız bu sürenin geçmesini bekleyip pencereden yeniden başlayın.

**Onay sayfasında Bu bağlantı eksik yazıyor.** Kapatın. Gerekli durum ve dönüş değerleri uzantıdan gelir. Kopyalanmış adres elle düzeltilemez.

**Sayfa Too many requests bildiriyor.** Yetkilendirme bir web oturumu için 15 dakikada 10 denemeye izin verir. Düğmeye tekrar tekrar basmayın. Bu süre geçince deneyin.

**Dönüşte yanlış hesap görünüyor.** Pencerenin **Settings** menüsünden **Sign out** seçeneğini seçin. Amaçlanan hesabı yetkilendirin. Açıkça çıkış yapmak hedefi, son klasörleri, bekleyen yakalamaları ve klasör önbelleğini o kurulumdan temizler. Önce yararlı bekleyen işleri çözün.

**Sonlandırılan oturum yine kapalı duruma dönüyor.** Web uygulamasında **Profil → Oturumlar** altında uzantı oturumunu kontrol edin. Öncekinin bilerek sonlandırıldığını doğrulayıp yeni yetkilendirme başlatın.

## İlgili kılavuzlar

- [Save to dosya kurma ve bağlama](/extension/install-and-connect)
- [Tarayıcı uzantısı hedefini seçme](/extension/extension-save-folder)
- [Etkin oturumları inceleme](/account/sessions)
