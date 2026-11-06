---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarmada aynı adları ele alın",
  "summary": "İçe aktarmada klasör birleşmelerini ve dosya adı çakışmalarını öngörün. Kontrollü bir örnek çalıştırın; dikkatli incelemeden iki kaynağı da silmeyin.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts ve apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts kaynakları yerelde incelendi. “Buluttan içe aktarmada aynı adları ele alın” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "buluttan içe aktarmada aynı adlar",
    "buluttan içe aktarma işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
Buluttan içe aktarma, genel bir “ikisini de tut” yeniden adlandırma kuralı uygulamaz. Hedefte aynı adlı mevcut klasör yeniden kullanılır. Hedefte dosya adı zaten kullanılıyorsa mevcut dosya değiştirilmez veya yeniden adlandırılmaz; gelen öğe hata verir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Aynı adları ele alma: Sağlayıcıdan dosya.dev’de zaten kullanılan adı içeren klasör seçin. İki dosyayı aktarım öncesi kaydedip boyut veya içeriği karşılaştırın. Son bildirimdeki tamamlanamayan öğe sayısını okuyun. Mevcut dosya.dev dosyasını açıp değişmediğini doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Sağlayıcıdan dosya.dev’de zaten kullanılan adı içeren klasör seçin.” adımıyla başlar. “Mevcut dosya.dev dosyasını açıp içe aktarmayla değişmediğini doğrulayın.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Sağlayıcıdan dosya.dev çalışma alanı kökünde veya karşılık gelen hedef klasörde zaten bulunan dosya adını içeren küçük bir klasör seçin.
2. Aktarımdan önce iki sürümün de boyutunu veya içeriğini kaydedin. Yalnızca adların eşleşmesi, dosya.dev’de hangi dosyanın bulunduğunu söylemez.
3. Aynı dosya adını içeren test klasörünü seçin, kök hedef etiketini doğrulayıp işi başlatın.
4. Tamamlanma bildirimini izleyin. Diğer öğeler tamamlansa bile aynı dosya adı, tamamlanamayan öğe sayısını artırır.
5. Yeniden kullanılan dosya.dev klasörünü açın. Aynı adlı mevcut dosyayı aktarım öncesi kaydınızla karşılaştırın; değişmemiş olmalıdır.
6. İki dosya aynı dosya.dev klasöründe kalacaksa yalnızca eksiklerin alınacağı ikinci aktarımdan önce bir tarafı bilerek yeniden adlandırın.

Klasör taraması, aynı üst klasörde aynı adlı mevcut klasörü arar; uzak alt ağacı ona eşler. Dosya ekleme, hedefin benzersiz ad kuralını kullanır. Çakışan satır, ayrılan depolama alanı serbest bırakıldıktan sonra öğe hatası üretir. İçe aktarma motoru otomatik `(2)` eki oluşturmaz.

## Beklenen sonuç

Mevcut içerik korunur. Çakışmayan alt öğeler oluşturulan veya yeniden kullanılan klasöre aktarılır. Aynı adlı dosya, tamamlanamayan öğe olarak sayılır. Bilerek yeniden adlandırdıktan sonra yeni aktarım, iki sürümün de üzerine yazmadan ayrı satır oluşturabilir.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
