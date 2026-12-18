---
{
  "articleId": "hc-album-places",
  "locale": "tr",
  "revision": 1,
  "title": "Fotoğraflarınızı yere ve geziye göre görün",
  "summary": "Konumu olan fotoğrafları gezilere göre gruplanmış görmek için Yerler sekmesini kullanın, bir geziyi rota haritasında açın ve bir fotoğrafın neden eksik olduğunu anlayın.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* ve apps/desktop/src/renderer/pages/album/AlbumLayout.tsx kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Gezi gruplaması, büyük ve gerçek bir fotoğraf kitaplığıyla değil, gruplama koduyla karşılaştırılarak kontrol edildi.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Yerler",
    "fotoğraf gezileri",
    "fotoğrafları haritada görme",
    "GPS’li fotoğraflar",
    "gezi albümü",
    "konuma göre fotoğraflar",
    "konumu eksik fotoğraf"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
Yerler, fotoğraf ve videolarınızı kameranızın veya telefonunuzun her dosyaya kaydettiği konuma göre gezilere ayırır. Bir gezi kartında birkaç kapak fotoğrafı, küçük bir rota haritası, tarihler ve öğe sayısı görünür.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Dört panel: Yerler’i açma, bir gezi kartı seçme, rota haritasını izleme ve yeri olmayan bir fotoğrafı kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yerler’de yalnızca gerçek bir konum taşıyan fotoğraf ve videolar görünür. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Geziler nasıl oluşur

- Yalnızca EXIF bilgilerinde gerçek GPS verisi olan öğeler sayılır. Konumu olmayan fotoğraflar burada hiç görünmez.
- Öğeler aralarında iki günden uzun bir boşluk olmadığı sürece aynı geziye girer. Bir gezi en fazla yaklaşık bir ay sürer.
- Her gezi en yakın kasabaların adını alır, örneğin “Kaş · Kalkan +2”.
- Arşivlenen fotoğraflar dışarıda bırakılır. [Zaman çizelgenizi düzenlemek için fotoğrafları arşivleyin](/files/album-archive) rehberine bakın.
- Yeri olan öğeleriniz 20.000’i aşarsa yalnızca en yeni 20.000 öğe gruplanır ve sayfa bunu belirtir.

## Adımlar

1. Albüm’de **Yerler** sekmesini açın.
2. Gezi kartlarını kaydırın. Başlık, bulduğumuz gezi sayısını gösterir.
3. Rota haritasını açmak için bir gezi seçin. Haritada her yer için numaralı bir bölüm bulunur.
4. Bir fotoğrafı açın ya da **Albüme ekle** veya **Arşivle** için fotoğrafa sağ tıklayın.
5. Bir geziyi saklamak için fotoğraflarını zaman çizelgesinden seçip aynı türde rota haritası gösteren bir **Gezi** albümüne ekleyin.
6. Beklediğiniz fotoğrafı kontrol edin. Eksikse Dosyalar’da ayrıntılarını açıp konum bilgisine bakın.

## Fotoğraf Yerler’de olmadığında

- **Dosyada konum yok.** Birçok uygulama, fotoğrafı paylaştığınızda veya dışa aktardığınızda konumu siler. Bunun yerine orijinal dosyayı yükleyin.
- **Fotoğraf arşivlenmiş.** **Arşiv** sekmesinden arşivden çıkarın.
- **Fotoğrafı açamıyorsunuz.** Yerler, Dosyalar ile aynı erişim kurallarını izler.

Açtığınız bir gezide **Bu gezi artık burada değil.** yazıyorsa liste oluşturulduktan sonra fotoğrafları taşınmış, arşivlenmiş veya silinmiştir. Güncel gezileri görmek için **Yerler** sekmesine dönün.

## Beklenen sonuç

Açabildiğiniz ve konumu olan her fotoğraf bir geziye aittir. Geziler en yeniden eskiye doğru listelenir.

## İlgili rehberler

- [Fotoğraflarınızı kişiye, yere veya tarihe göre arayın](/files/album-search)
- [Albüm oluşturup yönetin](/files/album-create)
