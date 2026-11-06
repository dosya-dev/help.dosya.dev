---
{
  "articleId": "hc-preview-office-processing",
  "locale": "tr",
  "revision": 1,
  "title": "Office önizlemesinin hazırlanmasını bekleyin",
  "summary": "Office hazırlığını anlayın, webde iki sınırlı denemeyi veya mobilde yirmi sorguyu bekleyin. Dönüştürme bitmiyorsa İndir seçin.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "Office önizlemesi hazırlanıyor",
    "dosya önizleme sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Preparing preview...**, başka dönüştürmenin dosya-sürüm kilidini tuttuğunu belirtir. Kilit varken sunucu **Retry-After: 3** ile 503 döndürür. Geçici durumdur, belgeyi yeniden yükleme isteği değildir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Office akışı: sınırlı denemelerde seçilen sürümü açık tutun, dönüştürme kilidi dolunca açın. Aynı alternatif tekrarlanırsa indirip tam sonucu bildirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Office akışı: sınırlı denemelerde seçilen sürümü açık tutun, dönüştürme kilidi dolunca açın. Aynı alternatif tekrarlanırsa indirip tam sonucu bildirin. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Web görüntüleyicisi ilk isteğe ek iki deneme yapar. Mobil, sunucunun 60 saniyelik dönüştürme kilidi ömrüne uygun olarak 3 saniyede bir en fazla 20 kez sorgular. Bu sürede dosyayı tekrar tekrar değiştirmek yeni sürüm ve farklı dönüştürme anahtarı oluşturur.

## Adımlar

1. **Preparing preview...** görünürken doğru sürüm görüntüleyicide açık kalsın.
2. Hazırlığı yeniden başlatmak için aynı adlı dosya yüklemeyin. Bu yeni sürüm oluşturur.
3. Webde ilk istek ve zamanlanmış iki denemenin bitmesini bekleyin. Mobilde 3 saniyelik sorgu döngüsünün sonuçlanmasına izin verin.
4. Office PDF görünürse sürümünü ve bilinen belge içeriğini doğrulayın.
5. Web kartına döner veya mobil uygulama çok uzun sürdüğünü bildirirse dönüştürme kilidi dolunca bir kez kapatıp açın.
6. Sonraki deneme aynı alternatifi verirse **İndir** kullanın. Sürüm, boyut, biçim ve görünen tam mesajı bildirin.

50 MB üstü kaynak dönüştürülmeden `too_large` döndürür. Desteklenmeyen girdi 415, dönüştürme hizmeti hatası 502 döndürür. Arayüz süresiz sorgu yerine alternatife döner. Güncel sürüm PDF’si yalnızca başarılı dönüştürmeden sonra önbelleklenir. Başarısız deneme özgün Office dosyasının yerini almaz.

## Beklenen sonuç

Hazırlık, değişmeyen dosya sürümünün PDF’siyle sonuçlanır veya özgün dosya indirilebilir kalırken sınırlı denemelerden sonra indirme seçeneğine döner. Süreç geçici dönüştürme kilidini kaldırmak için yeni sürüm oluşturmaz.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Desteklenmeyen önizlemeleri ele alın](/files/preview-unsupported-download)
