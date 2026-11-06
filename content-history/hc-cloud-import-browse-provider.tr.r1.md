---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "tr",
  "revision": 1,
  "title": "İçe aktarmadan önce bağlı bulut hesabına göz atın",
  "summary": "Bağlı sağlayıcıda güvenle dolaşın, seçici etiketlerini ve sayfalamayı anlayın; içe aktarmadan önce uzak klasörler arasında seçiminizi koruyun.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts ve apps/api/src/lib/cloud-import/types.ts üzerinden yerel koddan incelendi. “İçe aktarmadan önce bağlı bulut hesabına göz atın” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor. İçe aktarma denetimi etiketi, 2026-10-22 tarihinde apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx ve apps/web/src/components/cloud-import/connected-accounts-card.tsx üzerinden dar kapsamda yeniden kontrol edildi: sağlayıcı sayfaları sağlayıcıya özgü etiketler, hesap satırları İçe aktar kullanır. Tam makalenin lastReviewed tarihi değişmedi.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "buluttan içe aktarmada sağlayıcıya göz atma",
    "buluttan içe aktarma işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
Sağlayıcı seçicisi Google Drive, OneDrive veya Dropbox için salt okunur dosya listesi sunar. Klasör açmak inceleyebileceğiniz içeriği değiştirir; klasörü işaretlemek, her alt öğeyi açmadan tüm alt ağacı içe aktarmaya seçer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Sağlayıcıya göz atma haritası: ilgili sağlayıcıda içe aktarmayı açıp başlığı doğrulayın. E-postayı eşleştirin; hesap değişince Ana klasöre dönün. Yalnızca aktarılabilir satırları seçip her belge dönüşüm etiketini not edin. Seçili sayısını ve çalışma alanı kökü hedefini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, ilgili sağlayıcıda dosya içe aktarmayı açıp başlığı doğrulamayla başlar; seçili sayısını eşleştirip çalışma alanı kökü hedefini doğrulamayla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sağlayıcı entegrasyon sayfasında o sağlayıcıya ait içe aktarma düğmesini seçin; pencere başlığında amaçladığınız **İçe aktar: Google Drive**, **OneDrive** veya **Dropbox** yazdığını doğrulayın.
2. Hesap seçici varsa göz atmadan e-postayı eşleştirin; hesap değiştirmek gezinti yolunu **Ana klasör** konumuna döndürüp eski seçimi temizler.
3. Girmek için klasör adını seçin; aynı hesaptaki seçimleri kaybetmeden gezinti yolundan **Ana klasör** konumuna dönün.
4. Yalnızca gereken satırları işaretleyin; **İçe aktarılamaz** öğelerini kapalı bırakın. Sağlayıcı belgesindeki **… olarak içe aktarılacak** etiketinin kesin uzantısını not edin.
5. Mevcut liste sağlayıcının tek sayfası olduğundan her göründüğünde **Devamını yükle** seçin. Tamamlanmış boş sayfa **Bu klasör boş.** der.
6. Alttaki seçili sayısını listenizle karşılaştırın; **İçe aktarma hedefi: çalışma alanı kökü** yazdığını doğrulayıp inceleme bitene kadar pencereyi açık tutun.

Sağlayıcı 429 yanıtı mevcut görünümü korur ve “N saniye sonra otomatik olarak yeniden denenecek.” gösterir; yeniden bağlanmak yerine süreyi bekleyin. **Klasörün içeriği listelenemedi** için elle **Yeniden dene** denetimi vardır. **İçe aktarmadan önce bu hesabı yeniden bağlamanız gerekiyor.**, kayıtlı sağlayıcı belirtecinin reddedildiğini belirtir ve ayrı **Yeniden bağlan** akışını gerektirir.

## Beklenen sonuç

Gezinti yolu incelenen uzak yolu belirtir; her işaretli satır seçilen sağlayıcı e-postasına aittir, tüm sonuç sayfaları yüklenmiştir ve alttaki sayı içe aktarılacak köklerle eşleşir. Sonraki keşif alt öğeleri açsa da tek klasör seçimi bir kök sayılır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
