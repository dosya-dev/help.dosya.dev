---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV ile dosya yükleyin ve indirin",
  "summary": "WebDAV ile yükleyip indirin; boyut veya sağlama toplamını doğrulayın. İzin kapsamı, çok parçalı işleme, sürüm ve hataları öğrenin.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts ve apps/api/src/pages/webdav/[...path].ts yerel kaynakları incelendi. Üretimde dosya aktarılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV dosya aktarımı",
    "WebDAV bağlı sürücü işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
WebDAV PUT, **All** veya sınırlı kökte gerçek ağaca yükler. GET gerçek yol ve düz akıllı görünümden indirir. **Salt okunur** indirebilir, yükleyemez; **Yalnızca yükleme** yükler, indiremez. İki yönlü test için **Tam erişim** ve eşleşen çalışma alanı rol izinleri gerekir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Yazılabilir gerçek klasör seçme, tek PUT, ad/boyut/sağlama toplamı karşılaştırma ve bilinen baytları yeni yerel ada indirme haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gerçek yazılabilir klasör seçin, tek PUT tamamlayın, ad/boyut/sağlama toplamını karşılaştırın. Bilinen baytları yeni yerel ada indirin. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yüklemede `Content-Length` gerekir. 50 MiB üstü dosyalar 10 MiB boyutlu parçalarla çok parçalı yükleme olarak aktarılır. Kaydetmeden gerçek bayt sayısı kontrol edilir. Çalışma alanı uzantı/boyut ilkesi, kota, anahtar/rol dosya boyutu ve eşzamanlılık sınırı önce veya aktarım sırasında reddedebilir.

## Adımlar

1. Etiketli çalışma alanına anahtar sahibinin e-postası/API anahtarıyla bağlanıp **All** veya sınırlı kökü açın. Yazılabilir hedef ve benzersiz yerel örnek seçin.
2. Anahtar/rol yükleme iznini, kalan depolama alanını ve boyut sınırını kontrol edin. Yükleyip son PUT yanıtını bekleyin.
3. Yenileyip Dosyalar’da ad/boyutu karşılaştırın. SHA-256/MD5 ile `OC-Checksum` veya `Content-MD5` gönderilirse uyumsuzluk **Checksum mismatch: the bytes received do not match the digest the client declared** ile reddedilir.
4. Rolün indirebildiği bilinen bulut dosyasını yeni yerel adla kaydedip bitmesini bekleyin. Tek bayt aralığı desteklenir; geçerli aralık 206 verir.
5. İndirilen boyutu karşılaştırın; yerel sağlama toplamını güvenilir kaynak veya örnekle eşleyin. Yalnız değişiklik tarihi aynı içeriği kanıtlamaz.
6. Bir kez yeniden bağlanın veya listeyi yeniden getirin. Dosyanın kaydedildiğini doğrulayın. Yalnız iki yönlü testten sonra kaldırın; izinli WebDAV silmesi bulut içeriğini çöp kutusuna taşır, paylaşımları geçersiz kılar.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Bağlı sürücü aktarımı için açma, düzenleme ve kaydetmeyi anlatan göz atma kartıyla WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlı sürücü aktarımında açma, düzenleme ve kaydetmeyi anlatan göz atma kartıyla WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Yüklemede uzunluk yoksa 411, geçersizse 400; ilke/izin kapsamı 403, büyük dosya 413, dolu kota 507, kilitli içerik 423, kullanım/eşzamanlılık reddi `Retry-After` ile 429 verir. Bildirilenden kısa/uzun gövde yanlış boyutla kaydedilmez; reddedilir.

Mevcut ada yükleme, ETag ön koşulları geçince sonraki sürümü oluşturup güncel baytları değiştirir. Başka istemci değiştirdi/oluşturduysa `If-Match` ve `If-None-Match` 412 döndürebilir. Belirsiz yazmayı tekrarlamadan durumu doğrulayın.

## Beklenen sonuç

Dosya doğru klasörde bildirilen boyutla görünür; indirilen kopya beklenen baytları içerir, sağlama toplamı eşleşir. İzin kapsamı, ilke, kilit, kota, ön koşul ve kullanım hataları tam durum/iletiyle ayrılır.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [dosya.dev’yi Cyberduck’a bağlayın](/integrations/webdav-cyberduck)
