---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "tr",
  "revision": 1,
  "title": "Fotoğraf haritası kümelerini yakınlaştırıp açın",
  "summary": "Yoğun harita kümelerini açın. dosya.dev istemcilerinde yakınlaştırma ve aynı koordinat davranışını öğrenip doğru dosya veya klasörü güvenle açın.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx ve apps/mobile/src/map/mapHtml.generated.ts ile yerel doğrulama yapıldı. Üretimde küme etkileşimi tekrarlanmadı.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "harita kümelerini açma",
    "Fotoğraf haritası akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
Harita yakın koordinatları gruplar. Yoğun alanda yüzlerce örtüşen kontrol oluşmaz. Rozet kümedeki öğe sayısıdır. 999 üstü değerler `1k` gibi tam binlik etikete kısaltılır.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Sayılı harita işaretçisi, otomatik yakınlaştırma, ayrılan işaretçiler ve aynı koordinat için alternatif davranışı gösteren küme açma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Üyelerine yakınlaşmak için sayılı kümeyi seçin. Birden fazla öğe aynı koordinatı paylaşıp ayrılamıyorsa alternatif davranışı kullanın. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Harita** bölümünü açıp sayısı birden büyük rozetli işaretçi bulun.
2. Kümeyi seçin. dosya.dev açılma düzeyi hesaplayıp haritayı oraya taşır. Mobilde bu yumuşak hareket 350 milisaniye sürer.
3. Küme hâlâ açılabiliyorsa yeniden seçin. Kümeleme 60 piksel yarıçap kullanır. Yakınlaştırma 16’dan sonra yeni açılma düzeyi hesaplamaz.
4. Tek işaretçiler çıkınca amaçlanan küçük resmi, dosya veya klasör simgesini seçin.
5. Aynı küme artık yakınlaşmıyorsa öğeler aynı koordinatı paylaşır veya yakınlaştırma 16’da 60 piksellik yarıçap içinde kalır. Web ve masaüstünde seçmek kümenin örnek öğelerindeki ilk dosyayı açar. Örneklerinde yalnızca klasör bulunan küme işlem yapmaz. Mobil ilk tekil öğeyi açar. Bu dosya veya klasör olabilir.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Tek öğe işaretçisi açılmadan önce açılma düzeyine hareketlenen harita kümesini seçmek için dosya.dev mobil başvurusu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobil ayrılabilir kümeyi 350 ms harita hareketiyle açar. Seçili tekil öğeyi dosya veya klasör ekranına yönlendirir. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Yakınlaştırma arttıkça yakın konumlar küçük kümelere, sonra tek işaretçilere ayrılır. Web ve masaüstü en fazla altı örnek öğeden küme kapağı oluşturur. Varsa piksel tabanlı fotoğrafın küçük resmini tercih eder. Tümü yaklaşık yükleme konumundan oluşan küme, öğeler aynı ağ koordinatını paylaşabildiğinden birlikte kalabilir.

Küme seçimi koordinat veya dosya içeriğini değiştirmez. Sonrasında yalnızca harita hareketi veya yukarıdaki platform davranışına göre tek öğenin açılması olur.

## Sorunları giderin

- **Tekrar yakınlaştırınca sayı ayrılmıyor.** Öğeler aynı koordinatta veya yakınlaştırma 16’da 60 piksellik yarıçap için hâlâ çok yakındır. Platformun alternatif davranışını kullanın veya Dosyalar’da klasör ve adlarıyla bulun.
- **Web veya masaüstünde yalnızca klasörlü küme açılmıyor.** Bu alternatif davranışta örnek öğeler arasında dosya aranır. Yakınlaştırın, klasör/tarih filtresini ayarlayın veya Dosyalar’dan klasörü açın.
- **Beklediğiniz işaretçi kümenin dışında.** Kısıtlayıcı tarihleri temizleyin veya daha geniş klasör seçin. Gizli, silinmiş ve kilitli dosyalar harita verisinde yoktur.
- **Yaklaşık yüklemeler tek noktada yoğun.** EXIF GPS işaretçileri görünür kalsın diye web veya masaüstünde **Yaklaşık konumları göster** seçeneğini kapatın.

## İlgili kılavuzlar

- [Dosyaları haritada keşfedin](/files/file-map)
- [Dosyaları önizleyin](/files/preview-files)
