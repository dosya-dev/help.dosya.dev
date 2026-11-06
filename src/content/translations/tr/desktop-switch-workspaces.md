---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında çalışma alanını değiştirin",
  "summary": "dosya.dev masaüstü çalışma alanını değiştirin. Kayıtlı seçimi, alana özel sorguları ve her alanın depolama ile senkronizasyon göstergelerini doğrulayın.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx ve apps/desktop/src/renderer/pages/SearchPage.tsx ile yerel olarak doğrulandı. Üretimde çalışma alanı seçilmedi.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "masaüstü çalışma alanı değiştirme",
    "masaüstü gezinme ve bildirimler",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
Çalışma alanı seçicisi masaüstü dosya, klasör, arama ve genel bakış sorgularının etkin kimliğini değiştirir. Satırlarda kullanılabilir depolama ve kısa senkronizasyon durumu da görünebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Dört panel: alan seçicisini açma, izinli satırları karşılaştırma, değiştirme ekranını bekleme ve alana özel Dosyalar/Arama içeriğini doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İzinli çalışma alanını seçip kısa örtüyü bekleyin. Ardından sorgusu yeni alan kimliğini kullanan sayfayı doğrulayın. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Başlamadan önce**

- En az iki çalışma alanına üye hesapla oturum açın.
- Bağlam değiştirmeden önce kaydedilmemiş değerlerinin mevcut alana bağlı kalması gereken formları tamamlayın.

## Adımlar

1. Kenar çubuğunun üstündeki çalışma alanı denetimini seçin. Menü yalnızca oturumdaki hesap için dönen alanları listeler.
2. Her satırın adını ve simgesini inceleyin. Depolama verisi varsa `_free_ free of _total_` görünür. Nokta veya dönen simge çiftlerde hata, senkronizasyon, duraklatma veya senkronize durumu gösterebilir.
3. Başka alan seçin. Etkin satır işaretlenir. dosya.dev seçilen simge ve adla **Çalışma alanı değiştiriliyor…** mesajını gösterir.
4. İki saniyelik görüntüleme süresinden sonra örtü kapanana kadar bekleyin. Seçim `dosya_active_workspace` olarak saklanır. Üyelik sürüyorsa sonraki başlangıç aynı alanı isteyebilir.
5. **Dosyalar**, **Genel bakış** veya Arama açıp içeriğin seçili alana ait olduğunu doğrulayın. Dosya ve arama sorgu anahtarları etkin alan kimliğini içerir, veriler ayrı alınır.
6. Kayıtlı alan yoksa dosya.dev ilk izinli alana dönsün. Yükleme, silme veya paylaşmadan önce menüyü yeniden açıp işareti doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Seçili çalışma alanı adını ve alana özel içeriği doğrulamak için değişim sonrası dosya.dev masaüstü genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dosya işlemi yapmadan önce çalışma alanı adını ve alana özel sayfayı doğrulayın. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Kenar çubuğu yeni etkin alanı gösterir. Alana özel sayfalar onun kimliğini kullanır. Alan listesinin güncellik süresi 10 saniyedir. Pencere odaklanınca yeniden alınır. İlk oturum açma hatasında 500 ms aralıkla üç kez yeniden denenir.

Senkronizasyon göstergesi o alana atanmış çiftleri anlatır. Genel Etkinlik günlüğünün her satırının alana göre süzüldüğü anlamına gelmez. Etkinlik kanıtıyla işlem yapmadan önce çift adını kullanın.

## İlgili rehberler

- [Masaüstü sistem tepsisini kullanın](/desktop/desktop-system-tray)
- [Masaüstü güncellemelerini denetleyin](/desktop/desktop-check-updates)
