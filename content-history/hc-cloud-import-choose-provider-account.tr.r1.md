---
{
  "articleId": "hc-cloud-import-choose-provider-account",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru bulut sağlayıcı hesabını seçin",
  "summary": "Bağlı sağlayıcı hesabını e-postasıyla kesin belirleyin; eski durumu taşımadan geçiş yapıp içe aktarmadan önce kaynağı doğrulayın.",
  "category": "integrations",
  "articleSlug": "cloud-import-choose-provider-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/api/cloud-import.ts ve apps/api/src/pages/api/cloud/accounts/index.ts üzerinden yerel koddan incelendi. “Doğru bulut sağlayıcı hesabını seçin” canlı davranışı denenmedi; bu revizyon yayımlanmayı bekliyor. İçe aktarma denetimi etiketi, 2026-10-22 tarihinde apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx ve apps/web/src/components/cloud-import/connected-accounts-card.tsx üzerinden dar kapsamda yeniden kontrol edildi: sağlayıcı sayfaları sağlayıcıya özgü etiketler, hesap satırları İçe aktar kullanır. Tam makalenin lastReviewed tarihi değişmedi.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "buluttan içe aktarma sağlayıcı hesabı seçimi",
    "buluttan içe aktarma sağlayıcı denetimleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "c85a235d2f45d78181b51de580f78fa9146a2bbe942fbdcfbb9fc248f68ff8ce"
}
---
dosya.dev, bağlı her Google Drive, OneDrive veya Dropbox kimliğini ayrı hesap satırında saklar. Seçici, yalnızca sağlayıcıya ait birden fazla hesap bağlıysa e-posta seçicisi gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" alt="Doğru hesap haritası: Bağlı hesaplarda e-postayı eşleştirin, seçicide aynı e-postayı seçin, geçişte Ana klasöre dönüldüğünü ve seçimin temizlendiğini, içe aktarma başlangıç bildiriminde aynı e-postanın yazdığını doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, Bağlı hesaplarda doğru sağlayıcı e-postasını eşleştirmeyle başlar; içe aktarmayı başlatıp kayıtta aynı e-postayı doğrulamayla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-choose-provider-account-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sağlayıcı kurulum sayfasında **Bağlı hesaplar** bölümünü inceleyin; her satır e-postayı ve ne kadar önce bağlandığını gösterir.
2. Varsa istenen satırdaki **İçe aktar** düğmesini kullanın; satırın hesap kimliği seçicide önceden seçilir.
3. Hesap satırındaki **İçe aktar** yerine sağlayıcı sayfasının genel içe aktarma düğmesini kullandıysanız seçicide eşleşen e-postayı seçin.
4. Geçişten sonra gezinti yolunun **Ana klasör** konumuna döndüğünü, listenin yenilendiğini, seçili sayısının başka hesabın klasör kimliklerini taşımak yerine sıfırlandığını doğrulayın.
5. Seçili sağlayıcı e-postasında tanıyabildiğiniz klasöre veya dosya adına göz atıp yalnızca gereken kökleri seçin.
6. **İçe aktar** seçin; **İçe aktarma başladı** bildiriminde **Kaynak:** sonrasında incelediğiniz e-postanın yazdığını doğrulayın.

Sağlayıcının verdiği hesap adı saklanır; mevcut seçim arayüzü `account_email` kullanır. Belirleyici kimlik olarak o e-postayı kullanın. Hesaplar çalışma alanına değil kişiye bağlıdır; içe aktarma dosya.dev içinde etkin çalışma alanına yazılır. Hesap değiştirmek önceki gezinti yolunu ve işaretleri bilerek temizler.

## Beklenen sonuç

Başlangıç bildirimi ve ilerleme kartındaki kaynak e-posta, entegrasyon sayfasında seçilen hesapla eşleşir. Uzak adlar o kimlikten gelir; geçişte başka bağlı hesabın hiçbir seçimi kalmaz.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Sağlayıcı dosyalarına göz atın](/integrations/cloud-import-browse-provider)
