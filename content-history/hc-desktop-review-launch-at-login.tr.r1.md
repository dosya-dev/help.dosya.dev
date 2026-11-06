---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "tr",
  "revision": 1,
  "title": "Oturum açıldığında başlatma davranışını inceleyin",
  "summary": "Desteklenen masaüstü derlemelerinde kayıtlı otomatik başlangıcı inceleyin. Bir sistem oturumu testi yapıp eksik veya reddedilen başlangıç ayarının nedenini bulun.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` ve testlerinde başlangıç desteği ve uygulanan durumun işlenmesi incelendi. Üretimde oturum açma döngüsü çalıştırılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü oturum açılışında başlatmayı inceleme",
    "masaüstü uygulama yaşam döngüsü ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
dosya.dev beklenmedik başlıyorsa, başlamıyorsa veya kayıtlı anahtarı yok sayıyor görünüyorsa **Oturum açıldığında başlat** ayarını inceleyin. Tercih işletim sistemi hesabına aittir. Etkin dosya.dev çalışma alanına, aboneliğe veya çalışma alanı rolüne bağlı değildir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Oturum açıldığında başlat anahtarını okuma, sistem oturumunu deneme ve uygulanan sonucu karşılaştırma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Başka masaüstü ayarını değiştirmeden önce anahtarı, dağıtımı ve başlangıç sonucunu tek kontrollü sistem oturumu testinde inceleyin. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- **Senkronizasyon → Ayarlar** bölümünü açıp **Masaüstü uygulaması** bölümünü bulun.
- Kurulu dağıtımı ve sistem sürümünü kaydedin. Mac App Store derlemesi anahtarı macOS 13 ve üstünde destekler. macOS 12’de ve desteklenen sistem sürümü okunamadığında gizlidir.
- Bilgisayardan çıkış yapmadan önce önemli aktarımları bitirin veya duraklatın. Sistemden çıkış etkin işleri keser.
- Fazladan dosya.dev pencerelerini kapatın. Elle oluşturulmuş başka sistem başlangıç kaydı da uygulamayı açıyor mu kontrol edin.

## Adımlar

1. **Oturum açıldığında başlat** ve **Bilgisayarda oturum açtığınızda dosya.dev otomatik başlatılır.** açıklamasını okuyun. Görünen anahtar yalnızca yerel tercih dosyasından değil, sistemin uyguladığı başlangıç kaydından gelir.
2. Ayarı bir kez değiştirip denetimin durulmasını bekleyin. Ayarlardan çıkıp yeniden açın. Uygulama sistemden başlangıç kaydını güncellemesini ister ve uygulanan durumu geri okur. Sistem kaydı reddederse anahtar kapalı kalabilir.
3. Gerçek sistem oturumundan bir kez çıkıp yeniden oturum açarak deneyin. dosya.dev uygulamasından çıkıp yeniden açmak başlangıç kaydı testi değildir.
4. macOS veya Windows’ta arka planın başlaması için birkaç saniye bekleyip tepsi ya da menü çubuğu simgesinden açın. Başlangıç bilerek gizlidir: macOS `wasOpenedAsHidden` bildirir, Windows `--hidden` argümanını kaydeder. Ana pencere odağı almamalıdır.
5. Linux ve Apple dışı mağaza dağıtımlarında kayıt Electron’un normal yardımcısını kullanır. Masaüstü kodundaki açık gizli başlangıç denetimi macOS ve Windows içindir. Linux’u aynı tepsi davranışını varsaymak yerine uygulamanın başlamasına göre değerlendirin.
6. **Senkronizasyon → Ayarlar** bölümünde anahtarın istediğiniz sonuçla uyuştuğunu doğrulayın. Beklenen çiftleri **Genel bakış** içinde kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Başlangıç testi sonrası uygulama ve senkronizasyon çalışma alanının yüklendiğini doğrulayan dosya.dev masaüstü görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Sistem oturumu açılınca arka plan uygulamasını açın. Beklenen çalışma alanını ve çift durumlarını doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Desteklenen derlemede ayar açıkken dosya.dev mevcut sistem hesabı için bir kez kaydolup sonraki oturum açılışında başlar. macOS/Windows’ta tepsi veya menü çubuğundan açana kadar gizlidir. Anahtarı kapatmak istenen başlangıç davranışını kaldırır. dosya.dev hesabından çıkış yapmaz, senkronizasyon çiftlerini kaldırmaz veya dosya silmez.

## Sorun giderme

**Anahtar yok.** Sandbox içindeki Mac App Store derlemesi macOS 12’de veya sürüm okunamazsa gizler. macOS 13 veya üstüne güncelleyin ya da dosya.dev uygulamasını elle açın. Çalışma alanı izinleri denetimi görünür yapmaz.

**Anahtar kapanıyor.** Uygulama sistemin kabul ettiği durumu gösterir. Sistemin başlangıç kaydı denetimlerini ve güvenlik ilkesini kontrol edip bir kez daha deneyin. Sistem reddini elemeden yeniden kurmak gerekmez.

**İki kopya başlıyor gibi.** Ayrı kısayol, zamanlanmış görev veya elle eklenmiş başlangıç öğesini kaldırın. Tek kayıt olarak uygulama anahtarı kalsın. Windows durum okuyucusu eski yürütülebilir kayıt biçimini de tanır. Eski kurulumun nedeni bu olabilir.

**dosya.dev macOS veya Windows’ta başladı ama pencere yok.** Otomatik sistem başlangıcının amaçlanan gizli hâlidir. Tepsi veya menü çubuğu simgesini kullanıp Senkronizasyon genel bakışında hataları inceleyin.

## İlgili rehberler

- [Masaüstü uygulamasını kurup oturum açın](/desktop/install-and-sign-in)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
