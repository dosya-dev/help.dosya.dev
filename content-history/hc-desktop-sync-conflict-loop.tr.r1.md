---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "tr",
  "revision": 1,
  "title": "Tekrarlayan masaüstü senkronizasyon çakışma döngüsünü durdurun",
  "summary": "Düzenlemeleri duraklatın, çakışma kopyalarını karşılaştırın, esas sonucu seçin. Kararlı sonuca ulaşıldığını doğrulayarak tekrarlayan masaüstü senkronizasyon çakışmalarını durdurun.",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/conflict-name.ts, apps/desktop/src/main/sync/conflict-name.test.ts ve apps/desktop/src/main/sync/upload-metadata.ts üzerinden yerel olarak incelendi. Üretim dosyalarında çakışma çözülmedi veya silme yapılmadı.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "masaüstü senkronizasyon çakışma döngüsü",
    "masaüstü senkronizasyon hata ayrıntıları",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
Başka düzenleyici veya cihaz aynı yolu değiştirmeyi sürdürürse çakışma tekrarlayabilir. Önce yeni yazmaları durdurun. Sonra buluttaki asıl sürümle zaman damgalı yerel çakışma kopyası arasında karar verin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="Dört panel: aynı dosyaya yazanları duraklatma, sürümleri karşılaştırma, bulut kopyasını seçmede yerel çöp kutusu/kalıcı silmeyi kabul etme ve çakışmasız sürdürme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İçeriği seçmeden önce her yazan kaynağı durdurun. Sistemin çöp kutusuna taşıma reddedilirse Bulut kopyasını sakla işlemini geri alınamaz olabilecek işlem sayın. <a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- Yolu değiştiren her cihazı veya düzenleyiciyi belirleyip kaydedilmemiş çalışmayı kaydedin.
- Çözüm yerel sürümü bulut sürümünün üzerine yükleyebilir, yerel dosyayı kaldırabilir veya başka kopya oluşturabilir. **Bulut kopyasını sakla** önce sistemin çöp kutusunu dener. Çöp kutusuna taşıma reddedilirse yerel dosyayı kalıcı olarak kaldırır.

## Adımlar

1. **Senkronizasyon → Genel bakış** içinde çifti bulup **Duraklat** seçeneğini seçin. Çözmeden önce diğer cihazlarda aynı yolu düzenlemeyi durdurun.
2. **Sorunlar** bölümünü açın. Varsayılan **İki kopyayı da sakla** stratejisinde dosya.dev çoğunlukla otomatik çözer, **İki sürümü de göster** içeren çakışma kopyası bildirimi gösterir.
3. **İki sürümü de göster** seçeneğini seçip asıl yolu `name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext` ile karşılaştırın. Numaralı ekler aynı saniyedeki kopyaların birbirinin üzerine yazmasını önler.
4. Çözülmemiş kartta **Yerel kopyayı sakla** yalnızca yerel baytlar bulut sürümünün yerine geçecekse kullanılmalıdır. Bu açık seçim, ilk çakışmaya neden olan eski sürüm denetimi olmadan yükler.
5. Yalnızca bulut kopyası esas olacaksa **Bulut kopyasını sakla** seçeneğini seçin. dosya.dev izlenen yerel dosyayı sistemin çöp kutusuna taşımayı dener. Reddedilirse kalıcı olarak kaldırır. Yerel dizin kaydını silip hemen yoklama başlatır. Yerel sürümü yeniden adlandırıp yüklemek için **İki kopyayı da sakla** seçeneğini seçin.
6. İstenmeyen kopyayı ancak istenen içerik güvenle mevcutsa silin. Çifti tek yazanla sürdürün. Sonraki döngüde yeni çakışma kopyası bildirimi veya çözülmemiş kart gelmediğini doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Çakışma kopyası bildirimlerinin ve çözülmemiş kartların işlemlerini gösteren masaüstü senkronizasyon sorunları." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Otomatik korunmuş iki dosyayı hâlâ seçim bekleyen çakışmadan ayırmak için Sorunlar kullanın. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yol seçilen içerikte birleşir veya iki adlı sürüm bilerek yan yana kalır. Başarılı **Bulut kopyasını sakla**, atılan yerel sürümü sistemin çöp kutusunda bırakabilir. Çöp kutusu kullanılamıyorsa kalıcı olarak kaldırabilir. Başarısız çakışma çözümü kartı yeniden ekler.

Kopyalar sürüyorsa yeniden duraklatıp hâlâ yazan kaynağı bulun. Tekrarlayan çakışma kopyaları ayrışmanın sürdüğünü gösterir. En yeni görünen dosyayı sürekli silmeniz gerektiği anlamına gelmez.

## İlgili rehberler

- [Senkronizasyon sorunlarını inceleyin](/desktop/sync-issues)
- [Çakışmaları çözün](/desktop/sync-conflicts)
