---
{
  "articleId": "hc-remove-from-group",
  "locale": "tr",
  "revision": 1,
  "title": "Gruptan dosya kaldırın",
  "summary": "dosya.dev masaüstü uygulamasında kişisel gruptan sabitlenmiş dosyayı kaldırın. Kaynağın klasöründe kaldığını, yalnızca kısayolun kaybolduğunu doğrulayın.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts ve birim testi yerel kaynakta incelendi. Üretim grup verisi değiştirilmedi.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "gruptan kaldırma",
    "favoriler ve gruplar",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Grup, mevcut nesnelere kişisel sabitlemeleri tutar. Tek dosya sabitlemesini kaldırmak dosyayı, klasörünü, sürümlerini, yorumlarını, paylaşımlarını ve depolama alanı kullanımını değiştirmez.

İncelenen **Gruptan kaldır** denetimi dosya.dev masaüstü uygulamasının **Gruplar** sayfasındadır. Tarayıcı ve mobil grup görünümleri şu anda öğe kaldırma düğmesi göstermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Sabit dosya satırı, Gruptan kaldır X ve normal yerinde tutulan dosyayla dosya.dev masaüstü grup kartı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Grup kartından sabitlemeyi kaldırıp Dosyalar açın. Asıl nesnenin kaldığını doğrulayın. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- dosya.dev masaüstü uygulamasında kişisel grubun olduğu alanı seçin.
- **Gruplar** seçip grup kartını bulun, öğe sayısını not edin.
- Sabitlenmiş dosyanın normal klasörünü ve boyutunu kaydedin. Grupta farklı klasörlerden aynı adlı nesneler olabilir.
- Sabitlemeleri yalnızca grubu oluşturan değiştirebilir. Başkasının grubu alan yöneticisine bile bilerek “Group not found” gösterilir.

## Adımlar

1. Gerekirse amaçlanan grup kartını açın. Ad ve görünen boyutla dosya satırını bulun.
2. Satırın X düğmesini seçin. İpucu **Gruptan kaldır**.
3. Masaüstü uygulaması kaldırmayı hemen gönderir, onay penceresi yoktur.
4. Gruplar sorgusunun yenilenmesini bekleyin. Satır kaybolsun, kart sayısı bir azalsın.
5. **Dosyalar** açıp kayıtlı klasörde kaynak dosyayı açın.

Dosya sabitlemesi zaten yoksa da sunucu başarı döndürür, güvenle yeniden denenebilir. Kaldırma etkinliğini ancak kayıtlı sabitleme gerçekten eşleştiyse üretir. Bilinmeyen veya başka kullanıcıya ait grup “Group not found” verir. Ağ veya API reddi masaüstü hata mesajında görünür.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Tek dosya sabitlemesini kaldırmayı grubu veya kaynağı silmekten ayıran kişisel grup içeriği." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Grup öğesinin X denetimi yalnızca o üyeliği etkiler. Ayrı Grubu sil denetimi tüm sabitlemeleri kaldırır ama kaynak veri yine kalır. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Dosya yalnızca o kişisel gruptan kaybolur, asıl klasöründe açılabilir kalır. Diğer gruplar ona işaret edebilir. Diğer kullanıcıların düzenleme görünümleri değişmez.

Otomatik geri alma yoktur ama işlem geri çevrilebilir: dosya eylem menüsünde **Gruba ekle** seçip asıl grubu yeniden seçin.

## Sorun giderme

**Öğenin yanında X yok.** dosya.dev masaüstü Gruplar sayfasını kullandığınızı doğrulayın. Tarayıcı kenar çubuğu grubu açabilir ama öğe satırları yalnızca hedeflerini açar.

**Yanlış dosya kaldırıldı.** Hiçbir şey silinmedi. Kaynağı Dosyalar içinde bulup gruba geri ekleyin.

**Hata sonrası satır kalıyor.** İstemci başarı yanıtı almadığı için liste yenilenmedi. Oturum açılan hesabın grubun sahibi olduğunu doğrulayın. Bağlantıyı düzeltip yeniden deneyin.

## İlgili rehberler

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya arayın](/files/search-files)
