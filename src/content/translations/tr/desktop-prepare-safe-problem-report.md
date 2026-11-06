---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenli masaüstü sorun bildirimi hazırlayın",
  "summary": "Ekran görüntüsü, tanılama bilgileri, günlükteki dosya adları, metin uzunluğu ve hassas veri paylaşımını kontrol ederek yararlı dosya.dev masaüstü hata bildirimi hazırlayın.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts ve apps/desktop/src/main/bug-report.test.ts kullanılarak yerel olarak incelendi. Üretimdeki destek uç noktasına talep ulaşmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "güvenli masaüstü sorun bildirimi hazırlama",
    "masaüstü tanılama bilgileri ve kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
Masaüstü sorun formu oturumdaki hesapla destek talebi gönderir. Ekran görüntüsü ve tanılama bilgileri başlangıçta açıktır. Son günlük, senkronize klasörlerdeki dosya adlarını gösterebildiği için isteğe bağlıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Dört panel: hata bildirimini açma, tekrarlanabilir açıklama yazma, açık tanılama bilgilerini inceleme ve dosya adları içeren günlüğü eklemeye karar verme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tekrarlanabilir hatayı açıklayın. Hesaba bağlı destek talebini göndermeden önce her kanıt kaynağını inceleyin. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Önce oturum açın. Aksi hâlde pencere oturum açıp **Yardım → Sorunu bildir** menüsünü yeniden açmanızı ister.
- Göndermeden önce pencerede görünen içeriği güvenli hâle getirin. Ekran görüntüsü gönderim sırasında alınır, önizlemesi yoktur.

## Adımlar

1. **Yardım → Sorunu bildir** seçeneğini açın veya `Cmd/Ctrl+Shift+B` tuşlarına basın. Pencere başlığı **Hata bildirimi** şeklindedir, hesaba bağlı destek talebi oluşturur.
2. **Nasıl bir sorun yaşadınız? Ne olmasını bekliyordunuz?** alanına en kısa tekrarlanabilir adımları, beklenen ve gerçekleşen davranışı, yaklaşık zamanı yazın. Boş metinde **Gönder** devre dışıdır.
3. Varsayılan açık **Bu pencerenin ekran görüntüsünü ekle** seçeneğini inceleyin. İlgisiz ad ve içeriği gizleyin. Görüntü ancak **Gönder** düğmesine basıldıktan sonra alınır.
4. Açık **Tanılama bilgileri** satırlarını inceleyin. Değer varsa **Uygulama**, **Sistem**, **Çalışma alanı**, **Sayfa**, **Hata referansı**, **Hata** ve **Senkronizasyon** görünür. Bağlam gerekmiyorsa **Dahil et** işaretini kaldırın.
5. Destek istemedikçe **Son günlük kayıtlarını ekle (son 200 satır)** kapalı kalsın. Okuyucu günlüğün sonundan en fazla 64 KiB alır. Satırlar senkronize dosya adlarını içerebilir.
6. **Gönder** seçeneğini seçin. Yazdığınız metin ve isteğe bağlı günlük toplam 9.500 karakterle sınırlıdır. Görüntü 4.500.000 baytı aşarsa veya alınamazsa atlanır, talep yine gönderilir.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Güvenli sorun bildirimi için yalnızca gereken zaman ve hata kanıtını toplamada masaüstü senkronizasyon etkinliği görünümü." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Formu açmadan önce en küçük yeniden oluşturma örneğini ve ilgili zaman bilgisini toplayın. İlgisiz dosya ayrıntılarını eklemeyin. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Başarıda **Bildirim gönderildi** görünür, yanıtların hesap e-postasına gideceği belirtilir. Varsa talep kimliğinin ilk sekiz karakteri eklenir. **Ekran görüntüsü eklenmedi**, görüntünün alınamadığını veya çok büyük olduğunu açıklar.

**Bildirim gönderilemedi.** durumunda pencere açık kalsın. Dönen açıklamayı inceleyip sonra yeniden deneyin. Tanılama bilgilerinde yaygın ana dizin yolları gizlenir. Ancak bu filtre metindeki, ekran görüntüsündeki veya günlükteki her sırrı kaldırmayı garanti etmez.

## İlgili rehberler

- [Masaüstü senkronizasyon sorunlarını giderin](/desktop/sync-issues)
- [Masaüstü sorun bildirimi oluşturun](/desktop/desktop-problem-report)
