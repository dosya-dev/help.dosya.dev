---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil önizlemeden aynı klasöre dönün",
  "summary": "Mobil önizlemeden yerel Geri ile dönüp klasör başlığını veya Ara ekranını doğrulayın. Geçmişte klasör yolu yoksa güvenle yeniden gidin.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/app/search.tsx yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil önizlemeden klasöre dönme",
    "mobil gezinme ve arama ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
Görüntüleyicinin sol üst **Geri** kontrolü gezinme geçmişini kullanır. Klasöre yalnız dosya oradan açıldıysa döner. **Ara** bölümünden açılan dosya aramaya döner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Mobil önizleme: Klasör başlığı/Ara ekranını not etme, dosya açma, yerel Geri ve dönen yol/çalışma alanını kontrol etme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyalar listesi gezinti yolu göstermediğinden akış mevcut klasör başlığı ve yerel Geri geçmişini kullanır. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Medya tam odaklıyken çerçeve kontrolleri solabilir. Önizlemeye bir kez dokunup **Geri** etiketli oku kullanın. Dosyalar arasında kaydırma etkin önizlemeyi değiştirir; her dosyaya yeni gezinme kaydı oluşturmaz.

## Adımlar

1. Açmadan etkin çalışma alanı ve klasör başlığını not edin veya **Ara** ekranını doğrulayın.
2. Listeden açın; gerekirse komşu dosyaya kaydırın.
3. Üst kontroller gizliyse bir kez dokunup sol üst **Geri** okuna basın.
4. Klasörden açılanın aynı klasöre, aramadan açılanın arama sonuçlarına döndüğünü doğrulayın.
5. Dosya değiştirmeden çalışma alanı adını kontrol edin. Geri, alanı bilerek değiştirmez.
6. Hedef yanlışsa **Dosyalar** bölümünü açın, doğru alanı seçip mevcut Dosyalar kökünden klasörleri izleyerek yeniden girin.

Android sistem Geri işlemi aynı yönlendirici geçmişini izler. Liste yeniden çekildikten sonra belirli kaydırma konumu vaat edilmez. Derin bağlantının arkasında klasör sayfası olmayabilir. Mobil FileBrowser diğer özellikler için içten gezinti yolu verisi alır ama yolu göstermez. Yönünüzü görünen klasör başlığı ve yerel Geri geçmişiyle bulun.

## Beklenen sonuç

Geri işlemi görüntüleyiciyi kapatıp dosyanın açıldığı ekrana döner. Klasör başlığı veya Ara başlığı hedefi doğrular. Derin bağlantı klasör yolu uydurmak yerine gerçek yerel geçmişi izler.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobil hesap değiştirin](/account/mobile-switch-account)
