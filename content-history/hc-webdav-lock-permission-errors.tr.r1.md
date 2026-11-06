---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV kilit ve izin hatalarını giderin",
  "summary": "WebDAV 403 izin reddini, 412 ön koşul çakışmasını ve 423 içerik kilidini ayırın. Yalnız belirtilen nedeni düzelttikten sonra yeniden deneyin.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts ve apps/api/src/lib/backup-lock.ts yerel kaynakları incelendi. Üretim hataları tekrarlanmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV kilit ve izin hataları",
    "WebDAV bağlı sürücü işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
WebDAV istemcileri farklı yanıtları “izin reddedildi” veya “dosya kilitli” diye birleştirebilir. Erişim bilgilerini değiştirmeden HTTP durumunu ve yanıt gövdesini koruyun: 403 yetkilendirme/ilke reddi, 412 durum ön koşulu hatası, 423 kilitli içerik, 429 sıklık/kullanım sınırıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="WebDAV durumunu kaydetme, 403 iznini düzeltme, 412 durumunu uzlaştırma ve 423 ürün kilidini çözme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>WebDAV durumunu kaydedin, belirtilen 403 iznini düzeltin, 412 durumunu uzlaştırıp 423 ürün kilidini çözün. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İstemci uyumu için 2. sınıf WebDAV kilitlemesi bildirilir. Normal LOCK, bir saatlik opak belirteç alır; bu dosya.dev’de kayıtlı içerik kilidi değildir. Gerçek 423 dosya/klasör kısıtı, üst kilit, kapalı Vault hedefi veya kilitli WordPress yedeğinden gelir.

## Adımlar

1. Otomatik denemeyi durdurup yöntem, kaynak/hedef yolu, HTTP durumu, yanıt, zaman ve sürümü kaydedin. Günlüğü kaydetmeden önce yetkilendirme başlıklarını ve `dos_…` gizli değerlerini çıkarın.
2. 403 gövdesini okuyun. Kapsam, WebDAV seçimi, anahtar/rol IP-saat koşulu, çalışma alanı sınırı, üyelik, rol, işlem izni, akıllı hedef, uzantı ilkesi ve kök klasör farklı çözüm ister.
3. 412 **Precondition Failed** için hedefi yenileyip yerelle karşılaştırın. ETag değişince `If-Match` üzerine yazmayı reddeder. `If-None-Match: *` veya `Overwrite: F`, artık var olan adı değiştirmeyi reddeder.
4. 423 **Locked** için dosya.dev’de hedefi ve tüm hedef üst klasörlerini inceleyin. İlgili dosya, klasör, Vault veya yedek kontrolünden açın; tekrar WebDAV UNLOCK göndermek ürün kilidini aşmaz.
5. 429 için eşzamanlı işi duraklatıp `Retry-After` izleyin. IP başına dakikada 1.200, hesap başına 600 istek ve açık anahtar/rol kullanım sınırları uygulanır.
6. Neden değişince yıkıcı olmayan tek işlem deneyip öğenin bulunduğu klasörü yenileyin. Aynı durum sürerse kanıtı koruyup ilgisiz izinleri genişletmeden desteğe iletin.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Bağlı sürücü akışı için API anahtarı alma, bağlanma ve göz atma aşamalarıyla WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlı sürücü akışı için API anahtarı alma, bağlanma ve göz atma aşamalarıyla WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Salt okunur anahtar yazmadan 403 döndürür. MOVE tam izin kapsamı ister; ad değişirse yeniden adlandırma, üst klasör değişirse yükleme, mevcut hedefin üzerine yazılırsa silme izni de gerekir. Kilitli kaynak/hedef 423 verir. Eşzamanlı değişen hedef, 412 yerine yeniden deneme iletisiyle 409 verebilir.

İlk çözüm olarak bağlantıyı silip oluşturmayın. Yararlı durum ayrıntısını temizleyebilir; sunucu rolü, kilit, izin kapsamı veya içerik ön koşulunu değiştirmez.

## Beklenen sonuç

Yalnız ilgili neden düzelince tekrar edilir: 403’te izin/ilke, 412’de değişen durum, 423’te izinli kilit açma, 429’da bekleme. İletiyi susturmak için erişim sınırı genişletilmez.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [dosya.dev’yi Cyberduck’a bağlayın](/integrations/webdav-cyberduck)
