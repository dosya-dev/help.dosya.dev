---
{
  "articleId": "hc-download-verify-file",
  "locale": "tr",
  "revision": 1,
  "title": "İndirilen dosyanın adını ve boyutunu doğrulayın",
  "summary": "İndirilen dosyanın adını ve görünen boyutunu Dosya ayrıntıları ile karşılaştırın. Ardından yerel kopyayı açıp doğru öğenin geldiğini doğrulayın.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde yerel kaynaklar incelendi; bu revizyon için üretim davranışı test edilmedi. Doğrulanan kaynaklar: apps/web/src/components/file-detail-panel.tsx; apps/web/src/components/file-viewer.tsx; apps/web/src/pages/files.tsx; apps/api/src/pages/api/files/[id]/download.ts. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/files.tsx handleDownload, apps/web/src/components/file-detail-panel.tsx ve apps/web/src/components/file-viewer.tsx İndir bağlantılarının kişisel dosya belirtecini göndermediği doğrulandı. apps/api/src/pages/api/files/[id]/download.ts, dosyanın kendi full_lock modu için ut ister; üst klasör erişimini ise görüntüleyen kimliğiyle çözer. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "indirilen dosyayı doğrulama",
    "indirmeye hazırlık ve doğrulama",
    "dosya.dev yardım",
    "dosya yükleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
Tek dosya **İndir** işlemi `/api/files/:id/download` adresini açar. Bu yol üyeliği, Dosyalar erişimini, `download_files` iznini, kök klasör sınırını, gizlemeyi ve kilitleri denetler. Kabul edilen istek 300 saniyelik imzalı nesne URL’sine yönlendirir. İndirme dosya.dev öğesini değiştirmez.

**Dosya ayrıntıları** paneli kayıtlı adı ve okunabilir boyutu gösterir. Tarayıcı sonucunu bu değerlerle belirleyin. dosya.dev bu elle karşılaştırma için sağlama toplamı göstermez veya eklemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Dosya ayrıntıları açma, dosya.dev adı/boyutunu kaydetme, indirme ve açmadan yerel kopyayı karşılaştırma adımlarını gösteren harita." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Dosya ayrıntıları</strong> içinden kaynak adını ve görünen boyutu kaydedin. Tarayıcının tamamlanan yerel indirmesindeki alanlarla karşılaştırın. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** bölümünde istenen öğenin **Dosya ayrıntıları** panelini açın. Tam adı, uzantıyı ve görünen **Boyut** değerini kaydedin.
2. Eski sürüm değil güncel dosya olduğunu doğrulayın. Sürüm satırından indirmenin bayt boyutu farklı olabilir.
3. **İndir** seçeneğini seçip tarayıcının tamamlandı işaretini bekleyin. Eski 300 saniyelik imzalı yönlendirme çalışmazsa Dosyalar’dan yeniden başlayın.
4. Tarayıcı listesinde veya işletim sistemi özelliklerinde kayıtlı adı dosya.dev adıyla karşılaştırın. Yerelde aynı ad varsa tarayıcı son ek ekleyebilir.
5. Yerel bayt sayısını veya biçimlendirilmiş boyutu **Dosya ayrıntıları** ile karşılaştırın. Yalnız okunabilir birimlerin gösterim yuvarlamasını kabul edin.
6. Kullanmadan, paylaşmadan veya başka kopyayı silmeden yerel kopyayı güvenilir uygulamada açıp örnek içeriği inceleyin.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Yerel indirme doğrulanmadan önce öğe adları ve Boyut sütununu gösteren Dosyalar listesi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Dosyalar listesi, yerel indirmeyi karşılaştırmak için kaynak adını ve görünen boyutu sağlar. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yerel dosya seçili dosya.dev öğesidir: asıl adı tanınır, boyutu birim yuvarlamasıyla Dosya ayrıntıları’na uyar ve güvenilir uygulamada okunur. Kaynak kendi çalışma alanında kalır.

`report (1).pdf` gibi yerel son ek genelde tarayıcının mevcut dosyanın üzerine yazmadığını belirtir. dosya.dev’nin adı değiştirdiğini varsaymak yerine boyut ve içeriği doğrulayın. **This file is view-only and cannot be downloaded**, başka öğe veya izinli üyenin kilidi değiştirmesini gerektirir. **This file is locked. Enter the lock password to access it** için doğrudan API, indirme isteğinde verilen kişisel dosya açma belirtecini ister. Güncel Dosyalar menüsü, ayrıntılardaki İndir düğmesi ve görüntüleyici başlığındaki İndir bu belirteci göndermez. Önizlemeyi açıp bunlara tekrar tıklamak yetmez. Geçerli belirteci gönderen istemci kullanın veya yalnız normal indirme erişimi amaçlanıyorsa izinli kişiden dosya kilidini kaldırmasını isteyin. Parolalı üst klasörler, hesabınızla çözülen ayrı kişisel erişim izni kullanır.

## İlgili kılavuzlar

- [Doğrulayacağınız kaynak dosyayı indirin](/uploading/download-files)
- [İndirilen dosya.dev ZIP arşivini doğrulayın](/uploading/verify-downloaded-archive)
