---
{
  "articleId": "hc-preview-office-document",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev üzerinde Office belgesi önizleyin",
  "summary": "Desteklenen Office belgelerini webde PDF’ye dönüşmüş olarak açın, izin varsa düzenleyiciyi kullanın. Kaynak ve çıktı boyut sınırlarını anlayın.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/formats.ts kaynakları yerel olarak incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "Office belgesi önizleme",
    "belge ve veri önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
Web Dosyalar görüntüleyicisi, desteklenen Office belgelerini gerektiğinde PDF’ye çevirir. DOCX, XLSX ve PPTX, ONLYOFFICE içinde düzenlenebilir. DOC, XLS, PPT, ODT, ODS, ODP ve RTF de salt okunur dönüştürme önizlemesi kullanır. CSV önce dosya.dev tablo önizlemesinde açılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Web Office önizleme akışı: desteklenen dosyayı açın, yükleme veya Preparing preview bekleyin, PDF’yi okuyun. Gerektiğinde Düzenleyicide aç veya İndir seçin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Web Office önizleme akışı: desteklenen dosyayı açın, yükleme veya Preparing preview bekleyin, PDF’yi okuyun. Gerektiğinde Düzenleyicide aç veya İndir seçin. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Kaynak dosyanın dönüştürme sınırı 50 MB’dir. Web bileşeni 20 MB üstü dönüştürülmüş PDF’yi sayfaya gömmez. Önizleme seçilen dosya sürümüne bağlıdır. Güncel sürümün çıktısı önbelleğe alınır. Eski sürüm geçici olarak dönüştürülür.

## Adımlar

1. Office dosyasını **Dosyalar** içinden açıp adı ve sürümü doğrulayın.
2. **Önizleme yükleniyor…** boyunca, dönüştürme zaten sürüyorsa **Preparing preview...** durumunda bekleyin.
3. Doğru sürüm için önizlemede başlık, hesap tablosu değeri veya slayt başlığı okuyun.
4. Sayfa gezinmesi için PDF araç çubuğunu kullanın. Önizleme kaynak belgeyi düzenlemez.
5. Tür ve izinler düzenlemeye uygunsa **Düzenleyicide aç** seçin. Kaydetmenin yeni sürüm oluşturacağını bilin.
6. Görüntüleyici dosya kartına dönerse **İndir** seçip özgün dosyayı uyumlu Office uygulamasında açın.

Web önizlemesi 503 yanıtını sunucunun **Retry-After** değeriyle, varsayılan 3 saniye kullanarak iki kez yeniden dener. Alma hatası, başarısız yanıt, 50 MB üstü kaynak veya 20 MB üstü PDF dosya kartına döner. Salt görüntüleme veya kilitli kaynak, saklanan türev dosyaya dönüştürülmez.

## Beklenen sonuç

Desteklenen ve erişilebilir belge, seçilen sürüm için okunur PDF olarak görünür. Belgeyi düzenlemek ayrıca başlatmanız gereken bir işlemdir. Boyut, erişim veya dönüştürme hataları özgün dosya için İndir yolunu korur.

## İlgili rehberler

- [Dosya önizleyin](/files/preview-files)
- [Arşivi inceleyin](/files/archive-preview)
