---
{
  "articleId": "hc-free-plan",
  "locale": "tr",
  "revision": 2,
  "title": "Ücretsiz plan haklarını öğrenin",
  "summary": "Ücretsiz depolama, protokol aktarımı, paylaşım bağlantısı, çalışma alanı, üye ve saklama haklarını öğrenin. Kullanımı nereden denetleyeceğinizi ve sınırda ne olacağını görün.",
  "category": "account",
  "articleSlug": "free-plan-allowances",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Üretimdeki Ücretsiz planda adil kullanım ve fiyatlandırma sayfaları 2026-10-12 tarihinde incelendi. Mevcut yerel web depolama göstergesi denetlendi. Yayımlanan tablo 5 GB kalıcı temel depolamayı, referans alanını, erişim bilgisi başına aktarım ve eşzamanlılık haklarını, API anahtarı/web kancası sayılarını, paylaşım indirme ve etkin bağlantı haklarını, sahip olunan çalışma alanı/üye sayılarını, 46 depolama konumu seçeneğini ve ücretsiz saklama sürelerini doğruladı. Güncel kaynak fiyatlandırma sayfası olduğundan ücretli plan fiyatları bilerek kopyalanmadı. Protokol sınırlarına ilişkin dar düzeltme, 2026-10-22 tarihinde apps/api/src/lib/usage/plan-limits.ts, apps/api/src/lib/usage/plan-limits.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].byte-metering.unit.test.ts, apps/api/src/lib/plans.ts ve src/pages/fair-use.astro üzerinden koddan doğrulandı. WebDAV/S3/SFTP için plan çağrı ve eşzamanlılık sınırı muafiyetleri doğrulandı; açık anahtar/rol ve günlük veri çıkışı kısıtları korundu, tarihli kamu tablosunun görseli incelendi. Yayımlanan 2026-10-12 tablosu yalnızca tarihli ilke görüntüsü olarak tutuldu. Üretim plan kataloğu ve canlı protokol davranışı sorgulanmadı. Tam makalenin lastReviewed tarihi değişmedi. Özelliklerin hangi planlarda sunulduğuna ilişkin sınırlı kapsamlı düzeltme, 2026-10-26 tarihinde fiyatlandırma karşılaştırması, markalama erişim koşulları, aile daveti ve canlı destek erişim denetimi için kaynak kodu incelenerek doğrulandı. Girişte ve sık sorulan sorularda tüm özelliklerin sunulduğu iddiası düzeltildi. Ücretli aile planını paylaşmak ile ücretsiz plandayken bir aile planına katılmak arasındaki fark belirtildi. Canlı desteğin kullanılabilirliğine ilişkin bilgi, yayımlanan ücretli plan ilkesine ve erişim denetimine dayanır; üretim ayarları yeniden sorgulanmadı. Tarihli ilke kayıtları ve makalenin genel inceleme tarihi değiştirilmedi.",
  "related": [
    "hc-create-account",
    "hc-create-link",
    "hc-create-workspace-region",
    "hc-api-key"
  ],
  "keywords": [
    "ücretsiz plan",
    "5 GB depolama",
    "adil kullanım",
    "günlük aktarım sınırı",
    "paylaşım bağlantısı sınırı",
    "çalışma alanı sınırı",
    "üye sınırı",
    "API hakkı",
    "saklama"
  ],
  "sourceRevision": 3,
  "sourceHash": "18a5e212a3b30e76304723441a4678ba55e6bea559bbd0652f3306ceabeb5cb5"
}
---
Ücretsiz plan kalıcıdır ve 5 GB depolamayla başlar. Kart gereksinimi, sonlanma süresi veya geri sayımı yoktur. Mevcut yayımlanan ilkeye göre en fazla beş referansın her biri 5 GB ekleyebilir. Böylece en fazla 25 GB ek depolama sağlanır.

Ücretsiz plana uygulamalar, API, WebDAV, S3, SFTP, paylaşım bağlantıları ve Vault dahildir. Aktarım, nesne sayısı, ekip boyutu ve geçmiş saklama süresi için sınırlar uygulanır. Çalışma alanını markalama ve depolama alanınızı aile üyeleriyle paylaşma ücretli plan gerektirir. Ücretsiz plandayken başka birinin aile planına katılabilirsiniz. Güncel [fiyatlandırma sayfasına](https://dosya.dev/pricing/) göre canlı destek ücretli planlarda, destek talepleri ise her planda sunulur. Otomatik veya yüksek hacimli bir iş akışı oluşturmadan önce güncel [Adil kullanım sayfasını](https://dosya.dev/fair-use/) inceleyin. Kullanım sınırları, bu kılavuzun inceleme tarihinden sonra değişebilir.

## Başlamadan önce

- Web uygulamasında gösterilen etkin çalışma alanının, depolamasını incelemek istediğiniz alan olduğunu doğrulayın.
- **Kullanılan alan** ile **aktarılan veriyi** ayırın. Bir kez saklanan 2 GB dosya yaklaşık 2 GB depolama kullanır. Sonradan indirmek veya aktarmak, başka kopya oluşturmadan günlük aktarım hakkına sayılabilir.
- Uygulamayı doğrudan kullanmayı erişim bilgisinden ayırın. Erişim bilgisi bayt hakları ile herkese açık paylaşım bağlantılarının hesap hakları ayrı sayaçlardır. Güncel WebDAV, S3 ve SFTP kodu protokol çağrılarını ve eşzamanlılığını plan tavanlarından muaf tutar; açık anahtar veya rol sınırları yine geçerlidir.
- Güncel ücretli plan kapasitesi ve fiyatı için [fiyatlandırma sayfasını](https://dosya.dev/pricing/) kullanın.

## Adımlar: hangi sınırın uygulandığını denetleyin

1. Web uygulamasını açıp kenar çubuğunun üstündeki etkin çalışma alanı adını okuyun.
2. Bu alanın kullanılan ve kullanılabilir kapasitesi için kenar çubuğunun altındaki depolama göstergesini denetleyin.
3. Duran işlemi belirleyin: API/protokol aktarımı, paylaşım bağlantısı indirmesi, anahtar veya bağlantı oluşturma, çalışma alanı daveti ya da eski geçmişe erişim.
4. Aşağıdaki tabloyla eşleştirin. Hakkın sıfırlanıp sıfırlanmadığını, öğenin süresi dolunca/kaldırılınca boşalıp boşalmadığını veya farklı plan gerektirip gerektirmediğini okuyun.
5. Yeniden denemeden önce dosya.dev mesajını okuyun. Günlük kullanım sınırı, süre aralığı sıfırlanınca açılır. Nesne sınırında genellikle eski nesne kaldırılmalı veya süresinin dolması beklenmelidir.

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Etkin çalışma alanını ve kenar çubuğunun altındaki depolama göstergesini içeren dosya.dev web genel bakış ekranı." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Kenar çubuğunun üstündeki çalışma alanı adını ve sol alt köşeye yakın depolama göstergesini denetleyin. Depolama etkin çalışma alanı kapsamındadır. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Yayımlanan ücretsiz plan hakları: incelenen durum

Aşağıdaki kamuya açık ilke değerleri 2026-10-12 tarihinde incelendi. Tarihli bir durum kaydıdır; önceki tüm aktarım sınırlarının aynı şekilde uygulandığını garanti etmez. Protokol reddini incelemeden önce aşağıdaki uygulama farkını okuyun:

| Alan | Ücretsiz plan hakkı | Nasıl boşalır veya sıfırlanır? |
| --- | --- | --- |
| Temel depolama | 5 GB, kalıcı | Gereksiz veriyi silin, uygun olduğunda çöp kutusunu boşaltın, referans depolaması ekleyin veya plan değiştirin. |
| Referans depolaması | Referans başına 5 GB, en fazla 5 referans | Ek kapasite referans programına tabidir. Durum için hesabın referans ekranına bakın. |
| Erişim bilgisi başına API, WebDAV ve S3: yayımlanan durum | İncelenen kamu tablosunda dakikada 60 istek, günde 5 GB aktarım, 2 eşzamanlı aktarım | Aşağıdaki protokol çağrı/eşzamanlılık muafiyetleri eski işleyiş özetinin yerini alır. Bayt tavanları etkin plan kataloğunu kullanır. |
| API anahtarları | 3 | Kullanılmayan anahtarı silip yenisini oluşturun. |
| Web kancası uç noktaları | Toplam 3 | Kullanılmayan uç noktayı silip yenisini oluşturun. |
| Paylaşım bağlantısı indirmeleri | Hesap başına günde 10 GB | Günlük aralık sıfırlanır. Hak dolunca ziyaretçiler geçici meşgul sayfası görür. |
| Etkin paylaşım bağlantıları | Aynı anda 5, her biri en fazla 7 gün | Kullanılmayan bağlantıyı sonlandırın veya birinin süresinin dolmasını bekleyin. |
| Sahip olduğunuz çalışma alanları | 3 | Mevcut alanlar kalır. Başkasının alanı, sahibi siz olmadıkça sayılmaz. |
| Her çalışma alanındaki üyeler | Siz dahil 5 | Gereksiz üyeyi kaldırın veya plan değiştirin. Başkasının alanına üyelik, sahip olunan üç alan sınırına dahil değildir. |
| Depolama konumları | Yayımlanan 46 konumun tamamı | Alan oluştururken seçin. Plan kataloğu daraltmaz. |
| Sürüm geçmişi | Varsayılan olarak 7 gün ve en yeni 10 sürüm | Zamanlanmış temizlik eski sürümleri kaldırır. Mevcut dosya sürümü kalır. Çalışma alanı ilkesi sürüm sayısı sınırını etkileyebilir. |
| Çöp kutusu | 7 gün | Silinen dosyalar saklama süresi dolunca kalıcı kaldırılır. |
| Etkinlik geçmişi | 7 gün | Eski etkinlik görünür saklama aralığından çıkar. |

<figure class="help-screenshot">
  <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Aktarım, bağlantı, ekip ve saklama için ücretsiz ve ücretli plan haklarını listeleyen dosya.dev adil kullanım karşılaştırma tablosu." width="704" height="657" loading="lazy" decoding="async" /></a>
  <figcaption>İncelenen bu 2026-10-12 görseli yayımlanan ilke tablosunu korur. 60 istek ve iki aktarım satırı tarihli ilke kaydıdır; güncel WebDAV veya S3 isteklerine o plan tavanlarının uygulandığını kanıtlamaz. Aşağıdaki uygulama notunu okuyun. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Protokollere güncel sınır uygulaması

2026-10-22 tarihinde incelenen kod WebDAV, S3 ve SFTP’yi olağan REST’ten ayırır: plan tavanı protokol istek sayısını veya eşzamanlı aktarımları sınırlamaz. Açık anahtar veya rol bazlı istek ya da eşzamanlılık sınırı yine geçerlidir. Planın günlük veri çıkışı tavanları da bu protokollerde etkindir; ağ geçidinin bağımsız kötüye kullanım sınırı ayrıdır. Bayt tavanı etkin plan kataloğundan yüklenir; sabit yedek değer, üretimdeki güncel hakkı kanıtlamaz.

Bu nedenle güncel S3 veya WebDAV reddini kendi açıklamasına göre okuyun. Eski kamu tablosundaki dakikada 60 istek ve iki eşzamanlı aktarım tek başına geçerli teşhis değildir. Varsa anahtar/rol veya sıklık sınırı mesajını ve Retry-After bilgisini kullanın.

## Sınıra ulaşıldığında ne olur?

Adil kullanım aktarım hakları her aktarımı yavaşlatmak yerine sonraki işleri duraklatır. Sınırı aşan istekler süre aralığı sıfırlanana kadar reddedilir. Paylaşım bağlantısı geçici meşgul sayfası gösterebilir. Zaten süren aktarımın bitmesine izin verilir. Aktarım hakkını doldurmak dosyaları silmez veya erişim bilgisini iptal etmez.

Sayı sınırları farklı işler. Örneğin üç API anahtarında mevcut anahtarlar çalışır. Ancak biri silinene veya plan değişene kadar yenisi oluşturulamaz. Beş etkin ücretsiz paylaşım bağlantısında mevcut bağlantılar etkin kalır. Yenisinden önce birini sonlandırın veya süresinin dolmasını bekleyin.

Saklama, kullanım sayacı değil zamanlanmış temizliktir. Saklama süresinden eski ücretsiz dosya sürümü otomatik kaldırılabilir. Çöp kutusu zamanlamasına göre kalıcı boşaltılır. Eski etkinlik görünür geçmişten çıkar. Silinmemiş dosyanın mevcut sürümü, sürüm geçmişi temizliğinde kaldırılmaz.

## Veri çıkış ücreti olmaması sınırsız ücretsiz aktarım değildir

dosya.dev faturanıza gigabayt başına veri çıkış ücreti eklemez. Ücretsiz planda API/protokol erişim bilgileri ve herkese açık paylaşım indirmeleri için belgelenmiş günlük adil kullanım hakları vardır. Sınır dolunca ilgili aralık sıfırlanana kadar işler durur. Sürpriz aktarım ücreti oluşmaz.

Ücretli planlarda şu anda API, WebDAV ve S3 için varsayılan plan kotası yoktur. Paylaşım bağlantısı indirmeleri de kotasızdır. Kötüye kullanımı önleyen genel güvenlik ve istek sıklığı sınırları her plana uygulanabilir. Protokol iş yükü için geliştirici başvurusunu denetleyin. Kişisel depolama hesabını herkese açık dağıtım altyapısı saymadan önce desteğe başvurun.

## Beklenen sonuç

Davranışın depolama kapasitesi, süreye bağlı aktarım hakkı, nesne sayısı veya saklama süresiyle ilgili olup olmadığını belirleyebilirsiniz. Mevcut çalışma alanının depolamasının nerede gösterildiğini bilirsiniz. Sıfırlamayı bekleme, kullanılmayan öğeyi kaldırma, saklama süresi dolmayanı geri yükleme veya güncel ücretli planları inceleme arasında karar verebilirsiniz.

## Sınırlar ve inceleme tarihi

Bu kılavuz, 2026-10-12 tarihinde incelenen kamuya açık ilkeyi korur ve 2026-10-22 tarihli dar uygulama kontrolünü ekler. [Adil kullanım](https://dosya.dev/fair-use/) ve [fiyatlandırma](https://dosya.dev/pricing/) sayfaları kamuya açık ilkeyi anlatır; güncel protokol kodu plan tavanlarını açık erişim sınırlarından ayırır. Kesin etkin bayt sınırları, sıfırlanma zamanı ve ilgili sayaç, yüklenen plan kataloğundan ve ürün yanıtından gelir; bu kod incelemesinde üretim plan kataloğu sorgulanmadı. Yeni erişim bilgisi oluşturmanın hesap düzeyindeki paylaşım hakkını değiştirdiğini varsaymayın.

## Sorun giderme

**Yüklemede yeterli depolama yok deniyor.** Etkin çalışma alanını ve kenar çubuğu göstergesini denetleyin. Gereksiz veriyi kaldırın, çöp kutusuyla saklanan sürümleri inceleyin veya kapasite ekleyin. Alan değiştirmek gösterilen kapasiteyi değiştirir.

**API, WebDAV veya S3 istemcisi sıklık sınırı yanıtı alıyor.** Hızlı otomatik denemeleri durdurup tam ret mesajını okuyun. WebDAV, S3 ve SFTP’ye plan istek sayısı/eşzamanlılık tavanları uygulanmaz; açık anahtar/rol sınırları, günlük veri çıkışı ve bağımsız kötüye kullanım sınırları işi yine reddedebilir. REST’e o arayüz için yüklenen plan tavanları da uygulanabilir. Varsa Retry-After süresine uyun; açık eşzamanlılık reddinde paralelliği azaltın. Her 429’u ücretsiz plandaki 60 istek sınırı saymak yerine ilgili bayt aralığının sıfırlanmasını bekleyin.

**Herkese açık paylaşım bağlantısı geçici meşgul sayfası gösteriyor.** Hesap günlük 10 GB ücretsiz paylaşım indirme hakkını doldurmuş olabilir. Bağlantı ve kaynak dosya korunur. Ziyaretçiler günlük aralık sıfırlandıktan sonra dönebilir.

**Yeni paylaşım bağlantısı oluşturulamıyor.** Ücretsiz planda aynı anda beş etkin bağlantı olabilir. Birini sonlandırın veya süresinin dolmasını bekleyin. Bağlantılar en fazla yedi gün sürer.

**dosya.dev başka çalışma alanı oluşturmuyor veya üye davet etmiyor.** Ücretsiz planda şu anda üç alana sahip olunabilir. Her alanda sahibi dahil beş üye olabilir. Sınıra ulaşmak mevcut alanları veya üyeleri kaldırmaz.

**Eski sürüm, silinen dosya veya etkinlik kaydı eksik.** Geçerli yedi günlük ücretsiz saklama süresini denetleyin. Öğeleri süre dolmadan geri yükleyin. Temizlikten sonra plan değiştirmek süresi dolmuş geçmişi geri getiremez.

## Sık sorulan sorular

### Ücretsiz planın süresi dolar mı?

Hayır. Yayımlanan ücretsiz plan kalıcıdır, 5 GB ile başlar ve kart gerektirmez.

### Ücretsiz planda özellikler kapalı mı?

Bazı özellikler ücretli plan gerektirir. Çalışma alanını markalama ve depolama alanınızı aile üyeleriyle paylaşma bunlar arasındadır. Ücretsiz plan kullanıcıları başka birinin aile planına katılabilir. Güncel fiyatlandırma sayfasına göre canlı destek ücretli planlarda sunulur. Ücretsiz planda da destek talebi oluşturabilirsiniz. Ücretsiz planın kullanım sınırları daha düşük, saklama süreleri daha kısadır. Seçim yapmadan önce [güncel plan karşılaştırmasını](https://dosya.dev/pricing/) inceleyin.

### Çok veri aktarırsam dosya.dev ücret alır mı?

Gigabayt başına veri çıkış ücreti eklenmez. İlgili ücretsiz kullanım sınırı sıfırlanana kadar sonraki istekleri veya indirmeleri duraklatır.

### Başkasının çalışma alanına katılmak sahip olduğum üç alandan birini kullanır mı?

Hayır. Yayımlanan sınır sahibi olduğunuz çalışma alanları içindir.

## İlgili kılavuzlar

- [Hesap oluşturun ve e-postanızı doğrulayın](/account/create-and-verify-account)
- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Çalışma alanı oluşturun ve depolama konumunu seçin](/workspaces/create-and-choose-region)
- [API anahtarı oluşturun ve koruyun](/developers/api-key)