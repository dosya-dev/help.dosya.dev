---
{
  "articleId": "hc-remove-favourite",
  "locale": "tr",
  "revision": 1,
  "title": "Favorilerden öğe kaldırın",
  "summary": "Kaynağı taşımadan veya silmeden Favorilerden kişisel dosya kısayolunu kaldırın. Kenar çubuğunu ve asıl dosyanın durumunu doğrulayın.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts ve apps/api/src/pages/api/favourites.ts kaynakları yerel olarak incelendi. Üretimde kaldırma bilerek denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "favorilerden kaldırma",
    "favoriler ve gruplar",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Favori kaldırmak yalnızca kişisel kısayol satırınızı siler. Kaynak dosyayı çöp kutusuna taşımaz, sürüm kaldırmaz, paylaşımı geçersiz kılmaz veya başka üyenin listesini etkilemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Kenar çubuğu X veya dolu yıldızdan Dosyalar içindeki değişmeyen kaynak dosyaya favori kaldırma yolu." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kişisel işaretçiyi kaldırın. Kayıtlı dosyanın kaldığını kanıtlamak için asıl klasöre dönün. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Kısayol kaldırmayı içerik silmeden ayırmak için dosyanın asıl klasörünü ve adını not edin.
- Tarayıcıda **Favoriler** bölümü açık kalsın. İşaretçiyi satıra getirince X düğmesi görünür; ipucu **Favorilerden kaldır** olur.
- Dosya eylem menüsü **Favorilerden kaldır**, ızgara ve görüntüleyici yıldızları **Favorilerden kaldır** diyebilir. Üçü de aynı kullanıcıya özgü satırı kaldırır.

## Adımlar

1. Kaldırma denetimlerinden birini seçin:
   - Tarayıcı kenar çubuğunda favoriye gelip X seçin.
   - Dosya menüsünde **Favorilerden kaldır** seçin.
   - Dosya ızgarası veya görüntüleyicide **Favorilerden kaldır** etiketli dolu yıldızı seçin.
   - Mobil ses çalarda **Favorilerden kaldır** seçeneğine dokunun.
2. İsteğin bitmesini bekleyin. Tarayıcı denetimleri ancak başarıda güncellenir. Mobil çalar önbellekteki favoriyi hemen kaldırır, istek hatasında geri koyar. Hata metni tarayıcı denetimine göre değişir. Kenar çubuğu X mi, yıldız/menü mü kullandığınızı not edin.
3. Favoriler bölümünü yenileyin veya açın; kısayolun görünmediğini doğrulayın.
4. Kayıtlı klasöre gidip dosyayı açın. Adının, boyutunun, güncel sürümünün ve yorumlarının kaldığını kontrol edin.

Silme uç noktasını tekrarlamak kısayolunuz için aynı sonucu verir. Zaten olmayan favoriyi kaldırmak da başarı döndürür, yanıltıcı kaldırma olayı üretmez. Sunucu silmeyi her zaman oturum açan kullanıcıya bağlar. Başka hesabın favorisini kaldıramaz.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Kaldırılan kısayolu kalan kaynak dosyayla karşılaştırmak için Favoriler listesi ve Dosyalar düzenleme alanı." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Kısayol kişisel gezinme listesinden kaybolur, asıl dosya normal yolunda kullanılabilir kalır. <a href="/screenshots/organize-create-group-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Favoriler listeniz dosyayı artık içermez. Dosya asıl klasöründe saklanır. Depolama alanı kullanımı ve alan izinleri değişmez.

Geri alınacak yıkıcı etki yoktur. Kısayolu geri yüklemek için kaynak dosyayı açıp tekrar **Favorilere ekle** kullanın.

## Sorun giderme

**Kenar çubuğunda X görünmüyor.** İşaretçiyi favori satırına getirin veya dosyanın dolu yıldızını kullanın.

**Kenar çubuğu X denetimi “Kaldırılamadı” bildiriyor.** Ayrıntısı **Favorilerden kaldırılamadı.** Kısayol kenar çubuğunda kalır. Ağ erişimini düzeltip X ile yeniden deneyin.

**Dosya ızgarası, menü veya görüntüleyici yıldızı “Hata oluştu. Yeniden deneyin.” bildiriyor.** Ayrıntısı **Favoriler güncellenemedi. Yeniden deneyin.** Eski yıldız seçili kalır. Bağlantı gelince yeniden deneyin. **Sil** ayrı içerik işlemidir.

**Kısayol siz kaldırmadan kayboldu.** Gizleme kuralı veya açılmamış tam kilitli üst klasör Favorilerde görünmesini engelleyebilir. Kayıtlı işaretçiyi değiştirmeden izinli yoldan dosyayı bulun veya erişimi geri alın.

## İlgili rehberler

- [Dosyaları düzenleyin](/files/organize-files)
- [Dosya arayın](/files/search-files)
