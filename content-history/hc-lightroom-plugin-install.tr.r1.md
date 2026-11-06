---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev Lightroom Classic eklentisini kurun",
  "summary": "Lightroom Classic’e dosya.dev eklentisini Adobe Exchange veya ZIP ile kurun. Tarayıcı bağlantısını onaylayıp çalışma alanını doğrulayın. Gereksinim, güncelleme ve bağlantı kurtarma adımlarını inceleyin.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Adobe onayı sonrası Adobe Exchange listesi (https://exchange.adobe.com/apps/cc/206096) 2026-10-22 tarihinde eklendi. 2026-10-14 tarihinde kaynak incelemesi yapıldı. Üretim hesabı veya yerel istemci kurulumu kullanılmadı. Ürün iddiaları src/lib/lightroom-integration.ts, src/pages/integration/lightroom.astro, apps/lightroom/scripts/build.sh, apps/lightroom/dosya.lrdevplugin/Info.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua, apps/lightroom/tests/account_test.lua, apps/lightroom/tests/errors_test.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/repo.ts, apps/api/src/lib/share/create.ts, apps/lightroom/tests/static_test.lua, apps/lightroom/tests/final_fix_test.lua, apps/api/src/pages/api/lightroom/connect/start.ts ve apps/api/src/pages/api/lightroom/connection.ts ile kontrol edildi. Dış istemci adımları https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html ile karşılaştırıldı. Açık/koyu süreç şemaları, belgelenmiş denetim ve sonuçları gösterir; yakalanmış arayüz görüntüsü değildir.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Classic eklentisi kur",
    "dosya.lrplugin eklentisi",
    "Plug-in Manager kurulumu",
    "Lightroom bağlantısının süresi doldu",
    "Lightroom Classic 10 kurulumu",
    "Adobe Exchange listesi"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Ücretsiz **dosya.dev** eklentisini macOS veya Windows’ta **Lightroom Classic 10 veya yenisine** kurun. Adobe Exchange’de listelenir. Aynı eklenti ZIP olarak da sunulur. İki yoldan biriyle kurup bağlantıyı tarayıcıda onaylayın. Bulut uygulaması Lightroom desteklenmez.

## Adobe Exchange’den kurun

Resmî [Adobe Exchange dosya for Lightroom Classic listesini](https://exchange.adobe.com/apps/cc/206096) açıp ücretsiz eklentiyi kurun. Creative Cloud masaüstü uygulaması Lightroom Classic eklentisini kurar. Elle çıkarılacak veya eklenecek klasör yoktur. Açıksa Lightroom Classic’i yeniden başlatıp aşağıda 2. adımla devam edin.

## Veya ZIP ile kurun

dosya.dev’den [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) indirin. Paketlenmiş sürüm **0.1.0** olur. ZIP’i açıp `dosya.lrplugin` klasörünü kalıcı, okunabilir yerel dizine taşıyın. Örneğin kişisel dizininizde Lightroom eklenti klasörü kullanın. Lightroom eklentiyi bu konumdan çalıştırır. Sonradan taşımak veya silmek kurulmuş kaydı bozar. ZIP veya Lua dosyasını değil, çıkarılan klasörü seçin. Depodaki geliştirme klasörü `.lrdevplugin`, yayımlanan kurulum klasörü `.lrplugin` adını kullanır.

dosya.dev hesabı ve üyeliğinizin **Dosya yükle**, **Klasör oluştur**, **Paylaşım bağlantısı oluştur** izinlerini sağladığı çalışma alanı gerekir. Klasörle sınırlı üyelik, tüm alanı kapsayan bağlantıyı onaylayamaz. Eklenti mevcut depolama planınızı kullanır. Adobe depolama alanı eklemez. Ücretsiz planda en fazla **5 etkin paylaşım bağlantısı** ve galeri bağlantısında en fazla **7 gün** vardır. Ücretli planlarda bu bağlantı sınırları kalkar. Depolama ve çalışma alanı yükleme ilkeleri yine fotoğraflara ve asıllara uygulanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Lightroom kurulumu: dosya.lrplugin klasörünü çıkarın. Plug-in Manager’a ekleyin. Tarayıcı kodunu onaylayıp çalışma alanını kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Connect... kullanmadan önce yayımlanan klasörü ekleyin. Check connection, hesabı ve hedef çalışma alanını doğrular. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: eklentiyi ekleyip bağlayın

1. ZIP ile kurduysanız Lightroom Classic’te **File → Plug-in Manager** bölümünü açın. **Add** seçeneğini seçip `dosya.lrplugin` klasörünü bulun ve seçin. Adobe Exchange ile kurduysanız yalnızca **File → Plug-in Manager** bölümünü açın.
2. Kurulu eklenti listesinde **dosya.dev** seçeneğini seçin. Status alanını kontrol edin. Lightroom kapattıysa etkinleştirin. dosya.dev panelinde önce **Not connected**, **Connect...**, **Check connection** ve **Disconnect** denetimleriyle **dosya account** görünmelidir.
3. **Connect...** seçeneğini seçin. Lightroom **Connect to dosya** ve **Waiting for approval in your browser, code …** gösterir. Tarayıcıda dosya.dev onay sayfası açılır. Oturum açıp isteğin az önce başlattığınız istek olduğunu kontrol edin. Kodu karşılaştırıp galeriler için çalışma alanını seçin. Yalnızca o isteği onaylayın. dosya.dev parolası eklentiye değil, tarayıcıya girilir.
4. Beklerken Lightroom’u açık tutun. İstek **10 dakika** sonra sona erer. Normal kontrol aralığı **3 saniye** olur. İptal veya ret o denemeyi durdurur. Başarıda **Connected to dosya** ve **Connected as …, workspace …** görünür.
5. **Check connection** seçeneğini seçin. Başarılı kontrolde **dosya connection works** yazar. Hesap, çalışma alanı ve depolama kullanımı yenilenir. Yayımlamadan önce yanlış alanı düzeltin.

Onay, seçilen çalışma alanına sabit, tam erişimli ve API erişimi açık ayrı bir anahtar oluşturur. Hesabın API anahtarı sınırından sayılır. Ayarlanmış geçerlilik süresi yoktur. Lightroom, gizli değeri parola hizmetiyle saklar. Gizli olmayan bağlantı bilgileri eklenti tercihlerinde kalır. Anahtar rol izinlerini genişletemez. Bu akışa elle başka API anahtarı yapıştırmayın.

## Sonucu doğrulayın

Plug-in Manager’ı kapatıp açın. **dosya.dev** seçeneğini seçip **Check connection** işlemini yeniden çalıştırın. Hesap ve çalışma alanı doğru kalmalıdır. Kurulum ve yetkilendirme tek başına fotoğraf galerisi oluşturmaz.

Yayımlamayı ayrıca doğrulamak için **Publish Services** altında **dosya.dev** hizmetini ayarlayın. Test yayımlama koleksiyonu oluşturup gizli bilgi içermeyen fotoğraf ekleyin. **Publish** seçeneğini seçin. İlgili alanda oluşan dosyayı/galeriyi doğrulayın. İkinci hizmet **dosya Archive (originals)**, asılları ve XMP yardımcı dosyalarını arşivler. Lightroom kataloğunu veya düzenleme geçmişini yedeklemez. Normal katalog yedeğinizi tutun.

## Kurulum veya bağlantı hatalarını düzeltin

| Gördüğünüz | Yapılacak işlem |
| --- | --- |
| dosya.dev Plug-in Manager’da yok | Classic kullandığınızı doğrulayın. Adobe Exchange’de Creative Cloud’un kurulumu bitirdiğini kontrol edip Classic’i yeniden başlatın. ZIP’te dosyayı çıkarıp gerçek `dosya.lrplugin` dizinini ekleyin. Taşındıysa yeni kalıcı konumunu ekleyin. |
| **The connection request expired. Start again.** | Connect... ile yeni kod alıp on dakikada onaylayın. Süresi dolmuş sekmeyi kullanmayın. |
| **The connection was declined in the browser.** | Yalnızca bu çalışma alanı bağlantısını onaylamak istediyseniz yeniden başlayın. |
| **This connection request was already used. Start again.** | Lightroom’da yeni istek başlatın. Yetkilendirme tek kullanımlıktır. |
| API anahtarı sınırı reddi | **Profil → API anahtarları** altında kullanılmayan anahtarı geçersiz kılın veya plan sınırını inceleyip tekrar bağlanın. Tarayıcı ve eklenti sınırı açıklar. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Geçersiz kılmanın kasıtlı olduğunu kontrol edip yeniden bağlanın. Başarısız kimlik doğrulamalı kontrol, eski yerel gizli değeri temizler. |
| **Could not reach dosya securely (…)** | Sistem saatini, sertifika güvenini, URL/ağ filtrelerini ve HTTPS bağlantısını kontrol edin. Sertifika kontrollerini aşmayın. |
| **Network problem talking to dosya (…)** | Bağlantıyı düzeltip yeniden deneyin. Geçici kontrol hataları süre dolana kadar denenir. Sertifika hataları düzeltilmelidir. |

**dosya troubleshooting** altında **Write a debug log (keys and passwords are never written)** tanılama kaydını açar. Bildirime tam hatayı, eklenti ve Classic sürümlerini ekleyin. API anahtarının gizli değerini paylaşmayın.

## Güncelleme, devre dışı bırakma veya kaldırma

Eklenti içi güncelleyici yoktur. Adobe Exchange ile kurduysanız Creative Cloud masaüstü uygulamasından güncelleyin veya kaldırın. ZIP’te yeni resmî ZIP’i indirin. Etkin yayımlama/arşiv işini bitirip Classic’ten çıkın. Kurulu klasörü aynı konumda yeni çıkarılan paketle değiştirin. Lightroom’u açıp sürümü ve Check connection sonucunu doğrulayın. Araç takımı kimliği değişmez. Kodu yeniden kurmak bağlantıyı geçersiz kılmaz veya çevrimiçi dosyaları kaldırmaz. Yeni sürüm çalışana kadar eski paketi tutun.

Kaydı devre dışı bırakmak veya kaldırmak, Lightroom’un eklentiyi çalıştırmasını durdurur. Sunucu anahtarını geçersiz kılmaz. Tam bağlantı kesme için önce **Disconnect** seçeneğini seçin. Onay **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** der. Çevrimdışıyken sunucuda silme başarısız olsa da eklenti yerel anahtarı unutur. Bağlantı dönünce ayrılmış anahtarı dosya.dev’de geçersiz kılın. Mevcut galeri ve bağlantıları çevrimdışı yapmak için ayrıca yönetmelisiniz. Yerel eklenti klasörünü kaldırmak bu dosyaları silemez.

## Beklenen sonuç

Classic yayımlanmış eklentiyi yükler. Check connection, doğru dosya.dev çalışma alanını tanımlar. Yayımlama ve asıl arşivleme, kurulum kontrolünden sonra sizin başlattığınız ayrı işlemler olarak kalır.

## İlgili rehberler

- [Lightroom yayımlama hizmetini ayarlama](/integrations/lightroom-configure-publish-service)
- [dosya.dev uygulaması seçme](/account/choose-app)
