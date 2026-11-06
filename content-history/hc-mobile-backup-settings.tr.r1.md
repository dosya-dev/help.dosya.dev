---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil yedekleme ayarlarını değiştirin",
  "summary": "Önceki yüklemeleri taşımadan veya değiştirmeden hangi telefon medyasının yedekleneceğini, aktarım zamanını ve yeni kopyaların çalışma alanlarını seçin.",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, filters.ts, policy.ts, folders.ts, cleanup.ts ve testleri üzerinden yerel kaynakta doğrulandı. Üretim davranışı sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 dar etiket kontrolü: apps/mobile/src/backup/ui/CoverageRing.tsx, elle başlatmada common.action.startBackup (Start backup) kullanır. Davranış değişmedi.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "mobil yedekleme ayarları",
    "Wi-Fi yedekleme",
    "video yedekleme",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
Mobil **Yedekleme ayarları**, sonraki tarama ve aktarımları yönetir. Buluttaki dosyaları taşımaz veya telefondan kaldırılan asılları geri yüklemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="Medya, tarih, boyut, ağ, güç, silme ve hedef çalışma alanı seçimlerini gösteren yedekleme ayarları akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce uygunluk kurallarını belirleyin. Sonraki kopyayı sabit Mobile Backup klasöründe doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Mobil uygulamada **Ayarlar** bölümünü açın. **Yedekleme** seçeneğini seçip **Yedekleme ayarları** ekranına gidin.
2. **Yedeklenecekler** altında **Fotoğraflar**, **Videolar** veya her ikisini açık tutun. Uygulama, son açık medya türünü kapatmayı önler.
3. **Cihaz klasörleri** bölümünü açıp **Tüm klasörler** seçeneğini kullanın veya istediğiniz klasörleri seçin. Hiç klasör seçilmezse hiçbir şey yedeklenmez.
4. **Başlangıç** için bir seçenek belirleyin: **Arşivimdeki her şey**, **Yalnızca bugünden itibaren**, **Son 30 gün** veya **Son bir yıl**.
5. **Büyük dosyaları atla** için **Sınır yok**, **200 MB üstü dosyaları atla**, **1 GB üstü dosyaları atla** veya **5 GB üstü dosyaları atla** seçin. Kural, asıl dosyaya cihazda erişilip bayt boyutu belirlendikten sonra uygulanır.
6. **Yedekleme zamanı** altında **Otomatik yedekleme**, **Yalnızca Wi-Fi** ve **Yalnızca şarj olurken** seçeneklerini ayarlayın. iPhone’da **Kilitliyken yükleme**, askıya alındıktan sonra yerel arka plan aktarımının sürmesini sağlar.
7. Birden çok çalışma alanı varsa **Hedef** ile bir veya fazlasını seçin. Bir hedef seçilmemişse etkin alan kullanılır. Tek çalışma, seçili hedefleri sırayla işler.
8. **Yedeklemeden sonra asılların silinmesi** seçeneğini dikkatle inceleyin. Yüklemeler doğrulanınca sistem, o çalışmanın asıllarını kaldırmak için bir kez sorar. Reddedilen veya başarısız silme otomatik tekrarlanmaz. dosya.dev’de cihaz kopyalarını uygulamadan geri yükleme yoktur.

Kaydet düğmesi yoktur; her ayar veya seçim hemen kaydedilir. Medya, tarih, klasör veya boyut filtresi değişikliği yalnızca başlamamış tarama satırlarını ve tarama ilerleme işaretlerini temizler. Kuyruktaki aktarımlar, tamamlanan kayıtlar, hatalar ve eski boyut atlamaları korunur.

Bulut kopyaları, telefonun yerel saatindeki çekim ayına göre her zaman `Mobile Backup/<device name>/Camera Roll/YYYY/MM` yoluna gider. Ayarlar serbest hedef klasörü yerine çalışma alanı seçtirir. Rolünüz dosya yüklemenize ve bu yolda eksik klasörleri oluşturmanıza izin vermelidir.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Yedekleme ayarlarını içeren iPhone veya Android istemcisini yüklemek için dosya.dev mobil indirme seçenekleri." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Arka plan denetimlerini ayarladığınız platformun güncel mobil istemcisini yükleyin. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Sonraki uygun öğe, kayıtlı medya, tarih, boyut, ağ, güç ve çalışma alanı kurallarına uyar. Hedef değişikliği gelecekteki kopyaları yeni alanda oluşturur. Eski bulut dosyaları yüklendikleri yerde kalır.

Yeni kural uygulanmıyor gibiyse kuyruktaki işlerin bitmesini bekleyin. Sonra yeni uygun deneme fotoğrafıyla **Yedekle** düğmesine dokunun. Depolama sınırı, üyelik veya yükleme izni hatası otomatik işleri duraklatır. Neden düzeltilip elle yeniden denemeyle duraklama temizlenmelidir.

**Boyut sınırınız nedeniyle atlandı** işaretli öğeler, sınır yükselse de güncel uygulamada geçmiş `skipped_large` satırları olarak kalır. Değişen sınır yeni değerlendirilen öğeleri yönetir. Atlanan aslın hemen kopyalanması gerekiyorsa normal Dosyalar yüklemesini kullanın.

## İlgili rehberler

- [Otomatik telefon kopyalarını hazırlama](/files/mobile-photo-backup)
- [Süren telefon aktarımlarını inceleme](/files/mobile-backup-progress)
- [Mobil veri veya Wi-Fi aktarımı seçme](/files/mobile-backup-network)