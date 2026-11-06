---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "tr",
  "revision": 1,
  "title": "Yalnızca aktarılamayan bulut öğelerini yeniden deneyin",
  "summary": "Web uygulamasında öğeye özgü yeniden deneme düğmesi veya sorun listesi yoktur. Aktarılamayan dosyaları yalnızca eksiklerin seçildiği ikinci aktarımla alın.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts ve apps/web/src/components/cloud-import/provider-picker-dialog.tsx kaynakları yerelde incelendi. “Yalnızca aktarılamayan bulut öğelerini yeniden deneyin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "aktarılamayan bulut öğelerini yeniden deneme",
    "buluttan içe aktarma sonucunu doğrulama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
Yayımlanmış bir **Retry failed items** işlemi yoktur. Sunucu, olağan öğe hatalarını en fazla üç denemeyle kendisi yeniden dener. Kesin ilke retlerini hemen sonlandırır. Son sayıları tamamlanma bildirimiyle iletir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Eksikleri yeniden alma akışı: Bildirim kaybolmadan tamamlanamayan ve atlanan öğe sayılarını kaydedin. Önce depolama, ilke, ad çakışması veya sağlayıcı erişimi nedenlerini giderin. Özgün klasörü değil, yalnızca hatalı veya eksik kaynakları seçin. Alınan dosyaları doğrulayıp önceden tamamlananların yeniden seçilmediğini kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Bildirim kaybolmadan önceki tamamlanamayan ve atlanan sayılarını kaydedin.” adımıyla başlar. “Kurtarılan dosyaları doğrulayıp tamamlanan özgünlerin yeniden seçilmediğini kontrol edin.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **İçe aktarma tamamlandı** bildirimi kaybolmadan tamamlanamayan ve atlanan öğe sayılarını kaydedin. İş düzeyinde hata varsa bunun yerine **İçe aktarılamadı** ve hata metni görünür.
2. Önce olası nedeni giderin: depolama alanında yer açın, son uzantıya izin verin, çalışma alanının dosya boyutu sınırını artırın, aynı ad çakışmasını çözün veya sağlayıcıyı yeniden bağlayın.
3. Sağlayıcı seçimini dosya.dev çalışma alanının köküyle karşılaştırın. Yalnızca bulunmayan veya hata verdiği bilinen dosyaları listeleyin.
4. Aynı bulut sağlayıcısı hesabını açın. Özgün klasörü yeniden seçmek yerine hatalı veya eksik kaynakları tek tek seçin.
5. Yeni aktarımı başlatıp kendi kartından izleyin. Bu, önceki sonuç kaydının devamı değil, ayrı bir iştir.
6. Yeni aktarımın bildiriminden sonra kurtarılan her dosyayı açın. Önceden tamamlananların yeniden seçilip ad çakışmasına yol açmadığını doğrulayın.

API, iş için hata veren veya atlanan en fazla 50 sorun satırı döndürebilir; mevcut web istemcisi bu uç noktayı göstermez. Sağlayıcıdan gelen 429 yanıtları ve çalışma alanı taşımaları, öğe denemesini harcamadan iş düzeyinde gecikmeli yeniden denemeye girer. Diğer geçici hatalar bir deneme harcar ve üçüncü hatada kalıcı sayılır.

## Beklenen sonuç

Neden giderilince yalnızca eksik dosyaların seçildiği yeni iş bunları içe aktarır. Önceden tamamlananlar seçim dışında kaldığı için tek kopya kalır.

## İlgili kılavuzlar

- [İçe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Klasör yapısını doğrulayın](/integrations/cloud-import-verify-folders)
