---
{
  "articleId": "hc-archive-browse",
  "locale": "tr",
  "revision": 1,
  "title": "Arşivin içindeki klasörlere göz atın",
  "summary": "ZIP, ISO ve IMG arşivlerini çıkarmadan içlerindeki klasörlere göz atıp kayıtları filtreleyin. dosya.dev'deki listeleme sınırlarını ve eksik sonuçları yorumlayın.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts ve apps/api/src/lib/container/iso/directory.ts üzerinden yerel doğrulama yapıldı. Canlı ortam davranışı yeniden test edilmedi.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "arşive göz atma",
    "arşiv araçları",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
Arşiv ağacıyla dosya.dev'de klasör oluşturmadan veya kayıt verilerini kopyalamadan iç içe yolları inceleyebilirsiniz. Tarayıcı ve masaüstünde açılıp kapanan ağaç, mobilde tek seferde bir klasör düzeyi kullanılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Kapalı klasörler, ad filtresi, iç içe sonuçlar ve eksik liste uyarısıyla arşive göz atma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Yalnızca gereken klasörleri genişletin. Ardından arşivi çıkarmadan eşleşen alt kayıtları göstermek için filtreyi kullanın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Ağaç nasıl çalışır?

Hizmet, ZIP merkezi dizin kayıtlarını veya ISO 9660 dizin kayıtlarını okuyup güvenle gösterilebilen kayıtları döndürür. Kayıt, isteği yapanın verdiği çıkarma yoluyla değil dizin indeksiyle belirlenir. Arayüz bu temizlenmiş adlardan klasörleri oluşturur. Göz atmak yalnızca yerel arayüz durumunu değiştirir. Depolama alanındaki arşivi açıp çıkarmaz.

Her klasör kapalı başlar ve altındaki dosya sayısını gösterir. Açılabilen dosyalarda sıkıştırılmamış boyut görünür. Parolalı kayıtlarda kilit, desteklenmeyen sıkıştırmada ayrı bir kullanılamıyor işareti vardır. Devre dışı satırlara klavyeyle odaklanılabilir. Böylece klavye ve ekran okuyucu kullananlar ret nedenini duyabilir.

## Adımlar

1. Arşivi açın. Yükleme satırlarının yerini **Arşiv içeriği** bölümünün almasını bekleyin.
2. Klasör satırını seçin veya klavye odağı üzerindeyken Enter ya da Boşluk tuşuna basın. İç klasörlerde aynı işlemi tekrarlayın.
3. Aynı satırı tekrar seçerek dalı kapatın. Klasörü kapatmak arşiv verisini kaybettirmez veya değiştirmez.
4. Ad bulmak için **Kayıtları filtrele** alanına adın bir kısmını yazın. Büyük/küçük harf ayrımı yapılmaz. Eşleşen dosyalar görünür kalır, üst klasörleri arama için otomatik açılır.
5. Klasörlerin elle belirlediğiniz açık veya kapalı durumuna dönmek için alanı temizleyin. Filtre, dosya içeriğinde arama yapmaz.
6. Ağacın altında **Showing the first X of Y entries** yazıyorsa sonuç eksiktir. Dönen bölümde bilinen adları inceleyin veya tam yerel liste için tüm arşivi indirin.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Kayıt ağacında iç içe arşiv yolunu izledikten sonra ulaşılan içeriği gösteren örnek görsel dosyası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>İç içe yolu izledikten sonra uçtaki dosyayı seçin. Görünen içeriği o daldaki dosya adıyla karşılaştırın. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Sınırlar ve olağandışı arşivler

Yanıtta en fazla 20.000 kayıt bulunur. ZIP ve ISO dizin işleme 16 MiB, çözümlenen adların toplamı 2 MiB, ISO taraması 400 dizin okumayla sınırlıdır. Ad verisi veya kayıt sayısı sınırı aşılırsa eksik liste dönebilir. Daha büyük dizin yapısında bunun yerine 413 yanıtı dönüp arşivi indirmeniz istenebilir.

Boş sonuçta **Bu arşiv boş.** görünür. Bu, gerçekten boş bir arşiv veya güvenli ağaç oluşturulurken görüntülenemeyen adları listeden çıkarılmış bir arşiv olabilir. dosya.dev'de boş klasör oluşturulmaz.

Bildik bir yol yoksa önce **Kayıtları filtrele** alanını temizleyin. Üst klasörlerini yeniden açıp eksik liste uyarısını kontrol edin. Sonra doğru dosya sürümünü açtığınızı doğrulayın. Sunucunun dizin sınırları tam listeyi bilinçli olarak engelliyorsa özgün dosyayı indirip cihazınızda inceleyin.

## Beklenen sonuç

Görüntüleyici, dönen ağacı gösterir ve istenen güvenli kayda ulaşmanızı sağlar. Bir dosyayı önizleyene, indirene veya kaydedene kadar kayıt verisi taşınmaz. Yalnızca göz atmak bulut depolamayı değiştirmez.

## İlgili rehberler

- [Arşivleri inceleme](/files/archive-preview)
- [Dosyaları önizleme](/files/preview-files)
