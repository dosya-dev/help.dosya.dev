---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "tr",
  "revision": 1,
  "title": "Bağlı Lightroom kataloglarını inceleyin",
  "summary": "Lightroom katalog bağlantılarını bilgisayar, bağlanmadan beri geçen süre ve son kullanıma göre inceleyin. Eski kayıtları eşleşen anahtarı geçersiz kılmadan belirleyin.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts ve apps/api/src/lib/lightroom/connect.ts üzerinden yerel kaynak incelemesi yapıldı. Hesap genelindeki tablo üretimde açılmadı.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom bağlantılarını incele",
    "Lightroom Classic kurulumu",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
**Entegrasyonlar → Lightroom Classic** web sayfası, eklentinin bağlantı akışında oluşturulan katalog erişim bilgilerini listeler. Tablo hesap genelindedir. Etkin çalışma alanını değiştirmek, görünen Lightroom bağlantı satırlarını değil, alttaki galeri tablosunu etkiler.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Lightroom bilgisayarını eşleştiren, bağlantı yaşını ve Son kullanım’ı okuyan, eski katalog satırını kaydeden dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lightroom bilgisayarını eşleştiren, bağlantı yaşını ve Son kullanım’ı okuyan, eski katalog satırını kaydeden dört adım. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Lightroom onayında kullanılan dosya.dev hesabıyla oturum açıp **Entegrasyonlar → Lightroom Classic** sayfasını açın.
2. **Lightroom bağlantılarınız** altında her **Bilgisayar** adını hâlâ kontrol ettiğiniz Lightroom Classic kurulumuyla eşleştirin. Ad, anahtar etiketinde `Lightroom Classic:` sonrasından gelir.
3. Bilgisayar adının altındaki göreli bağlantı yaşını okuyun. Anahtar oluşturulmasıyla katalog kullanımını ayırın. Bu, katalog dosyasının değil, API anahtarının oluşturulma zamanıdır.
4. **Son kullanım** değerini son yayımlama etkinliğiyle karşılaştırın. **Hiçbir zaman**, kayıtlı bağlantının henüz kimlik doğrulamalı kullanımının kaydedilmediğini belirtir.
5. **Henüz katalog bağlı değil. Bağlamak için aşağıdaki adımları izleyin.** yazıyorsa başka bağlantı başlatmadan önce doğru dosya.dev hesabını açtığınızı doğrulayın.
6. İşlem menüsünü kullanmadan önce tam olarak eski bilgisayar satırını kaydedin. Katalog bağlantılarında benzer cihaz adları olabilir. Geçersiz kılma anında uygulanır.

Yeni Lightroom bağlantısı, kısıtlanmamış çalışma alanı üyeliği ve `upload_files`, `create_share_links`, `create_folders` izinlerini gerektirir. Onay akışı API anahtarı da oluşturduğundan hesap anahtar sınırına tabidir.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Bağlı Lightroom kataloglarını inceleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlı Lightroom kataloglarını inceleme referansı: kamera diyaframı çizimli Lightroom Classic entegrasyonu başlık kartı. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Her etkin Lightroom kurulumunun, makul bağlantı ve son kullanım zamanlarıyla tanınabilir bilgisayar satırı vardır. Bilinmeyen, yinelenen veya eski kayıtlar, etkin alanın galerileriyle karıştırılmadan bilinçli geçersiz kılma için belirlenir.

**Bağlantılarınız yüklenemedi. Yeniden deneyin.**, anahtar listesi isteğinin başarısız olduğunu belirtir. Tüm katalogların bağlantısının kesildiğini kanıtlamaz. Oturum açıkken yenileyin. Değişiklikten önce satır adlarını koruyun.

## İlgili rehberler

- [API anahtarları oluşturma ve yönetme](/developers/api-key)
- [dosya.dev uygulaması seçme](/account/choose-app)
