---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "tr",
  "revision": 1,
  "title": "Yüklenmeyen görsel önizlemesini araştırın",
  "summary": "Küçük resim, özgün görsel veya HEIC çözümlemesinde açılmayan web önizlemesini araştırın. İndirilen kaynağı değiştirmeden saklayıp sınayın.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/thumb.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "görsel önizlemesi yüklenmiyor",
    "dosya önizleme sorun giderme ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
Web görsel görüntüleyicisi, önizleme oluşturmak için birkaç yöntem dener. Olağan görseller sunucudan küçük resim, ardından ham özgün dosya ister. HEIC önce WebP küçük resim ister, ardından tarayıcıda çözümlemeye dönebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Görsel önizleme akışı: dosya ve sürümü doğrulayın, aynı görseli bir kez açın, indirilen kaynağı güvenilir görsel uygulamasında sınayın ve hatanın kesin bilgilerini bildirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görsel önizleme akışı: dosya ve sürümü doğrulayın, aynı görseli bir kez açın, indirilen kaynağı güvenilir görsel uygulamasında sınayın ve hatanın kesin bilgilerini bildirin. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Tüm yollar başarısızsa görsel yerine dosya türü simgesi görünür. Ayrı Yeniden dene düğmesi veya ayrıntılı görsel hatası gösterilmez. Başka dosya veya sürüm açmak önizleme hata durumunu sıfırlar.

## Adımlar

1. Görsel önizlemesinde dosya adını, seçili sürümü ve görünen boyutu görüntüleyici bilgilerinden doğrulayın.
2. Alternatifler zincirinin bitmesini bekleyin. HEIC dönüştürme veya büyük özgün dosya, normal küçük resimden uzun sürebilir.
3. Ağ ve oturumun etkin olduğunu doğrulayıp aynı görsel sürümünü bir kez kapatıp açın.
4. Görsel yine simgeye dönerse özgün veriyi korumak için başlıktaki **İndir** seçin.
5. İndirmeyi güvenilir görsel uygulamasında açıp tam çözünürlükte çözüldüğüne bakın.
6. Adı, sürümü, biçimi, boyutu ve indirilen özgün dosyanın açılıp açılmadığını bildirin. İncelerken kaynağın üstüne yeniden kaydetmeyin.

Çalışan indirme ve başarısız önizleme, küçük resim veya tarayıcı çözümlemesine işaret eder. İndirme de olmaz veya çözülemezse erişim, eksik veri, yanıltıcı uzantı veya kaynak bozulması olabilir. Worker’ın 128 MB bellek sınırı, çok büyük HEIC dosyalarını tarayıcı çözümlemesine yönlendirebilir. Bu beklenen davranıştır, veri kaybı değildir.

## Beklenen sonuç

Önizleme küçük resim, ham veya HEIC yoluyla açılır ya da özgün dosya değişmeden indirilir. Hata, araştırmaya yetecek sürüm ve biçim bilgisiyle tanımlanır.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Desteklenmeyen önizlemeleri ele alın](/files/preview-unsupported-download)
