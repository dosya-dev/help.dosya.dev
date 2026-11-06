---
{
  "articleId": "hc-version-compare-details",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya sürüm geçmişindeki kayıtları karşılaştırın",
  "summary": "Geri yüklemeden sürüm numarası, En yeni durumu, tam zaman, boyut, yükleyen ve önizlenen baytları karşılaştırın. Geçmişte gösterilmeyen alanları öğrenin.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts ve apps/api/src/pages/api/files/[id]/versions/restore.ts ile incelendi. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/files/[id]/versions.ts ve versions.folder-lock.unit.test.ts üzerinden üst klasör kilidi koşulu ve dosyanın kendi tam kilidi için ayrı üstveri koşulu bulunmadığı doğrulandı. Geçmiş üstverileri bayt erişiminden ayrıldı. İlk tam inceleme tarihi korundu; üretimde işlem yapılmadı.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "sürüm ayrıntılarını karşılaştırma",
    "Sürüm geçmişi işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
Görüntüleyicinin **Sürümler** sekmesi en yeniyi önce listeler. Satırda sürüm numarası, bayt boyutu, yerel tarih/saat ve varsa yükleyen görünür. Yalnızca güncel üst satır **En yeni** etiketini taşır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Sürümler’i açma, numaralı satırları karşılaştırma, eski sürümü önizleme ve geri yüklemeden En yeni’ye dönmenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Karşılaştırma akışı, mevcut inceleme panelinin üstveri ve önizleme denetimlerini kullanır. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Önizlemeyi açıp inceleme panelinin görünür olduğunu doğrulayın. Telefon genişliğinde paneli alttan açılan sayfadan açın.
2. **Sürümler** seçin. Dokunulmamış dosyanın veritabanında geçmiş satırı olmasa bile örtük ilk sürüm sayıya dâhildir.
3. `vN`, boyut, tarih, saat ve yükleyeni karşılaştırın. Değişiklik özeti, sağlama toplamı, sürüme özel dosya adı veya yan yana fark gösterilmez.
4. Eski satırı seçip baytlarını önizleyin. Birden fazla sürüm varsa ↑ ve ↓ kullanın. Seçili satır vurgulanır.
5. Önizlenen içeriği **En yeni** ile karşılaştırın. Yorumlar bir sürümle ilişkili olabilir; sürüm satırı yorumları özetlemez.
6. Yalnızca karşılaştıracaksanız üst **En yeni** satırına dönün. Eski baytlardan yeni güncel sürüm oluşturmak istiyorsanız **Geri yükle** seçin.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="meeting-notes.txt için v3 En yeni ile boyut, zaman, yükleyen ve Geri yükle düğmeleri bulunan v2/v1 satırlarını gösteren Sürümler paneli." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Ekran görüntüsü, üç sürüm arasında seçim yapmak için sunulan tüm alanları gösterir. <a href="/screenshots/file-versions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Erişim kuralları.** Geçmiş listesi için çalışma alanı üyeliği, Dosyalar sayfası erişimi, klasör kapsamı ve görünürlük gerekir. Tam kilitli üst klasör, isteyen kişi o klasörün kilidini açana kadar geçmişi engeller. Sürüm listesi yolu, dosyanın kendi tam kilidine göre üstveriyi ayrıca engellemez. Baytlarını önizlemek veya indirmek yine bayt erişimi kurallarına tabidir.

## Beklenen sonuç

İstediğiniz sürümü numara, zaman damgası, boyut, yükleyen ve gerçek önizlenen içerikle belirlersiniz. Bilerek geri yükleyene kadar En yeni değişmez.

## İlgili kılavuzlar

- [Tam sürüm geçmişi akışını kullanın](/files/version-history)
- [Güncel dosya üstverilerini inceleyin](/files/file-details)
