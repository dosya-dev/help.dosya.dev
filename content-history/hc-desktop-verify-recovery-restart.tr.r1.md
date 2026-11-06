---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "tr",
  "revision": 1,
  "title": "Yeniden başlatma sonrası masaüstü kurtarmayı doğrulayın",
  "summary": "dosya.dev yeniden başlayınca kayıtlı kuyruğun sürmesini bekleyin. Etkinlik ve Sorunlar bölümünü inceleyin. Bulut sonucunu doğrulayın veya yinelenen hatayı kaydedin.",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/index-db.ts, apps/desktop/src/main/sync/ops-queue.test.ts, apps/desktop/src/main/sync/restart-policy.ts, apps/desktop/src/main/sync/remote-client.ts ve apps/desktop/src/renderer/pages/SyncPage.tsx üzerinden yerelde kaynak kodu incelendi. Üretimde kurtarma zorlanmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "masaüstü yeniden başlatma kurtarma doğrulama",
    "masaüstü tanılama ve kurtarma ayrıntıları",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
dosya.dev bitmemiş senkronizasyon işlemlerini SQLite içinde saklar. Yeniden başlatınca çalışıyor işaretli işlemler beklemeye döner ve sürebilir. Dosyayı elle yeniden denemeden önce bu kuyruğu bekleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="Yeniden başlatma: bekleyen işi kaydedin, uygulamayı yeniden başlatın, kayıtlı işlemler sürsün, sonucu doğrulayın veya yinelenen hatayı kaydedin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başarılı yeniden başlatma kurtarmasını sürekli yinelenen hatadan ayırmak için Etkinlik, Sorunlar ve somut bulut sonucunu kullanın. <a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Etkilenen çifti, yolu, durumu, zaman damgasını ve gizli bilgi içermeyen hatayı kaydedin. Yeniden başlatırken aynı yerel dosyayı düzenlemeyin. Elle yinelenen değişiklik, kayıtlı işlemin kurtarılıp kurtarılmadığını gizleyebilir.

## Adımlar

1. dosya.dev kapanmadan önce **Senkronizasyon** bölümünde güncel **Etkinlik** kaydını ve **N dosya senkronize edilmedi** altındaki satırları kaydedin.
2. Uygulamayı bir kez yeniden başlatın. Senkronizasyon bölümünü açın. Başka işlemden önce **N işleme devam ediliyor…** mesajını arayın.
3. Kuyruğun ve çok parçalı durum kontrollerinin çalışmasını bekleyin. Aynı yol için yinelenen yükleme oluşturmayın.
4. Satır kalırsa her **yeniden denenecek** veya **yeniden denenmeyecek** durumunu okuyun. Nedenleri düzeltip tüm hataları yeniden denemek için çiftin tek **Yeniden dene** kontrolünü kullanın.
5. Kayıtlı hatayı yeniden denemek yerine yeni tarama gerekiyorsa **Şimdi senkronize et** seçeneğini kullanın.
6. Bulut yolunu, sürümü ve dosya boyutunu doğrulayın. Ya da aynı yinelenen hatayı yeni zaman damgasıyla kaydedin.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Yeniden başlatma sonrası kurtarma: aktarım durumlarını gösteren, doğrulanmış dosya.dev masaüstü senkronizasyon etkinliği." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Yeniden başlatma sonrası masaüstü kurtarmayı doğrulama: aktarım durumlarını gösteren doğrulanmış dosya.dev senkronizasyon etkinliği. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Tamamlanmış işlem kayıtları yedi gün tutulur. Başarısız ve bekleyen işler bu tamamlanmış kayıt temizliğinde kaldırılmaz. Çok parçalı yüklemeler tüm dosyayı körlemesine başlatmak yerine bulut durumunu sorgulayıp eksik parçalardan sürebilir.

Arayüz motora ulaşamazsa **Senkronizasyon durumu okunamadı.**, **Uygulama senkronizasyon motoruna erişemedi. dosya.dev'i yeniden başlatmayı deneyin.** ve **Yeniden dene** gösterir. Motor ilk çökmeden hemen sonra yeniden başlar. 60 saniye içindeki ikinci çökmede bir saniye bekler. Üçüncüde beklemeye alınır. Sorunsuz geçen 60 saniye bu kademeleri sıfırlar.

## Beklenen sonuç

Kayıtlı işlem biter ve bulut sonucu amaçlanan dosyayla eşleşir. Ya da tanılamaya yetecek kanıtla aynı belirli hata döner. Eşleşen bulut sonucu olmadan sorunun kaybolması başarı kanıtı değildir.

Motor yinelenen çökmeler sonrası beklemeye alındıysa uygulamayı yeniden başlatın. Sürekli Yeniden dene seçeneğine basmak yerine topladığınız kanıtları sorun bildirimi için saklayın.

## İlgili kılavuzlar

- [Masaüstü senkronizasyon sorunlarını giderin](/desktop/sync-issues)
- [Masaüstü sorun bildirimi oluşturun](/desktop/desktop-problem-report)
