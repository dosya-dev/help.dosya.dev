---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "tr",
  "revision": 1,
  "title": "Lightroom galerisinde tam çözünürlükte indirmeyi yönetin",
  "summary": "Lightroom galerisinde tam boyutlu indirme veya salt görüntüleme seçin. Üstveri işlemini doğrulayıp alıcının tüm deneyimini test edin.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts ve apps/api/src/lib/share/visibility.ts ile karşılaştırıldı. Üretim davranışı sorgulanmadı. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom galeri indirmeleri",
    "Lightroom galeri ayarları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
**Downloads** menüsü, galeri paylaşım bağlantısının kilit modunu denetler. **Clients can download full size**, `none`; **View only, no downloads** ise `view_only` kullanır. İkincisi, indirme işlemlerini engellerken herkese açık önizlemeye izin verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Lightroom indirmelerinde dört adım: Hedefte Edit Gallery açıp müşteri bağlantısını not edin. Üstveri kaldırmayı yalnızca uygun indirmelere uygulayın. Galeriyi gizli pencerede test edip önizlemeyi indirmeden ayırın. Ayar güncelleme hatasını okuyun; nedeni giderdikten sonra yeniden deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Hedef koleksiyonda Edit Gallery açıp müşteri bağlantısını not edin” ile başlar. “Ayar güncelleme hatasını okuyun; yalnızca nedeni giderdikten sonra yeniden deneyin” ile biter. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İstenen yayımlama koleksiyonuna sağ tıklayıp **Edit Gallery** seçeneğini seçin. Başlığı ve mevcut müşteri bağlantısını doğrulayın.
2. **Downloads** altında alıcılar asılları kaydedebilecekse **Clients can download full size**, yalnızca önizleme için **View only, no downloads** seçeneğini seçin.
3. İndirmeler açıksa **Remove photo metadata from downloads** ayarını belirleyin. Sunucunun biçimi güvenle yeniden yazabildiği indirilebilir çıktıları değiştirir.
4. Galeri ayarlarını kaydedin. Mevcut galeriler hemen güncellenir. Yayımlanmamış koleksiyon ayarı ilk yayımlamada uygular.
5. Bağlantıyı gizli tarayıcıda açıp görünen alıcı denetimlerini deneyin. Salt görüntüleme, önizlemeyi sunmaya devam etmeli ama dosyaları indirmeye izin vermemelidir.
6. Davranış değişmediyse Lightroom’da `Gallery settings were not updated: <error>` mesajını okuyun. Çalışma alanı veya bağlantı reddini giderip yeniden kaydedin.

**Tam boyut ne demek?** İndirilen, galeri için saklanan dosyanın tamamıdır. Yayımlama hizmetinin varsayılanında bu, kameradaki asıl değil; kalite 85 ve uzun kenarı en fazla 2560 piksel olan JPEG çıktısıdır.

**Tam kilit yoktur.** Lightroom’un bu iki seçenekli menüsü `full_lock` ayarlamaz. Galeri parolası **Set password...** ile ayrıca belirlenir. Mevcut tam kilitli bağlantılar, normal indirme modu karşılaştırmasıyla daha düşük kilit moduna indirilmez.

**Üstveri kapsamı.** Üstveri kaldırma, Lightroom kataloğuna veya önceden oluşturulmuş bulut kaydına değil, indirmelere uygulanır. Hizmetin güvenle yeniden yazamadığı biçimler, yanıltıcı bir gizlilik güvencesiyle sunulmak yerine reddedilebilir.

## Beklenen sonuç

Güncel galeri fotoğraf önizlemesini sürdürür. Tam boyutlu indirme sunar veya salt görüntülemeyi uygular. Seçilen üstveri kuralı, uygun indirmelere uygulanır.

## İlgili rehberler

- [Lightroom galerisi yayımlama](/integrations/lightroom-publish-gallery)
- [Paylaşımı parolayla koruma](/sharing/password-link)
