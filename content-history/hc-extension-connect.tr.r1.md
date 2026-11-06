---
{
  "articleId": "hc-extension-connect",
  "locale": "tr",
  "revision": 1,
  "title": "Save to dosya uzantısını kurun ve bağlayın",
  "summary": "Tarayıcı uzantısını resmî mağaza sayfasından kurun. Hesabınıza bağlantısını onaylayın. Tarayıcıdan kaydedilenlerin gideceği yeri seçin.",
  "category": "extension",
  "articleSlug": "install-and-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Tarayıcı kurulum bağlantıları ve güncel uzantı oturum açma kaynak kodu 2026-10-10 tarihinde incelendi. Yerelde yüklenen gerçek Chrome uzantısı penceresi, güncel onay sayfası ve klasör seçici görüntülendi. Gerçek yalıtılmış API PKCE yetkilendirme/değişim akışı test oturumunu üretti. Görüntü için belirteçler uzantıya yerleştirildi. Mağaza kurulumu ve tarayıcı dönüş aktarımı üretimde veya tüm tarayıcılarda doğrulanmadı.",
  "related": [
    "hc-extension-save",
    "hc-sessions"
  ],
  "keywords": [
    "tarayıcı uzantısı",
    "Save to dosya uzantısı",
    "Chrome uzantısı",
    "Firefox uzantısı",
    "Edge uzantısı",
    "Safari uzantısı",
    "kurulum",
    "bağlama",
    "İzin ver",
    "klasör seçici"
  ],
  "sourceRevision": 2,
  "sourceHash": "add6ec7c0aa6ca1db768dc40a3690a51f2efbdcae1772fba4022bb3b704b5333"
}
---
**Save to dosya** uzantısını [resmî uzantı sayfasındaki](https://dosya.dev/browser-extension/) tarayıcı bağlantılarıyla kurun. Araç çubuğu penceresini açıp **Sign in with dosya** seçeneğini seçin. dosya.dev onay sayfasında bağlantıyı onaylayın. İlk kaydetmeden önce **Saving to** hedefini kontrol edin.

## Başlamadan önce

- dosya.dev hesabınız, normal oturum açma yönteminize ve varsa iki adımlı doğrulamaya erişiminiz olsun.
- Resmî tarayıcı kurulum bağlantısını kullanın. Mağaza kayıtları değişebileceğinden güncel kullanılabilirliği ve gereksinimleri oradan kontrol edin.
- Dosya ekleyebildiğiniz normal çalışma alanı ve klasör seçin. Uzantının hedef listesi Vault çalışma alanlarını dışlar.
- İlk test için zararsız normal web sayfası hazırlayın. Tarayıcı ayarları, uzantı mağazaları ve diğer kilitli sayfalar yakalamayı reddedebilir.

## Adımlar: uzantıyı kurun

1. **Resmî uzantı sayfasını açın.** [Save to dosya](https://dosya.dev/browser-extension/) sayfasında kullandığınız tarayıcıya göre Chrome, Firefox, Edge veya Safari seçin.
2. **Tarayıcının kurulum adımlarını izleyin.** Eklemeden önce uzantının adını ve kaynağını doğrulayın. Safari yardımcı uygulaması kurulduktan sonra Safari Uzantılar ayarlarında etkinleştirme de gerekebilir.
3. **Araç çubuğu penceresini bulun.** Tarayıcının uzantılar menüsünü açıp **Save to dosya** seçeneğini seçin. Destekliyorsa görünür kısayol için araç çubuğuna sabitleyin.
4. **Pencereden başlayın.** **Sign in with dosya** seçeneğini seçin. Bağlantı bitene kadar tarayıcı oturum açma veya onay penceresini açık tutun.

<figure class="help-screenshot">
  <a href="/screenshots/extension-sign-in-2026-10-10.webp">
    <img src="/screenshots/extension-sign-in-2026-10-10.webp" alt="Save to dosya: görsel, metin ve ekran görüntüsü özelliklerinin altında Sign in with dosya düğmesiyle oturum kapalı pencere." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tarayıcı araç çubuğundan Save to dosya açın. <strong>Sign in with dosya</strong> düğmesi pencerenin altına yakındır. <a href="/screenshots/extension-sign-in-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: hesap bağlantısını onaylayın

1. **İstendiğinde dosya.dev oturumu açın.** Kayıtların gideceği hesabı kullanın. Gerekli doğrulamaları tamamlayın. Uzantı, parolanızı kendi penceresinde toplamak yerine dosya.dev hesap akışını açar.
2. **İzin sayfasını okuyun.** Başlık **Save to dosya uzantısını bağla:** ile başlar ve tarayıcı adını içerir. Uzantının klasörlerinize dosya kaydedebileceğini, klasör oluşturabileceğini ve kaydettiği dosyaya paylaşım bağlantısı oluşturabileceğini açıklar.
3. **Bilerek onaylayın.** Bağlamak için **İzin ver**, isteği onaylamadan ayrılmak için **İptal** seçeneğini seçin. Sayfa ayrıca uzantının dosya silemeyeceğini, yeniden adlandıramayacağını, taşıyamayacağını veya hesap, ekip ve faturalandırmayı yönetemeyeceğini belirtir.
4. **Uzantıya dönün.** Tarayıcı dönüşü tamamlayınca pencereyi yeniden açın. Başlıktaki e-postayı ve **Saving to** hedefini kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/extension-consent-2026-10-10.webp">
    <img src="/screenshots/extension-consent-2026-10-10.webp" alt="Connect Save to dosya for Chrome başlıklı onay sayfası: izin listesi, Allow ve Cancel kontrolleri." width="448" height="554" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Ortadaki kartın izinlerini</strong> okuyun. Hesap bağlantısını onaylamak için alttaki <strong>İzin ver</strong> kullanın. <a href="/screenshots/extension-consent-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: kaydetme hedefini seçin

1. **Hedef satırını açın.** **Saving to** altındaki klasör düğmesini seçin. Belirli klasör seçmeden önce varsayılan çalışma alanı hedefi görünebilir.
2. **Sunuluyorsa çalışma alanını seçin.** Birden fazla çalışma alanı varsa seçici görünür.
3. **Klasör seçin.** **Search folders** ile ad arayıp **Folders** listesinden seçin. Hedef seçtikten sonra **Recent** bölümü görünür.
4. **Gerekirse klasör oluşturun.** **New folder here** alanına ad girip artı düğmesini seçin. Yeni klasör hedef olur. Aynı çalışma alanındaysanız güncel hedef klasörün altında, çalışma alanı değiştirdikten sonra kökte oluşturulur.
5. **Satırı doğrulayın.** Amaçlanan çalışma alanı ve klasör görünmelidir. Değişiklik sonraki kaydetmeleri etkiler. Önceden başka yere kaydedilen dosyaları taşımaz.

<figure class="help-screenshot">
  <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">
    <img src="/screenshots/extension-folder-picker-2026-10-10-r2.webp" alt="Search folders, Folders altında Desktop samples ve New folder here alanını gösteren Save to dosya klasör seçicisi." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Mevcut hedef için <strong>Search folders</strong> ve klasör listesini kullanın. <strong>New folder here</strong> ile artı düğmesi yeni klasör oluşturur. <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Pencere hesap e-postanızı, amaçlanan **Saving to** hedefini, **Save visible screenshot** ve **Save selection** kontrollerini gösterir. [Tarayıcıdan kaydetme kılavuzuyla](/extension/save-from-browser) küçük test yapın. Tamamlanan satırı açıp dosyayı dosya.dev içinde kontrol edin.

## Daha sonra bağlantıyı kesme

Bu tarayıcının bağlantısını kesmek için sağ alttaki <strong>Settings</strong> dişlisini açıp <strong>Sign out</strong> seçeneğini seçin. Çıkış uzantıdan kayıtlı hedefi, son kayıt listesini ve bekleyen yakalamaları temizler. Önce bekleyen kaydetmeleri bitirin veya çözün.

dosya.dev üzerinden erişimi geçersiz kılmak için **Profil → Oturumlar** bölümünü açın. Tarayıcı uzantınızın adını taşıyan oturumu bulup sonlandırın. Web sekmesinden çıkmak, uzantının ayrı oturumunu sonlandırmakla aynı değildir.

## Sınırlamalar

Tarayıcı izinleri ile hesap onayı ayrıdır. Hesap sayfasındaki İzin ver dosya.dev bağlantısını kurar. Tarayıcı belirli siteden görsel kaydetmek için ayrıca izin isteyebilir. Yalnızca görev için gereken site erişimini verin.

Uzantı normal depolamaya kaydeder. Vault çalışma alanlarını seçmez. Tüm tarayıcı yedeği, yer imi senkronizasyon aracı veya tam sayfa arşiv dışa aktarıcısı değildir. Görüntüler Chrome tarayıcısını gösterir. Diğer tarayıcılarda kurulum ve izin istemleri farklıdır.

## Sorun giderme

**Hesap sayfasında Bu bağlantı eksik yazıyor.** Oturum açmayı uzantı penceresinden yeniden başlatın. Onay URL adresini yer iminden veya elle kopyalayarak açmayın.

**Bağlantı iptal edildi veya istekle eşleşmedi.** Sign in with dosya ile yeniden başlayıp yeni pencereyi tamamlayın. Önceki dönüş sekmesini tekrar kullanmayın.

**Eski derlemede Choose a folder çalışmıyor.** Uzantıyı güncelleyin. Güncel kod hedefi oturum açtıktan sonra hazırlar. Seçici ilk yakalamadan önce açılabilir. Eski derlemeler bu satırı hedefsiz bırakabiliyordu.

**Çalışma alanı yok veya klasör eksik.** Hesap e-postasını ve normal çalışma alanı erişimini kontrol edin. Vault dışlanır. Seçici klasör listesini bir saate kadar önbellekte tutabilir. Yeni klasör eksikse yenilemeyi bekleyin veya gereken klasörü seçiciyle oluşturun.

**Pencerede yanlış hesap var.** Sağ alttaki Settings → Sign out seçeneğini kullanın. Amaçlanan hesapla yeni bağlantı başlatın.

## Sık sorulan sorular

### API anahtarı gerekir mi?

Hayır. Uzantı kendi hesap onaylı oturum açma akışını kullanır. API anahtarları Zapier gibi diğer araçlar içindir.

### Dosyalarımı silebilir mi?

Uzantı bağlantısı silme, yeniden adlandırma veya taşıma izni vermez. Onaylamadan önce gerçek izin sayfasını inceleyin.

### Her proje için klasörü değiştirebilir miyim?

Evet. Sonraki kaydetmeden önce Saving to hedefini açıp başka hedef seçin.

## İlgili kılavuzlar

- [Tarayıcıdan görsel, metin ve ekran görüntüsü kaydetme](/extension/save-from-browser)
- [Etkin oturumları inceleme](/account/sessions)
