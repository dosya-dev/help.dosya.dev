---
{
  "articleId": "hc-mobile-browse",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde yedeklenen dosyalara göz atın",
  "summary": "Doğru çalışma alanına geçin. Bulut klasörlerine göz atın veya arayın, daha çok sonuç yükleyin. Yedeklenen öğeyi telefon aslıyla karıştırmadan açın.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts ve apps/mobile/app/search.tsx ile testlerinden yerel olarak doğrulandı. Revizyon yayımlanmayı beklediğinden üretim içeriği denetlenmedi.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "mobil dosyalara göz at",
    "mobil dosya önizleme",
    "yedeklenen fotoğraflar",
    "bulut depolama",
    "dosya yedekleme"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
Mobil Dosyalar; etkin alanı üyelik, klasör sınırı, görünürlük kuralları, güncel klasör ve seçili filtreyle listeler. Bulut dosyası, telefonun fotoğraf arşivinde hâlâ saklanan asıldan bağımsızdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Çalışma alanı seçiminden klasör filtreleri, arama, sayfalama ve önizlemeye giden mobil bulut göz atma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bulut listesini filtrelemeden, aramadan veya dosya açmadan önce çalışma alanı kapsamını doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** sekmesini açın. Beklenen yedek başka alandaysa üstteki ada dokunup geçin.
2. Alan kökünde **Mobile Backup** → cihaz adı → **Camera Roll** → çekim yılı ve iki haneli ay yolunu izleyin. Motor medyayı telefonun yerel çekim ayına göre yerleştirir.
3. **Tümü**, **Belge**, **Görseller**, **Videolar** veya **Gizli** seçeneklerinden birini seçin. Gizli sonuçlar görüntüleme kurallarınıza bağlıdır. Filtre, hesabın göremediğini açığa çıkarmaz.
4. **Tümü** içinde **En yeni**, **En eski**, **Ad A-Z**, **Ad Z-A**, **En büyük** veya **En küçük** seçeneklerinden birini seçin. Liste ve ızgara görünümleri arasında geçiş yapın. Medya ve belge arşivi filtreleri kendi sunumunu korur; kök listenin tüm sıralamalarını sunmaz.
5. Yükleme bitince **Dosyalar** içinde aşağı çekip yenileyin. Sona yaklaşmak sonraki API sayfasını otomatik yükler. İlk sayfa tüm klasör olmayabilir.
6. Dosyaya dokunup desteklenen görüntüleyiciyi açın. Önceki/sonraki sırası bu listeden yüklenmiş dosyaları içerir. Sonraki sayfada öğe bekliyorsanız açmadan o sayfaları yükleyin.
7. Yerini bilmiyorsanız alan başlığında **Ara** düğmesine basın. **Dosya ve klasör ara** alanına ad girin. **Tümü**, **Dosyalar** veya **Klasörler** seçeneklerinden birini seçin. **Ad A-Z**, **Ad Z-A**, **Önce en yeniler** veya **Önce en eskiler** seçeneklerinden biriyle sıralayın.

Arama ve göz atma etkin alanda kalır. Klasörle sınırlı üye izinli kökten başlar; mobil yolla dışına çıkamaz. Rol izinleri **Yeni klasör**, yeniden adlandırma, taşıma ve yüklemeyi de belirler. Açabilmek değiştirme izni demek değildir.

Live Photo’da ızgara sabit görsel/hareket çiftini tek görsel öğede birleştirebilir. Liste, eş dosyayı altında gösterebilir. Görünüm farkı saklanan nesne oluşturmaz veya kaldırmaz.

Liste isteği hata verirse Dosyalar **Dosyalar yüklenemedi.** ve **Tekrar** gösterir. **Bu klasör boş**, güncel klasör/filtrenin görünür alt öğe döndürmediğini belirtir. Boş olmayan sorguda görünür eşleşen dosya/klasör yoksa arama **Sonuç yok** mesajını gösterir. Yedeğin kaybolduğunu varsaymadan alan, klasör, yazım, filtre ve rol kapsamını denetleyin.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Dosyalar sekmesi, alan başlığı, arama ve görüntüleyicileri sağlayan mobil istemcilerin indirme kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Bulut nesnelerine göz atmak ve platforma özgü görüntüleyicileri kullanmak için uygun yerel istemciyi yükleyin. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Doğru alan ve klasörü yenilemek, yedekli bulut nesnesini çekim ayı yolunda gösterir. Dosya, mobil görüntüleyicide açılır. Telefon arşivindeki asıl ve saklanan bulut baytları değişmez.

Yeni yedeği doğrulamak için adı/hedefi Yedek sekmesiyle karşılaştırın. Telefondaki asıl dosyayı silmek bulut kopyasını silmez. Bulut dosyasını silmek veya değiştirmek çalışma alanı izinlerine tabi ayrı bir işlemdir.

## İlgili rehberler

- [Dosya arama](/files/search-files)
- [Dosya önizleme](/files/preview-files)
- [Çalışma alanı değiştirme](/account/switch-workspaces)
- [Mobilde bulut dosyasını yeniden adlandırma](/files/mobile-rename-file)
- [Mobilde saklanan dosyayı taşıma](/files/mobile-move-file)
