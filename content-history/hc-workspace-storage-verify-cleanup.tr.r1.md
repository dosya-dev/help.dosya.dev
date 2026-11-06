---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "tr",
  "revision": 1,
  "title": "Temizlikten sonra depolamayı doğrulayın",
  "summary": "Kalıcı silmenin alan açtığını doğrulayın. Çöp kutusunu kalıcı silmeden ayırın, sürümler ve eşzamanlı işlemler durulunca baytları karşılaştırın.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx ve apps/api/src/lib/upload/measured-quota.ts ile yerel kaynak incelemesi yapıldı. Üretimde dosya silinmedi.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "çalışma alanı depolama temizliğini doğrulama",
    "Çalışma alanı depolama kontrolleri",
    "dosya.dev yardım",
    "ekip bulut depolaması"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Dosyayı çöp kutusuna taşımak `storage_used_bytes` değerini azaltmaz. Kapasite ancak saklanan nesne ve kullanıma yazılan sürümler kalıcı olarak silinince geri gelir. Bu işlem geri alınamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Başlangıç kullanımı, çöp kutusuna taşıyınca değişmeyen değer, kalıcı silme ve yenilenen bayt karşılaştırması." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Başlangıcı not edin, yalnızca incelenmiş çöp kutusu öğelerini kalıcı olarak silin. Yenilenen toplamları silinen baytlar ve eşzamanlı değişikliklerle karşılaştırın. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Yalnızca gereksiz öğeleri seçin. İşlemden önce dosya ve sürüm boyutlarını not edin.
- Ölçüm sırasında yükleme, kopyalama, içe aktarma ve sürüm oluşturmayı duraklatın veya hesaba katın.
- Kalıcı silmeden sonra dosya, sürümleri, paylaşım bilgileri, yorumları ve ilgili geçmiş geri yüklenemez.

## Adımlar

1. Hedef çalışma alanının depolama görünümünü açıp temizlik öncesi kullanılan baytları not edin.
2. Seçili öğeyi çöp kutusuna taşıyıp bu aşamada dolu değerin azalmadığını doğrulayın.
3. Klasörler ve içlerindeki her dosya veya kayıtlı sürüm dahil çöp kutusu seçimini yeniden inceleyin.
4. Kalıcı silme veya çöp kutusunu boşaltma işlemini seçip geri alınamaz işlem uyarısını onaylayın.
5. Kalıcı silme ve depolama sayacı güncellemesinin bitmesini bekleyin. Ardından alan ve hesap görünümlerini yenileyin.
6. Yeni değeri başlangıçtan çıkarıp sonucu kalıcı silinen baytlar ve eşzamanlı depolama değişiklikleriyle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Temizlikten sonra depolamayı doğrulama: dosya.dev çalışma alanının dolu ve kullanılabilir kapasitesi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Temizlikten sonra depolamayı doğrulama: dosya.dev çalışma alanının dolu ve kullanılabilir kapasitesini gösteren döküm. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kapasiteyi boşaltan işlemler

Çöp kutusundaki içerik kurtarılmak üzere saklandığından kullanıma yazılmaya devam eder. Kalıcı silme akışı saklanan nesneleri, dosya satırlarını ve ilgili sürümleri kaldırır. Ardından çalışma alanı sayacını sıfırın altına düşürmeden azaltır. Sürüm saklama temizliği de bağımsız olarak bayt boşaltabilir.

Görünen toplam yuvarlanabilir. Önbellekteki ön kontrol kota ipuçları yaklaşık 60 saniye gecikebilir. Kesin karşılaştırma için tam boyutları ve sakin bir deneme aralığını kullanın.

## Beklenen sonuç

Kullanım sayacı çöp kutusuna taşımayla değişmez. Yalnızca kalıcı silmeden sonra düşer. Ölçülen fark, silinen sürümler ve varsa eşzamanlı yazmalarla açıklanabilir.

## Sorun giderme

**Kullanım değişmedi.** Öğenin çöp kutusunda kalmadığını, kalıcı olarak silindiğini doğrulayın. Kota önbelleği süresinden sonra yenileyin.

**Azalma, görünen dosya boyutundan küçük.** Bazı sürümlerin veya klasör içeriğinin kalıp kalmadığını ve yeni yükleme olup olmadığını kontrol edin.

**Azalma beklenenden büyük.** Aynı anda sürüm temizliği veya başka yöneticinin temizliği yapılmış olabilir. Etkinlik zaman damgalarını ve kesin öğe kayıtlarını kullanın.

## İlgili kılavuzlar

- [Depolama dağılımını inceleme](/workspaces/storage-allocation)
- [Depolama kullanımını anlama](/uploading/storage-usage)
