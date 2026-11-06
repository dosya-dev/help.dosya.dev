---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarma hedefini seçin",
  "summary": "Güncel sürümde sağlayıcıdan alınan dosyaların nereye gittiğini doğrulayın. Önce etkin çalışma alanını seçip aktarımdan önce kök hedefi kontrol edin.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx ve apps/api/src/pages/api/cloud/imports/index.ts kaynakları yerelde incelendi. “Buluttan içe aktarma hedefini seçin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "içe aktarma hedefi",
    "buluttan içe aktarma klasörü",
    "içe aktarılacak dosyaları seçme",
    "Google Drive hedefi",
    "OneDrive hedefi",
    "Dropbox hedefi",
    "bulut depolama entegrasyonu",
    "dosya.dev yardımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
Yayımlanmış Google Drive, OneDrive ve Dropbox kurulum sayfaları şu anda `destFolderId=null` iletir. Bu yüzden seçicileri etkin çalışma alanının köküne içe aktarır. Hedef için esas alınacak bilgi alt kısımdaki **İçe aktarma hedefi: çalışma alanı kökü** etiketidir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Hedef seçimi için dört adım: İçe aktarmayı açmadan alıcı dosya.dev çalışma alanına geçin. Üyeliği ve yükleme iznini doğrulayın. Seçicinin alt kısmında hedefin çalışma alanı kökü olduğunu doğrulayın. Tamamlanınca içe aktarılan üst düzey öğeyi etkin çalışma alanında bulun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İçe aktarmayı açmadan alıcı dosya.dev çalışma alanına geçin.” adımıyla başlar. “Tamamlanınca içe aktarılan kök öğesini etkin çalışma alanında bulun.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sağlayıcı entegrasyon sayfasını açmadan önce dosya.dev’de dosyaları alacak çalışma alanına geçin.
2. Rolünüzün oraya yüklemeye izin verdiğini doğrulayın. API, üye olmayanı **Not a member of this workspace**, kısıtlı rolü **No upload permission** ile reddeder.
3. Hesabın **İçe aktar** işlemini seçin. İncelediğiniz tek bir dosya veya klasörü seçip göndermeden önce alt bilgiyi okuyun.
4. Alt kısımda istenen sayının ardından **İçe aktarma hedefi: çalışma alanı kökü** yazdığını doğrulayın. İç içe klasör seçicisi bekliyorsanız durun.
5. **İçe aktar** seçeneğini belirleyip **İçe aktarma başladı** bildirimini bekleyin. Böylece işin çalışma alanı ve null kök hedefi sabitlenir.
6. Tamamlanınca etkin çalışma alanının kökünü açıp içe aktarılan üst düzey dosyayı veya seçili klasörü bulun.

Pencere bileşeni klasör kimliği alabilir; API de hedefin hâlâ mevcut olduğunu doğrular. Ancak yayımlanmış hiçbir sağlayıcı sayfası şu anda bunu iletmez. Yalnızca testlerdeki bileşen desteğine dayanarak iç içe hedef sözü vermeyin. Uzak klasörü seçmek, çalışma alanı kökünde o klasörü oluşturur veya yeniden kullanır; alt öğelerini onun altına eşler.

## Beklenen sonuç

İçe aktarılan öğe etkin çalışma alanı kökünde görünür. Seçili uzak dosya doğrudan oraya gelir. Seçili uzak klasör, alt ağacı arka planda taranan üst düzey klasör olarak görünür.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Buluttan içe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Google Drive’dan içe aktarın](/integrations/google-drive)
- [İçe aktarma sonrası dosyaları düzenleyin](/files/organize-files)
