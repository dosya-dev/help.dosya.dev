---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör için masaüstü senkronizasyon modu seçin",
  "summary": "Değişiklik kaynağına, silmelerin aktarılmasına ve Tam senkronizasyon çakışma kuralına göre dosya.dev masaüstünün beş modundan birini seçin.",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts ve apps/desktop/src/main/sync/planner.ts üzerinden yerelde kaynak kodu incelendi. Modların yıkıcı etkileri üretimde denenmedi.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "masaüstü senkronizasyon modu planlama",
    "masaüstü senkronizasyon planlaması",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
Senkronizasyon modu hangi değişikliklerin karşıya geçeceğini, bir taraftaki silmenin diğer taraftaki dosyayı kaldırıp kaldıramayacağını belirler. **Senkronizasyonu başlat** öncesinde, esas alınacak kaynağa göre seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Mod seçimi: değişiklik kaynağını belirleyin, yükleme ve indirmede silmeleri karşılaştırın, Tam senkronizasyon çakışma kuralını seçin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Değişiklik kaynağını, silme kurallarını ve Tam senkronizasyon çakışma ilkesini klasör için amaçlanan yönetim düzenine göre eşleştirin. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

**Senkronizasyon** bölümünde **Senkronizasyon klasörü ekle** seçeneğini seçin. Bulut ve yerel klasörleri belirleyin. dosya.dev masaüstü sihirbazı şu anda beş modu da sunar. Bu listeyi ayrı bir plan anahtarı belirlemez.

- **Tam senkronizasyon**, değişiklikleri ve silmeleri iki yönde yansıtır.
- **Buluta gönder**, yerel değişiklikleri ve silmeleri gönderir. Bulut değişiklikleri yerele uygulanmaz.
- **Koru ve yükle**, yerel dosyaları yükler ancak bulut içeriğini hiç silmez.
- **Buluttan al**, bulut değişikliklerini indirir ve bulut silmelerini yerele uygular. Yerel değişiklikler dikkate alınmaz.
- **Cihaza kaydet**, bulut dosyalarını indirir ancak yerel içeriği hiç silmez.

## Adımlar

1. Değişiklik kaynağının yerel klasör mü, bulut klasörü mü yoksa ikisi mi olacağını belirleyin.
2. Yerel silmenin bulut verisini, bulut silmesinin yerel veriyi kaldırıp kaldıramayacağına ayrı ayrı karar verin.
3. Bulut dosyalarını silmemesi gereken yerel kaynak için **Koru ve yükle** seçeneğini seçin. Yerel silmeler aktarılacaksa **Buluta gönder** seçeneğini seçin.
4. Yerel kopyayı tutmak için **Cihaza kaydet** seçeneğini seçin. Buluttaki silmeler cihazdaki dosyaları da kaldıracaksa **Buluttan al** seçeneğini seçin.
5. İki taraf da değişiklik yapacaksa **Tam senkronizasyon** seçeneğini seçin. Aynı yol çakışmaları için **İki kopyayı da sakla** veya **Son değişiklik geçerli** seçeneğini seçin.
6. Gözden çıkarılabilir dosya ve silme testiyle başlatın. Modun aktarım yönünü ve izin verilen silme davranışını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Klasöre masaüstü modu seçme: yerel klasör ve çalışma alanı hedefi için dosya.dev senkronizasyon modu seçimi." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Klasöre masaüstü senkronizasyon modu seçme: yerel klasör ve çalışma alanı hedefi için dosya.dev masaüstü mod seçimi. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Tek yönlü modlar aktarım ve silme işlemlerini süzer. Ancak aynı yol çakışması yine müdahale gerektirebilir. Sihirbazın varsayılanı **Koru ve yükle**, yeni çiftte bulut için en az yıkıcı davranışı sağlar.

## Beklenen sonuç

Örnek değişiklik yalnızca seçili modun izin verdiği yönde aktarılır. Silme karşı tarafı yalnızca mod açıkça silmeleri aktarmayı kapsıyorsa etkiler.

Test farklı davranırsa daha fazla veri eklemeden önce çifti duraklatın veya kaldırın. Eşleştirmeyi kaldırmak gelecekteki senkronizasyonu durdurur. Mevcut yerel ve bulut dosyalarını yerinde bırakır.

## İlgili kılavuzlar

- [Senkronizasyon modu seçin](/desktop/sync-modes)
- [Senkronizasyon klasörü kurun](/desktop/sync-folder)
