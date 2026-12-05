---
{
  "articleId": "hc-smart-search",
  "locale": "tr",
  "revision": 4,
  "title": "Smart Search ile dosya bulun",
  "summary": "Belge metni ve fotoğraf içeriğinde arama için Smart Search özelliğini açın. Dizine alma, gizlilik ve plan sınırlarını öğrenin.",
  "category": "files",
  "articleSlug": "smart-search",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Türkçe taslak 08.11.2026 tarihinde İngilizce rehberin 1. sürümüyle karşılaştırılarak hazırlandı. Ürün davranışına ilişkin kaynak incelemesi İngilizce rehberin doğrulama alanında belirtilmiştir. Bu çeviri gerçek hesapta veya fiziksel cihazda sınanmadı; ana dilde insan incelemesi henüz yapılmadı.",
  "related": [
    "hc-search-files",
    "hc-plan-choose",
    "hc-personas"
  ],
  "keywords": [
    "Smart Search",
    "yapay zekâ araması",
    "içerik arama",
    "dizine alma",
    "fotoğraf arama",
    "işlem birimleri"
  ],
  "sourceRevision": 1,
  "sourceHash": "d0db9aa8399580e1826889067e67be774af2874fed8b4360ab0974959d014551"
}
---
Smart Search, belge metnini, görsellerdeki yazıları ve fotoğraflarda görünenleri kullanarak dosya bulur. Çalışma alanı ayarlarında ve genel bakış ekranında **Yapay zekâ araması** olarak görünür. [Dosya adı aramasıyla](/files/search-files) birlikte çalışır.

## Adımlar: Smart Search'ü açın

Çalışma alanı sahibinin planı Smart Search içermelidir. Ayarlar sayfası bunu ücretli plan özelliği olarak gösterir; özellik yoksa **Planları gör** seçeneğini sunar. Çalışma alanının sahibi olmalı veya yapay zekâ aramasını değiştirme iznine sahip olmalısınız.

1. Çalışma alanını seçip **Ayarlar → Yapay zekâ araması** açın.
2. **Mevcut dosyaları da dizine ekle** seçeneğine karar verin. Var olanları da eklemek için açık bırakın. Kapalıysa yalnızca özellik açıldıktan sonra eklenen dosyalardan başlar.
3. Dışarıda tutulacak klasörler için **Klasörleri hariç tut → Klasör ekle** seçin. Alt klasörler de hariç tutulur.
4. **Dosya ve fotoğrafların içinde arama** açın. Değişiklikler otomatik kaydedilir.
5. İlerleme için **Dizine ekleme durumunu genel bakışta görün** seçin.

Sayfa **Yapay zekâ araması bu çalışma alanında kullanılamıyor** diyorsa burada açılamaz. Vault çalışma alanları kapsam dışıdır.

## Dizine alınmasını bekleyin

Dizine alma, uygun dosyaların içeriğini aranabilir hale getirir. Genel bakış ekranındaki **Yapay zekâ araması** kartında **Dizine eklenen** ve **Bekliyor** sayıları yer alır. Kart ayrıca çalışma alanının **Görseller** ve **Belgeler** kullanımını ilgili sınırlarla birlikte gösterir.

PDF ve DOCX belgeleri; metin dosyaları (TXT, Markdown, CSV, TSV, JSON, LOG, YAML ve XML); JPEG, PNG, WebP, HEIC ve HEIF görüntüleri desteklenir. Uzantı desteği her dosyanın okunacağını garanti etmez. 25 MiB üzerindeki belgeler dizine alınmaz, uzun belgelerin yalnızca bir bölümü alınabilir. Video ve ses içerikleri bu özellikte aranmaz.

Dizine alma sürerken arayabilirsiniz. Bekleyen dosya içerik sonuçlarından önce dosya adı sonuçlarında görünebilir.

## İçerikte arayın

1. Seçili çalışma alanında **Ara** bölümünü açın.
2. En az iki karakter yazın. Belgedeki ifade, makbuzdaki yazı veya `kırmızı bisiklet` gibi açıklama deneyin.
3. Dosya adı sonuçlarının yanında **Dosya içeriklerinde** bölümünü inceleyin.
4. Belge sonucunu ayırt etmek için varsa metin alıntısını ve sayfa numarasını kullanın.

**İçerik araması yoğun, yeniden deneniyor** görünürse denemenin bitmesini bekleyin. İçerik bölümü yoksa özelliğin açık olduğunu, dosyaların dizine alındığını ve en az iki karakter yazdığınızı kontrol edin. Bölümün yokluğu eşleşme olmadığını kanıtlamaz.

Ad verdiğiniz kişiyi bulmak için [Personas](/files/personas) kullanın.

## Gizlilik ve hariç tutma

Smart Search uygun dosya içeriklerini dosya.dev sunucularında işler. Arama dizini çalışma alanının bölgesinde kalır. Sonuçlar güncel dosya ve klasör erişiminize, gizli dosya kurallarına ve parola kilitlerine uyar.

İçeriği dizinden uzak tutmak için **Klasörleri hariç tut** kullanın. Dosyayı görüntüleyen kişiden gizlemek, klasörü dizin dışına çıkarmakla aynı değildir. Vault içerikleri dizine alınmaz.

**Dosya ve fotoğrafların içinde arama** kapatılınca içerik araması durur ve çalışma alanının arama dizini silinir. Dosyalar yerinde kalır. Yeniden açılırsa tekrar dizine alınmaları gerekir.

## Plan sınırları

Ücretsiz planda dosya adı araması vardır, Smart Search yoktur. Starter, Plus, Pro ve Business temel kotaları aşağıdadır. 4 TB, 6 TB, 8 TB, 10 TB ve 20 TB plan boyutları Business ile aynı Smart Search kotasını kullanır.

Fotoğraf ve belge sınırları çalışma alanı başınadır. Belge metni rakamları İngilizce sözcük cinsinden yaklaşık kapasitedir; gerçek kapasite metne bağlıdır.

| Plan | Fotoğraflar | Belgeler | Belge metni |
| --- | ---: | ---: | ---: |
| Free | Dahil değil | Dahil değil | Dahil değil |
| Starter | 10.000 | 2.000 | Yaklaşık 6 milyon sözcük |
| Plus | 50.000 | 10.000 | Yaklaşık 15 milyon sözcük |
| Pro | 150.000 | 20.000 | Yaklaşık 30 milyon sözcük |
| Business ve daha büyük boyutlar | 250.000 | 25.000 | Yaklaşık 45 milyon sözcük |
| Kartlı deneme | 200 | 100 | Yaklaşık 600.000 sözcük |

İşleme kotası plan ücretini ödeyen hesaba aittir ve çalışma alanları arasında paylaşılır. İlk kota mevcut dosyalar, aylık kota sonraki dizine alma içindir.

| Plan | İlk işlem birimleri | Aylık işlem birimleri |
| --- | ---: | ---: |
| Free | Dahil değil | Dahil değil |
| Starter | 45.000 | 6.000 |
| Plus | 150.000 | 20.000 |
| Pro | 375.000 | 50.000 |
| Business ve daha yüksek kapasiteli planlar | 600.000 | 80.000 |
| Kartlı deneme | 2.200 | Aylık kota yok |

Kartlı denemede, seçilen ücretli plana bakılmaksızın deneme sınırları geçerlidir. Bir görsel bir işlem birimi tüketir. Belge işlemede tüketim, metin miktarına bağlıdır; bir belge birkaç birim tüketebilir.

Bunlar temel kotalardır. Satın alınan Smart Search ekleri bu kotaları artırabilir: fotoğraf birimi 10.000 fotoğraf, belge birimi 2.000 belge kapasitesi ekler. Bu ekler işleme kotasını da artırır. Ekler ve katalog değişiklikleri dahil hesabınıza uygulanan sınırlar için Genel bakış ve Faturalandırma ekranlarındaki güncel değerleri kontrol edin.

## Kullanımı kontrol edin ve duraklamayı çözün

Genel bakış ekranı, çalışma alanının görsel ve belge sınırlarını gösterir. **Faturalandırma → Yapay zekâ ile işleme** bölümünde **Mevcut dosyalar için kalan** ve **Bu ay** değerleri ile aylık kota varsa sıfırlanma tarihi görünür. İşleme kotası, hesabın sahip olduğu çalışma alanları arasında paylaşılır. **Aile ortak kotası** işareti, kotanın aile içinde paylaşıldığını gösterir.

**Duraklatıldı: sınıra ulaşıldı** mesajını görüyorsanız genel bakış ekranındaki sınırları Faturalandırma bölümündeki kotayla karşılaştırın. Aylık kota gösterilen tarihte yenilenebilir. Dizin doluysa kullanılabilir kapasite gerekir veya plan değiştirilmelidir. Aboneliği değiştirmeden önce [plan seçeneklerini](/account/choose-plan) inceleyin.

**dosya tarafından duraklatıldı** hizmet duraklamasını gösterir. Plan yükseltmek bunu çözmez.

## Beklenen sonuç

Uygun dosyalar **Bekliyor** durumundan **Dizine eklenen** durumuna geçer. Eşleşen dosyalar erişim ve hariç tutma kurallarına bağlı olarak **Dosya içeriklerinde** görünür.

## İlgili rehberler

- [Doğru çalışma alanında dosya arayın](/files/search-files)
- [Depolama planı seçin](/account/choose-plan)
- [Personas ile kişileri bulun](/files/personas)
