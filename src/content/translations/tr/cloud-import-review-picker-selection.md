---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarma seçimini inceleyin",
  "summary": "Göndermeden önce içe aktarılacak tüm kökleri denetleyin; sayfalamayı ve dışa aktarımları hesaba katın, işaretli klasörün tüm alt öğeleri gösterdiğini varsaymayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts ve apps/api/src/lib/cloud-import/discover.ts üzerinden yerel koddan incelendi. “Buluttan içe aktarma seçimini inceleyin” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "buluttan içe aktarma seçimini inceleme",
    "buluttan içe aktarma sağlayıcı denetimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
Seçici, aynı hesapta gezinirken işaretli kökleri korur; işaretli klasörün içini ön kontrol listesi olarak açmaz. Alt öğelerin keşfi yalnızca içe aktarma başladıktan sonra yapılır; kapsam önemliyse klasör içini elle inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Seçim inceleme haritası: sağlayıcı e-postasını doğrulayıp Ana klasörden başlayın. Tüm sayfaları yükleyin; desteklenmeyen ve dönüştürülen sağlayıcı satırlarını not edin. Yanlışları kaldırıp seçili sayısının hemen değiştiğini izleyin. E-posta, kökler ve çalışma alanı kökü hedefi uyuşunca içe aktarın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, sağlayıcı e-postasını doğrulayıp Ana klasörden başlamayla başlar; yalnızca e-posta, kökler ve çalışma alanı kökü hedefi uyuştuğunda içe aktarmayla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Dosya listesinin üstündeki sağlayıcı e-postasını doğrulayın; tutarlı inceleme için **Ana klasör** gezinti yolundan başlayın.
2. Seçebileceğiniz her klasöre girin, tüm sayfalarda **Devamını yükle** kullanın; desteklenmeyen satırları veya sağlayıcıya özgü dışa aktarma uzantılarını not edin.
3. İçe aktarma gezinti yoluyla dönüp istenen kök klasörü işaretleyin; tek işaret tüm alt ağacı kapsar.
4. Yanlış seçilen her dosya veya klasörün işaretini kaldırın; seçicinin altındaki sayının hemen değiştiğini izleyin.
5. Sayıyı kök düzeyindeki listenizle karşılaştırın; altta **İçe aktarma hedefi: çalışma alanı kökü** yazdığını doğrulayın.
6. Yalnızca kaynak e-posta, seçili kökler ve hedef etiketi uyuşuyorsa **İçe aktar** seçin; değilse **İptal** ile temiz başlangıç yapın.

Hizmet, istekte en fazla 500 seçili kök kabul eder; hiç kök seçilmediyse **Select at least one file or folder** ile reddeder. Bu sınır işaretli klasörlerin alt öğelerini sınırlamaz. Pencereyi yeniden açmak veya sağlayıcı hesabını değiştirmek hem gezinmeyi hem seçimi temizler.

## Beklenen sonuç

Gönderilen kökler listenizle birebir aynıdır; sağlayıcıya özgü dönüşümler öngörülmüştür ve alt klasörlerde incelemede atladığınız beklenmedik bölüm yoktur. Başlangıç bildirimi kullanılan hesabı belirtir.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Sağlayıcı dosyalarına göz atın](/integrations/cloud-import-browse-provider)
