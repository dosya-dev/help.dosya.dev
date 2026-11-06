---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Mevcut yerel klasörü güvenle senkronize edin",
  "summary": "İki tarafı da kaybetmeden mevcut klasörü eşleştirin. Modu ve çakışma kuralını seçin, önce yedek alın ve ilk senkronizasyonun sonuçlarını doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts ve apps/desktop/src/renderer/pages/SyncPage.tsx üzerinden yerelde kaynak kodu incelendi. Bu ilk senkronizasyon akışı üretimde denenmedi.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "masaüstü senkronizasyonu mevcut klasör",
    "masaüstü senkronizasyon planlaması",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Zaten dosya içeren iki klasörü eşleştirmek bir birleştirme işlemidir. dosya.dev, **Senkronizasyonu başlat** öncesinde deneme çalıştırması göstermez. Yerine koyamayacağınız yerel verileri yedekleyin. Çifti oluşturmadan önce silme ve çakışma kurallarını seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Mevcut klasörü eşleştirme: yerel yedek alın, iki yolu seçin, Koru ve yükle veya Tam senkronizasyon seçin, bilinen dosyayı doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yerel klasörü yedekleyin. İki yolu ve esas alınacak tarafı doğrulayın. Ardından bulutta bilinen bir sonucu kontrol edin. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Güncel masaüstü istemcisinde **Senkronizasyon** bölümünü açın ve amaçlanan çalışma alanında oturum açın. Yerel klasör, ayarlanmış başka senkronizasyon köküyle örtüşemez. dosya.dev bu seçimi reddeder ve mevcut çifti kaldırmanızı veya başka klasör seçmenizi ister.

İçeriği buluta ulaşması gereken yerel klasör için en güvenli başlangıç **Koru ve yükle** modudur. Yerel değişiklikleri yükler ve bulut dosyalarını hiç silmez. **Tam senkronizasyon** modunu yalnızca silmeler dâhil yerel ve bulut değişikliklerinin iki yönde aktarılması gerekiyorsa kullanın.

## Adımlar

1. Önemli yerel klasörü tüm dosya.dev senkronizasyon köklerinin dışındaki ayrı yedek konumuna kopyalayın.
2. **Senkronizasyon** bölümünde **Senkronizasyon klasörü ekle** seçeneğini seçin. **Bulut klasörü** altında hedefi, **Yerel klasör** altında mevcut yolu seçin.
3. Yerel klasör esas alınacaksa **Koru ve yükle** seçeneğini seçin. Yalnızca buluttaki öğeler indirilecek ve silmeler yansıtılacaksa **Tam senkronizasyon** seçeneğini seçin.
4. **Tam senkronizasyon** için bağımsız dosyalar aynı yolu paylaşabiliyorsa **İki kopyayı da sakla** seçili kalsın. **Son değişiklik geçerli** seçimini yalnızca zaman damgalarını kontrol ettikten sonra yapın.
5. Dışlamaları ve klasör boyutunu gözden geçirip **Senkronizasyonu başlat** seçeneğini seçin. Çift oluşturulur ve çalışma hemen başlar.
6. Küçük, bilinen dosyanın yolu ve baytları beklendiği gibi olana kadar **Etkinlik**, **Sorunlar**, yerel klasör ve bulut hedefini inceleyin.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Mevcut klasörü güvenle senkronize etme: yerel klasör ve çalışma alanı hedefi için dosya.dev masaüstü mod seçimi." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Mevcut yerel klasörü güvenle senkronize etme: yerel klasör ve çalışma alanı hedefi için dosya.dev masaüstü senkronizasyon modu seçimi. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İlk Tam senkronizasyon işleminde yalnızca yereldeki dosya yüklenir, yalnızca buluttaki dosya indirilir. İki tarafta bağımsız olarak aynı yol varsa **İki kopyayı da sakla**, yerel sürümü tarih ve cihaz adı içeren çakışma kopyası olarak otomatik yeniden adlandırıp yükler. Sonraki döngü bulut sürümünü özgün yola geri getirir. dosya.dev iki sürümün saklandığını açıklayan bildirim kaydeder. **Son değişiklik geçerli** ise buluttaki güncelleme zamanını yerel değiştirme zamanıyla karşılaştırıp daha yeni tarafı aktarır.

## Beklenen sonuç

Çift Senkronizasyon bölümünde görünür ve örnek öğe beklenen hedefine ulaşır. İlk uzlaştırmada yalnızca buluttaki içerik silme sanılmaz. **İki kopyayı da sakla**, iki sürümden birini atmak yerine iki ayrı adlı dosya bırakır.

dosya.dev klasörün başka senkronizasyon klasörünün içinde olduğunu, onu içerdiğini veya onunla aynı olduğunu bildirirse çakışan çifti kaldırın veya örtüşmeyen yerel yol seçin. Çifti kaldırmak senkronizasyonu durdurur. İki taraftaki dosyaları silmez.

## İlgili kılavuzlar

- [Senkronizasyon modu seçin](/desktop/sync-modes)
- [Senkronizasyon klasörü kurun](/desktop/sync-folder)
