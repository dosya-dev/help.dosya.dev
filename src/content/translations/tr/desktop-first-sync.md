---
{
  "articleId": "hc-desktop-first-sync",
  "locale": "tr",
  "revision": 1,
  "title": "İlk senkronizasyon planını inceleyin",
  "summary": "İlk masaüstü senkronizasyonundan önce klasörleri, yönü, çakışma ve dışlama kurallarını seçin. Hemen başlayan karşılaştırmayı sessiz üzerine yazma olmadan doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-first-sync",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/sync/index.ts`, `first-sync.test.ts`, `planner.ts` ve `deletion-guard.ts` içinde sihirbaz ve ilk senkronizasyon karşılaştırması incelendi. Üretimde denenmedi.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "masaüstü ilk senkronizasyon",
    "gelişmiş masaüstü senkronizasyonu",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "cad48088c3b78f5f242ab7bc2114496e6008e96e33b24e2c4f72af26b0ea4c99"
}
---
Masaüstü sihirbazı ilk çalışmadan önce klasörleri, yönü, çakışma çözümünü ve dışlamaları incelemenizi sağlar. Dosya dosya işlem önizlemesi **göstermez**. **Senkronizasyonu başlat** seçmek etkin çift oluşturup karşılaştırmayı hemen başlatır.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" alt="Yerel ve bulut klasörleri seçme, modu ve dışlamaları inceleme, karşılaştırmayı başlatma için ilk senkronizasyon akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Sihirbaz seçimlerini ilk senkronizasyon planı olarak düşünün. Senkronizasyonu başlat seçildiği anda işlem başlar. <a class="workflow-map-full" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- Önemli dosyaların bağımsız kopyasını tutun, önce küçük klasörlerle deneyin.
- Mevcut yerel ve bulut içeriğini karşılaştırın. Aynı adlı farklı baytlar çakışabilir. İlk durum oluşturulurken adı ve boyutu aynı olanlar aynı öğe kabul edilebilir.
- Çalışma alanında oturum açan üyenin bulut hedefine erişebildiğini ve seçilen modun gerektirdiği yükleme, indirme veya silmeleri yapabildiğini doğrulayın.
- Silme davranışını belirleyin. **Tam senkronizasyon** iki yönde uygular. **Buluta gönder** yerel silmeyi buluta, **Buluttan al** bulut silmesini yerele uygular. **Koru ve yükle** bulut kopyalarını, **Cihaza kaydet** yerel kopyaları saklar.

## Adımlar

1. **Senkronizasyon → Senkronizasyon klasörü ekle** seçeneğini açın. **Klasörler** adımında **Bulut klasörü** veya **Kök (tüm çalışma alanı)** seçin. Sonra **Göz at** ile **Yerel klasör** belirleyin. Sistem sunuyorsa Masaüstü, Belgeler, Resimler ve İndirilenler hızlı seçenek olabilir.
2. **Devam et** seçeneğini seçip beş moddan birini seçin. İlk seçim **Koru ve yükle**, yerel değişiklikleri yükler. Yerel kaynak kaybolduğu için bulut kopyasını silmez.
3. **Tam senkronizasyon** seçerseniz **Çakışma çözümü** altında **İki kopyayı da sakla** veya **Son değişiklik geçerli** seçeneğini seçin. Varsayılan iki kopyayı saklama, rakip içeriği ayrı kopyalarda korur. Son değişiklik seçimi diğer tarafın sürümünün üzerine yazabilir.
4. **Gelişmiş** bölümünde dışlama kalıplarını inceleyin. Görünen listeyi değiştirseniz de `/proc`, `/sys`, `/dev` ve `/run` sanal dosya sistemleri her zaman atlanır.
5. Boyut tahminini okuyun. **50.000 dosyada** veya sayım kesildiyse sihirbaz **Bu klasörde yaklaşık … dosya var.** veya **Bu klasörde … adetten fazla dosya var.** diye uyarır. Büyük klasörlerin saatler sürebileceğini, çok bellek ve bant genişliği kullanabileceğini de belirtir. Son düğmenin açılması için **Yine de senkronize et** seçeneğini seçin.
6. İki hedefi ve modu yeniden kontrol edip **Senkronizasyonu başlat** seçeneğini bir kez seçin. Başarıda **Senkronizasyon klasörü eklendi** görünür. Oluşturma hatasında mesaj veya **Senkronizasyon çifti eklenemedi.** yedek mesajı gösterilir.
7. Genel bakış ve Etkinlik bölümlerini izleyin. İlk tam senkronizasyonda aktarım ilerlemesinden önce **Sunucuya bağlanılıyor…**, **Sunucuyla karşılaştırılıyor…**, **Yerel dosyalar taranıyor…** ve **Değişiklikler denetleniyor…** görünebilir. Etkinlik ilerleme olmadığını bildirmedikçe karşılaştırma süresini takılma saymayın.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="İlk klasör karşılaştırmasını izlemek için işlem mesajlarını gösteren masaüstü senkronizasyon etkinliği." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Etkinlik, ilk karşılaştırma ve aktarım aşamalarını kaydeder. Çift boşta duruma geçtikten sonra hedefi doğrulayın. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

İlk boş durum karşılaştırmasında indirme yapabilen modlar yalnızca bulutta olan içeriği indirir, yükleme yapabilen modlar yalnızca yerelde olanı yükler. Testler, önceden yalnızca bir tarafta bulunan içeriğin sessizce silinmediğini ve aynı yoldaki farklı içeriğin otomatik üzerine yazma yerine çakışma oluşturduğunu doğrular.

## Beklenen sonuç

Yeni satır seçilen bulut klasörünü, yerel yolu ve **Mod** değerini gösterir. Uygun dosyalar modun izin verdiği hedeflere ulaşır. Dışlamalar ve çakışmalar inceleme için görünür kalır. İlk yoklama aralığı 30 saniyedir. Ancak ilk karşılaştırma bu aralığı beklemez, oluşturulunca başlar.

Silme yapabilen yükleme modlarında, 10’dan fazla izlenen dosyası olan çiftte hem 5’ten fazla hem de dosyaların yarısından fazlası yerelde kaybolursa güvenlik koruması duraklatır. Sunucuyu değiştirmemek için **Bulut kopyalarını sakla** seçeneğini seçin. Ya da görünen bulut silmesini onaylayın, öğeler bulut çöp kutusuna taşınır. Buluttan kaynaklanan yerel silme önce işletim sistemi çöpünü dener. Çöp kullanılamıyorsa dosyayı kalıcı olarak kaldırabilir.

## Sorun giderme

**Senkronizasyonu başlat devre dışı.** İki klasörü ve modu seçin. Önceki adımları tamamlayın. Büyük klasör uyarısı varsa **Yine de senkronize et** ile onaylayın.

**Satır karşılaştırmada kalıyor.** Etkinlikten mevcut sayıyı kontrol edin. Hareketsizlik 30 saniyeyi aşmalıdır. Motor bunu sonraki 30 saniyelik kurtarma denetiminde değerlendirir. İlk **Still working:** kaydı bu yüzden son ilerlemeden yaklaşık 30–60 saniye sonra görünür. Uygulamayı uyanık ve bağlı tutun. Büyük ağaçlar saatler sürebilir.

**Çakışma var.** Çözmeden önce iki kopyayı karşılaştırın. İki kopyayı saklama içeriği elle inceleme için korur. Son değişikliğin geçerli olması istediğiniz sürümü seçmeyebilir.

**Hedef yanlış.** Satırı hemen duraklatın. **Kaldır** mevcut yerel veya bulut dosyalarını silmeden ilişkiyi durdurur. Ancak yeniden oluşturmak yeni karşılaştırma başlatır, biten aktarımları geri almaz.

## İlgili rehberler

- [Senkronizasyon sorunlarını inceleyin](/desktop/sync-issues)
- [Senkronizasyon modu seçin](/desktop/sync-modes)
