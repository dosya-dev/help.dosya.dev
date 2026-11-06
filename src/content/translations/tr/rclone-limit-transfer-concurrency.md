---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "tr",
  "revision": 1,
  "title": "rclone aktarım eşzamanlılığını sınırlayın",
  "summary": "rclone paralel dosyalarını ve indirme akışlarını azaltın, kontrollü WebDAV kopyası çalıştırın. Kararlı eşzamanlılığı Retry-After verisiyle seçin.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts ve apps/api/src/lib/webdav/methods/get.ts kaynakları yerel olarak incelendi. Üretime yük testi uygulanmadı.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone aktarım eşzamanlılığı sınırlama",
    "rclone otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
rclone normalde dört dosyayı paralel taşır. Buluttan yerele büyük dosyalar 256 MiB eşiğinin üstünde ayrıca dört aralık akışı açabilir. Dolayısıyla tek başına `--transfers 1`, tek bir etkin dosya.dev indirmesini garanti etmez.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Önizlemeyle yönü kontrol etme, aktarım ve kontrolcü sınırı, çoklu iş parçacığı akışlarını kapatma ve Retry-After saklama adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önizlemeyle yönü kontrol etme, aktarım ve kontrolcü sınırı, çoklu iş parçacığı akışlarını kapatma ve Retry-After saklama adımları. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Gizli bilgi içermeyen tek klasörle başlayın. Geçerli komutu, rclone sürümünü, yönü ve API anahtarı/rol aktarım sınırlarını kaydedin.
2. Aynı yolları `--dry-run` ile önizleyin. Eşzamanlılık değişikliği ters kaynak ve hedefi düzeltmez.
3. Yükleme veya normal kopyada `--transfers 1 --checkers 2` ile başlayın. Ancak hatasız ölçülmüş çalıştırmadan sonra tek seferde bir değeri artırın.
4. dosya.dev üzerinden yerele indirmede bir dosya bir aralık akışı kullanacaksa `--multi-thread-streams 0` ekleyin: `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. HTTP `429` yanıtlarını izleyip `Retry-After` değerini saklayın. Eşzamanlılığı azaltmak günlük dışa aktarım, depolama alanı, istek sıklığı veya dosya boyutu sınırını aşmaz.
6. Geçen süreyi, son hataları ve çıkış durumunu alın. Sürekli kısıtlanmadan işi zamanında bitiren en düşük ayarları tutun.

Aralık istekleri dahil her WebDAV akış GET isteği ayrı kullanım yuvası alır. Protokol trafiğine planın çağrı/eşzamanlılık üst sınırları uygulanmaz. Belirlenen anahtar ve rol sınırları geçerlidir. Yüklemeler depolama alanı ve dosya politikası koşullarına tabidir.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“rclone aktarım eşzamanlılığını sınırlayın” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“rclone aktarım eşzamanlılığını sınırlayın” referansı: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kontrollü aktarım açıklanamayan `429`, zaman aşımı veya yuva reddi olmadan tamamlanır. Kaydedilen bayraklar paralel dosyaları ve indirmede büyük dosya içindeki akışları sınırlar.

Sunucu yeniden deneme süresi verirse üst üste işler başlatmak yerine bekleyin. Düşük eşzamanlılıkta hatasız çalışırken yüksek değerde hata görülmesi son kararlı ayara dönmek için kanıttır. Sınırsız yeniden deneme eklemeyin.

## İlgili rehberler

- [dosya.dev ile rclone kullanın](/integrations/rclone)
- [rclone senkronizasyonunu önizleyin](/integrations/rclone-sync-dry-run)
