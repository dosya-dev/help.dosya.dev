---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "tr",
  "revision": 3,
  "title": "Göz atmadan önce mobil çalışma alanını değiştirin",
  "summary": "Dosyalara göz atmadan önce mobil uygulamada çalışma alanını değiştirin. Yedekleme hedeflerini ve sınırlı rolleri kontrol edin. Her çalışma alanı için ayrı yürütülen sorguların seçili çalışma alanını nasıl yüklediğini öğrenin.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts ve apps/mobile/src/files/hooks.ts kaynaklarıyla yerel olarak incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil göz atma öncesi çalışma alanı değiştirme",
    "Mobil gezinme ve arama ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
dosya.dev ekranının üstündeki çalışma alanı adı Dosyalar, Ara, Yedek ve Ayarlar kapsamını belirler. Sonraki dosya işlemleri ve aramalar doğru alanda olsun diye göz atmadan değiştirin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Mobilde Çalışma alanlarınız menüsünü açın, hedefi seçin. Adını ve kök Dosyalar listesini doğrulayın. Dosya işleminden önce başlığı yeniden kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobilde Çalışma alanlarınız menüsünü açıp hedefi seçin. Adını ve kök Dosyalar listesini doğrulayın. Dosya işleminden önce başlığı yeniden kontrol edin. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Menünün adı **Çalışma alanlarınız**. Onay işareti etkin alanı, kalkan ayarlanmış yedek hedefini belirtir. Çalışan hedefte **Yedekleniyor…** yazabilir. Depolaması etkin çalışma alanlarında boş alan gösterilir. Sınırlı üyenin başlığında rol ve kök klasör de yazar.

## Adımlar

1. **Çalışma alanlarınız** menüsünü açmak için başlıktaki mevcut alan adına dokunun.
2. Adları, etkinlik onay işaretini, rol/kök klasör yazısını, yedek kalkanını ve boş depolama alanını karşılaştırın.
3. Dosyalarına göz atacağınız alana dokunun. Zaten etkin satıra dokunmak işlem yapmaz.
4. **Çalışma alanı değiştiriliyor…** ekranını bekleyin. Ekranlar yeni alan kimliğiyle anahtarlanmış sorguları seçip yüklerken bu ekran sabit iki saniye kalır.
5. Seçili alanın adını başlıkta doğrulayıp kök Dosyalar listesini inceleyin.
6. Yükleme, silme, paylaşma veya aramadan önce başlığı yeniden kontrol edin. Bu işlemler etkin alanı kullanır.

Geçiş `activeId` değerini hemen günceller ve güvenli depolamaya kaydeder. Ekranlar yeni alan kimliğini içeren sorgu anahtarlarını seçer ve gerektiğinde o alanı getirir. Önceki alanın önbelleği saklanabilir ama artık etkin liste değildir. Klasörle sınırlı rol, genel kök yerine belirtilen kök klasörüne gidebilir. Geçiş dosyaları taşımaz, üyeliği veya mobil yedekleme hedefi olan çalışma alanlarını değiştirmez.

## Beklenen sonuç

İki saniyelik geçişten sonra başlık ve dosya listesi seçilen alana aittir. Mevcut dosyalar yerinde kalır. Sonraki göz atma ve arama yeni etkin alanı, rol ve kök klasör sınırlarına uyarak kullanır.

## İlgili rehberler

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobil hesap değiştirin](/account/mobile-switch-account)
