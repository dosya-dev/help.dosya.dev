---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarma sorununu giderin",
  "summary": "Desteklenen tek öğe, tam hedef ve iş sonuç kaydıyla hatanın kaynağını belirleyin. Yeniden bağlanma, kota veya kısmen tamamlanma durumunda güvenle ilerleyin.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts ve apps/api/src/lib/cloud-import/sweep.ts kaynakları yerelde incelendi. “Buluttan içe aktarma sorununu giderin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "buluttan içe aktarma hatası",
    "Google Drive içe aktarma hatası",
    "OneDrive içe aktarma hatası",
    "Dropbox içe aktarma hatası",
    "kısmi içe aktarma",
    "içe aktarma sorunlarını giderme",
    "bulut depolama sorunlarını giderme",
    "dosya.dev yardımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
Buluttan içe aktarmada sağlayıcıya göz atma, hedef erişim izni, tarama ve aktarım ayrı aşamalardır. Hatanın hangi aşamada olduğunu belirlemek için desteklenen tek bir öğeyi deneyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Dört panel: sağlayıcı hesabını doğrulama, içe aktarma hedefini kontrol etme, etkin işin sayılarını izleme ve yalnızca dar bir kaynak seçimini yeniden deneme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Hesap, hedef, kota veya aktarım hatalarını belirlemek için tek kontrollü aktarımı, etkin sayılarını ve son bildirimini kullanın. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Google Drive, OneDrive veya Dropbox içe aktarmasını açıp bağlı e-postayı doğrulayın. **Henüz hesap bağlanmadı.** görünürse **Hesap bağla** seçin. **Yeniden bağlan** seçeneğini yalnızca seçici yeniden bağlantı gerektiğini belirtiyorsa kullanın.
2. **Ana klasör** içinde desteklenen sıradan tek dosyayı seçin. **İçe aktarılamaz** işaretli satırlar devre dışıdır. Sağlayıcının kendi belgesinde bunun yerine **`.ext` olarak içe aktarılacak** yazabilir. Sağlayıcıya göz atma istek sıklığıyla sınırlanırsa seçici yeniden deneme sayacını gösterip otomatik dener.
3. **İçe aktar** öncesinde alt kısımdaki **<count> seçildi · İçe aktarma hedefi: <destination>** bilgisini okuyun. Hedef, sağlayıcıya göz atma penceresi dışında seçilir; çalışma alanı üyeliği ve `upload_files` gerekir.
4. Testi başlatın. **Select at least one file or folder** uyarısına ve en fazla 500 seçili kök sınırına uyun. İş oluşturulmazsa **İçe aktarma başlatılamadı** ile tam API mesajını saklayın.
5. Beş saniyede bir sorgulanan etkin kartı **İçe aktarma hazırlanıyor.** ve **İçe aktarılıyor: X/Y dosya** aşamalarında izleyin. Son durumda kart kaybolur. **İçe aktarma tamamlandı**, tamamlanan, atlanan ve tamamlanamayan öğe sayılarını bildirir; **İçe aktarılamadı** iş hatasını, **İçe aktarma iptal edildi** sağlayıcıyı veya kaynak hesabı gösterir. Sağlayıcı geçerli süre vermezse seçicinin istek sıklığı sayacı varsayılan 30 saniyeyi kullanır.
6. Sağlayıcıdaki özgünleri kaldırmadan önce tamamlanan dosya.dev dosyalarını doğrulayın. Tamamlanma bildirimi hatalı veya atlanan öğeler gösteriyorsa kendi kaynak listenizden yeni ve dar seçim yapın. Web arayüzü iş ayrıntısı yanıtındaki adları göstermez.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Kontrollü seçim ve alt kısmında dosya.dev hedefi belirtilen Google Drive seçicisi." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>Alt kısım, iş oluşturulmadan önce hem seçim sayısını hem hedefi doğrular. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kontrollü dosya belirtilen hedefe ulaşır veya iş belirli bir yeniden bağlanma, desteklenmeyen tür, üyelik, **No upload permission**, **Destination folder not found**, kota ya da aktarım sonucu gösterir.

İçe aktarma 10 MiB parçalarla yapılır, arabelleğe alınan tek akışı 32 MiB ile sınırlar ve öğe başına üç denemeye izin verir. Sağlayıcının istek sıklığı sınırı deneme harcamaz. Tamamlanan işler yine de hatalı veya atlanan öğeler bildirebilir.

İptal, bekleyen veya işlenen öğeleri atlayıp etkin çok parçalı yükleme durumunu durdurur. Tamamlanmış dosyalar kalır. Son duruma ulaşmış iş, iptali **Job is already `<status>`** ile reddeder. İptal, içe aktarılmış dosyaları geri almaz.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarma hedefini seçin](/integrations/import-destination)
- [İçe aktarmayı izleyip doğrulayın](/integrations/import-progress)
- [Depolama kullanımını öğrenin](/uploading/storage-usage)
