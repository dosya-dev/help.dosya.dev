---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom’da yayımlama için çalışma alanı seçin",
  "summary": "Lightroom Classic kataloğunu doğru dosya.dev çalışma alanına bağlayın. Cihaz kodunu doğrulayın; yükleme, klasör ve paylaşım izinlerini sağlayın.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua ve apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua üzerinden yerel kaynak incelemesi yapıldı. Lightroom yayımlama için çalışma alanı seçme davranışı üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom çalışma alanı seç",
    "Lightroom Classic kurulumu",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
Çalışma alanı, bağlantı sonrası yayımlama ayarlarında değil, dosya.dev’in tarayıcı onay sayfasında seçilir. Oluşan Lightroom API anahtarı alanın tamamına sabitlenir ve değiştirilemez. Başka alan seçmek için yeniden bağlanın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Lightroom çalışma alanı seçiminin dört adımı: Connect seçip kodu görünür tutun. Normal oturum açıp tarayıcı ve Lightroom kodlarını karşılaştırın. Galerilerin yayımlanacağı çalışma alanı değerini seçin. İzin ver sonrası kontroller sürerken Lightroom’a dönün veya sekmeyi kapatın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Lightroom’da Connect seçip eşleşen kodu görünür tutun” ile başlar. “İzin ver sonrası kontroller sürerken Lightroom’a dönün veya sekmeyi kapatın” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom Classic’te **Connect** seçeneğini seçin. `XXXX-XXXX` kodunu görünür tutun. Eklentinin dosya.dev onay sayfasını açmasını bekleyin.
2. Hesap sahibi olarak oturum açın. Tarayıcı kodunu Lightroom ile karşılaştırın. Bağlantıyı başkası sağladıysa isteği reddedin.
3. **Galerilerin yayımlanacağı çalışma alanı** altında doğru alanı seçin. Etkin dosya.dev alanı uygunsa önceden seçilir. Aksi halde ilk üyelik kullanılır.
4. Kısıtlanmamış rolünüzde **upload_files**, **create_folders** ve **create_share_links** izinlerinin olduğunu doğrulayıp **İzin ver** seçeneğini seçin.
5. **Lightroom Classic'e dön** mesajını okuyun. **İzin ver** sonrasında Lightroom’a dönebilir veya sekmeyi kapatabilirsiniz. Eklenti bağımsız olarak her 3 saniyede bir kontrol edip onaylı anahtarı ve çalışma alanının adını kaydeder.
6. File → Plug-in Manager içinde bağlantı kontrolünü seçin. Bağlı hesap ve çalışma alanı adlarını doğrulayın.

İstek 600 saniye sonra sona erer ve 8 karakterli doğrulama kodu kullanır. Yeni kod için **Connect** seçeneğini seçin. Boş çalışma alanı listesinde **Galeri yayımlayabileceğiniz çalışma alanı yok.** yazar. Ücretsiz hesaplar 3, tüm hesaplar 20 API anahtarı tutabilir. Sınır reddi, **Ayarlar → API anahtarları** altında kullanılmayan anahtarı geçersiz kılmanızı ister. Sonradan alan değiştirmek için bağlantıyı kesip yeniden bağlanmak gerekir.

## Beklenen sonuç

Eklenti, `Lightroom Classic: <device>` adlı anahtarı kaydedip seçilen çalışma alanını bildirir. Yayımlama, yalnızca o alanın izinleri içinde klasör oluşturabilir, dosya yükleyebilir ve galeri bağlantısı oluşturabilir.

## İlgili rehberler

- [API anahtarları oluşturma ve yönetme](/developers/api-key)
- [dosya.dev uygulaması seçme](/account/choose-app)
