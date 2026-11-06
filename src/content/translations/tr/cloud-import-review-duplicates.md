---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "tr",
  "revision": 1,
  "title": "İçe aktarma sonrası aynı adları inceleyin",
  "summary": "Aktarımdan sonra aynı adların sonucunu inceleyin. Birleşen klasörleri hata veren dosyalardan ayırıp içeriklerin aynı olduğu kanıtlanana kadar iki kaynağı da tutun.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts ve apps/web/src/lib/cloud-import-toasts.ts kaynakları yerelde incelendi. “İçe aktarma sonrası aynı adları inceleyin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "buluttan içe aktarma sonrası aynı adları inceleme",
    "buluttan içe aktarma sonucunu doğrulama",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Aynı adları motorun uyguladığı iki kurala göre inceleyin: aynı üst klasördeki aynı adlı mevcut klasörler birleşir. Hedef klasördeki aynı adlı dosya ise içe aktarılacak dosyayı engeller. Tamamlanma bildirimi çakışan dosya adlarını değil, sayıları gösterir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Aynı adları inceleme: Sonuçtan çıkmadan tamamlanamayan öğe sayısını kaydedin. Sağlayıcının alt öğelerini birleşen dosya.dev klasörüyle karşılaştırın. Aynı adlı her hedef dosyanın boyut, tarih ve içeriğini inceleyin. Bilerek yeniden adlandırıp yalnızca eksik kaynağı içe aktarın ve doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “İçe aktarma sonucundan çıkmadan son tamamlanamayan sayısını kaydedin.” adımıyla başlar. “Bilerek yeniden adlandırıp yalnızca eksik kaynağı içe aktarın ve doğrulayın.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. İçe aktarma sonucundan ayrılmadan son bildirimin sayılarını, özellikle tamamlanamayan öğe sayısını kaydedin.
2. İçe aktarılan üst düzey klasörü açın. Uzak klasör adının dosya.dev’de zaten var olanla eşleştiği yerleri belirleyin.
3. Sağlayıcının alt öğe listesini birleşen dosya.dev klasörüyle karşılaştırın. Yalnızca toplamlara dayanmak yerine adları kontrol edip içerikleri açın.
4. Beklenen ama bulunmayan her dosya için tam o klasörde aynı adlı dosya.dev satırını arayın. Boyutunu, tarihini ve içeriğini inceleyin.
5. Kaynağı mı hedefi mi yeniden adlandıracağınıza veya yalnızca birini tutacağınıza karar verene kadar sağlayıcı kaynağını ve mevcut dosya.dev dosyasını koruyun.
6. Benzersiz ad oluşturduktan sonra yalnızca eksik kaynağı içe aktarın. Başka yerde bir şey silmeden önce ikinci satırın açıldığını doğrulayın.

Dosya çakışması, üzerine yazma onayı değil, öğe hatasıdır. Çakışma kopyası oluşturulmaz. Yeniden kullanılan klasörler mevcut kimliklerini ve tarihlerini korur. Sağlayıcı kaynak tarihlerini veriyorsa bunları yalnızca yeni oluşturulan aktarılmış klasörler alır. Dropbox klasör zaman damgası sunmaz.

## Beklenen sonuç

Beklenen her kaynak dosyanın doğrulanmış dosya.dev kopyası vardır veya yokluğu aynı ad hatasıyla açıklanır. Mevcut hiçbir dosyanın üzerine yazılmamıştır. Birleşen klasörlerin tüm alt öğeleri bilinçli biçimde incelenmiştir.

## İlgili kılavuzlar

- [İçe aktarma ilerlemesini izleyin](/integrations/import-progress)
- [Klasör yapısını doğrulayın](/integrations/cloud-import-verify-folders)
