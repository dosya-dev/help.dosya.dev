---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarmayı iptal edin",
  "summary": "Etkin bulut aktarımını durdurun. İptal ile tamamlanmanın aynı ana denk gelmesini ayırt edip kopyalanmış dosyalar ve atlanan işlerden geriye ne kaldığını öğrenin.",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts ve apps/api/src/lib/cloud-import/durable-object.ts kaynakları yerelde incelendi. “Buluttan içe aktarmayı iptal edin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "buluttan içe aktarmayı iptal etme",
    "buluttan içe aktarma işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
İçe aktarma yalnızca ilerleme kartında **İçe aktarma hazırlanıyor.** veya **İçe aktarılıyor** yazarken iptal edilebilir. İptal, sonraki tarama veya aktarımı durdurur. Hedefe ulaşmış dosya ve klasörleri geri almaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="İptal için dört adım: Sağlayıcı ve kaynak e-postasıyla etkin aktarımı bulun. İptalden önce hazırlanma veya aktarım sayılarını okuyun. İptal’i bir kez seçip isteği bekleyin. Çalışma alanı kökünü açın; iptalden önce tamamlanan dosyaları koruyun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Sağlayıcı ve kaynak hesabın e-postasıyla etkin aktarımı bulun.” adımıyla başlar. “Çalışma alanı kökünü açıp iptal öncesi tamamlanan dosyaları koruyun.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** veya ilgili sağlayıcı sayfasını açın. Sağlayıcı ve kaynak hesabın e-postasıyla etkin kartı bulun.
2. Önce durumunu ve sayılarını okuyun. **İçe aktarma hazırlanıyor.** aşamasında toplam bilinmez; **İçe aktarılıyor: X/Y dosya** aşamasında tarama tamamlanmıştır.
3. Etkin kartta **İptal** seçeneğine bir kez basın. Tekrarlamak yerine isteğin bitmesini bekleyin.
4. **Kaynak: account@example.com** bilgisiyle **İçe aktarma iptal edildi** bildirimini izleyin. İstek sırasında biten iş, bunun yerine gerçek son durumunu bildirebilir.
5. **İçe aktarma iptal edildi** sonrasında hedef çalışma alanının kökünü açın. İçe aktarımı tamamlanan dosyalar bilerek korunur.
6. Başka aktarım başlatmadan önce kalan sonucu sağlayıcı ağacıyla karşılaştırın. Zaten ulaşan dosyaları yeniden seçmeyin.

Sunucu, kalan bekleyen ve işlenen öğeleri atlanmış olarak işaretleyip bitmemiş çok parçalı yüklemeleri durdurur. Tamamlanmış dosya kayıtlarını ve depolama kullanımını korur. Tamamlanmış, hata vermiş veya zaten iptal edilmiş işi ikinci kez iptal etmek **Job is already …** ile reddedilir. Geç gelen tıklama için son durum değiştirilmez.

## Beklenen sonuç

Etkin ilerleme kartı kaybolur. İptal bildirimi sağlayıcı hesabını belirtir. Yeni öğe aktarımı sürmez; içe aktarımı tamamlanan dosyalar dosya.dev’de kullanılabilir kalır. İstemiyorsanız bunları olağan silme işlemiyle kaldırmalısınız.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
