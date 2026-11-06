---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "tr",
  "revision": 1,
  "title": "Güvensiz veya iç içe arşiv yollarını inceleyin",
  "summary": "Kayıtları önizlemeden veya arşivden kopyalamadan önce temizlenmiş yolları, türetilen klasörleri, aynı adları ve güvensiz iç içe kayıtları inceleyin.",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/lib/archive-tree.ts, apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/pages/api/files/[id]/archive/save.ts ve apps/web/src/lib/archive-save.ts üzerinden yerel doğrulama yapıldı. Canlı ortamda arşivden çıkarma test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "iç içe arşiv yollarını inceleme",
    "Arşiv inceleme ve çıkarma ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
Arşiv adlarında derin klasör ağaçları, aynı dosya adları, ters eğik çizgiler, denetim kodları veya üst dizine geçişe benzeyen parçalar bulunabilir. dosya.dev görünen ağacı temizler. İşlemler dizin indeksiyle belirlenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="İç içe arşivi inceleme: temizlenmiş tüm ağacı karşılaştırın, sunucu indeksiyle seçin, güvenli içeriği önizleyin. İndirilen veriyi ayrı tutun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İç içe arşivi inceleme: temizlenmiş tüm ağacı karşılaştırın. Sunucu indeksiyle seçip güvenli içeriği önizleyin. İndirilen veriyi ayrı tutun. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Mümkünse göndericiden beklenen paket yapısını öğrenin.
- Güvenilmeyen içeriği indirirken ayrı bir yerel klasör kullanın. Bilinmeyen çalıştırılabilir dosyaları sırf arşiv görüntüleyicisinde listelendiği için açmayın.
- **dosya.dev'e kaydet** yeni bulut nesnesi, **İndir** yerel kopya oluşturur.

## Adımlar

1. Arşivi açıp klasörleri yavaşça genişletin. Yalnızca son dosya adını değil, tüm ağacı karşılaştırın.
2. Aynı düzeydeki beklenmeyen kayıtları, tekrarlanan adları, gömülü arşivleri, çalıştırılabilir uzantıları veya sıkıştırılmış ve sıkıştırılmamış boyutlar arasındaki büyük farkları arayın.
3. Yolların nasıl düzenlendiğini inceleyin: `\`, `/` olur. Boş, `.` ve `..` parçaları kaldırılır. Denetim ve çift yönlü biçimlendirme karakterleri temizlenir. Eksik üst kayıtlar türetilmiş klasör olarak görünebilir.
4. Yalnızca temizlenmiş yolu ve boyutu beklenen kayıtla eşleşen satırı seçin. dosya.dev, kayıt uç noktasına istemcinin belirlediği çıkarma yolu yerine sayısal dizin indeksini gönderir.
5. Önce desteklenen içeriği önizleyin. Alternatif kartta **Dosyayı indir** sunuluyorsa ayrı klasöre kaydedin. Başka yere taşımadan önce uygun bir yerel araçla tarayın veya inceleyin.


### dosya.dev'in yolları işlemesi neyi sağlar?

Sayısal indeks, `../../report.pdf` gibi özel hazırlanmış bir adın sunucudaki kayıt veya hedefi yol adı üzerinden seçmesini önler. dosya.dev'e kaydederken hedef klasör ayrı belirtilir. Sunucu oluşan dosya adını doğrular. Bu denetimler, görüntüleyici üzerinden üst dizinlere geçiş saldırısını durdurur. Verinin zararsız olduğunu kanıtlamaz.

Klasör çıkarılırken uygun dosyalar için incelenen ağaç korunur. Şifrelenmiş dosyalar ve desteklenmeyen ZIP yöntemlerini kullanan kayıtlar atlanır. İptal veya sonraki hata öncesinde kaydedilen dosyaları sessizce geri almaz. Tüm klasörü kaydetme, en fazla 500 uygun dosyayla sınırlıdır. Bilinmeyen paketlerde kayıtları birer birer inceleyerek ilerlemeyi tercih edin.

## Beklenen sonuç

Temizlenmiş ağaçtaki hangi satırın istediğiniz kayda karşılık geldiğini ve önizleme, indirme veya kaydetmenin neden uygun olduğunu açıklayabilirsiniz. İnceleme kaynak arşivi ve güvenilir yerel dosyaları değiştirmez.

## İlgili rehberler

- [Arşivin klasör ağacını inceleme](/files/archive-inspect-folder-tree)
- [Arşiv kaydını dosya.dev'e kaydetme](/files/archive-save-entry)
