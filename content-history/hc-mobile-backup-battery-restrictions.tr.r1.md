---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "tr",
  "revision": 1,
  "title": "Yedeklemeyi duraklatan pil kısıtlamalarını inceleyin",
  "summary": "Pil kısıtlamalarında mobil yedeklemeyi tanılayın. Dosya.dev başlatma koşullarını işletim sistemi zamanlamasından, etkin çalışma beklemelerinden ve elle istisnalardan ayırın.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx ve apps/mobile/app/backup-settings.tsx üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor. 2026-10-23 dar etiket kontrolü: apps/mobile/src/backup/ui/CoverageRing.tsx, elle başlatmada common.action.startBackup (Start backup) kullanır. Davranış değişmedi.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "mobil yedekleme pil kısıtlamaları",
    "mobil yedekleme kurtarma ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
Dosya.dev kendi güç ilkesini denetler. iOS ve Android ise arka planın ne zaman çalışacağını bağımsız belirler. Tek pil anahtarından anında yedekleme beklemek yerine bu katmanları ayrı tanılayın.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Yedekleme ayarlarını, arka plan iznini, açık ve şarjda denemeyi ve kuyruk doğrulamasını gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Akışta Yedekleme ayarları açılır, arka plana izin verilir, uygulama açık ve şarjda tutulur. Kuyruktaki işlerin sürmesi denetlenir. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Dosya.dev güç koşulları**

Şarja bağlı değilken pil %20’nin altındaysa otomatik çalışma başlamaz. Bu eşik ayarlanabilir değildir. **Yalnızca şarj olurken** ayrıca şarjda olmayı gerektirir. Çalışma başladıktan sonra %20’nin altına düşmek onu duraklatmaz. Etkin çalışma beklemeleri bağlantıyı, yalnızca Wi-Fi ve yalnızca şarj ayarlarını denetler.

## Adımlar

1. Sistem ayarlarını değiştirmeden **Yedek** sekmesindeki durumu okuyun. Etkin çalışma alanını ve şarj, Wi-Fi veya bağlantı beklenip beklenmediğini doğrulayın.
2. Mobil **Yedekleme ayarları** içinde **Otomatik yedekleme**, **Yalnızca Wi-Fi**, **Yalnızca şarj olurken** ve **Kilitliyken yükleme** ayarlarını inceleyin. İlk değerlerini kaydedin.
3. Dosya.dev’in işletim sistemi arka plan ve pil ayarlarını denetleyin. Adlar sisteme ve üreticiye göre değişir. Tek evrensel yol varsaymak yerine yüklü sistemin etiketlerini izleyin.
4. Kontrollü denemede dosya.dev’i açık ve şarjda tutup hassas olmayan tek öğe yedekleyin. **Yedekle** elle çalışmadır. O çalışma için şarj koşulunu atlar. Mobil veri onayı da kayıtlı tercihleri değiştirmeden yalnızca Wi-Fi koşulunu geçici atlayabilir.
5. Telefondan bir şey silmeden **Dosyalar** içinde bulut kopyasını doğrulayın. Denemeden sonra istediğiniz kısıtlamaları yeniden açın.


**Arka plan sınırları**

Dosya.dev arka plan için en az 15 dakika aralık ister. Gerçek zamanı işletim sistemi seçer. iOS, zamanlanmış göreve yaklaşık 120 saniye hazırlama süresi verir. **Kilitliyken yükleme**, desteklenen yerlerde kilitli cihazın yerel aktarımını açar. Expo Go’da yoktur. Android etkin işler sırasında ön plan hizmeti kullanır.

Pil ayarını değiştirince hemen yeniden başlatma beklemeyin. İzin verilen süre, ağ, fotoğraf arşivi erişimi, çalışma alanı erişimi ve depolama alanı yine gerekir.

## Beklenen sonuç

Uygulama açık ve güç bağlıyken deneme öğesi ilerler. Sonraki otomatik işler, hem dosya.dev’in kayıtlı ilkesi hem işletim sistemi zamanlayıcısı izin verdiğinde sürer.

## İlgili rehberler

- [Başarısız yedekleme öğelerini yeniden deneme](/files/mobile-backup-retry-failed)
- [Arka plan yedekleme sorunlarını giderme](/troubleshooting/mobile-background-backup)
