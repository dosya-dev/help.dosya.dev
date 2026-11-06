---
{
  "articleId": "hc-create-link",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenli dosya paylaşım bağlantısı oluşturun",
  "summary": "Alıcı erişimi, parola, geçerlilik süresi, indirme denetimleri ve çalışma alanı ilkesiyle bulut dosyası paylaşım URL’si oluşturup test edin.",
  "category": "sharing",
  "articleSlug": "create-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/share/download-session.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/view-only-image.ts, apps/api/src/lib/share/view-only-image.unit.test.ts, herkese açık paylaşım yolları ve ilgili testler üzerinden yerel kaynak incelemesi yapıldı. Güncel etiketler, rol ve çalışma alanı denetimleri, herkese açık ve kısıtlı alıcılar, parola, geçerlilik süresi ve indirme sınırları, önizleme bayt oturumu sayımı, biçime özgü salt görüntüleme görseli teslimi, Free plan sınırları, ayarlı kilitlerle kişisel kilit açma farkı, bildirim sonuçları, ayrı bağlantı sonucu ve e-posta gönderimi tamamlanma akışları, anında geçersiz kılma, bağlantıyla paylaşımın başlık ve mesaj istek alanlarıyla kayıtlı paylaşım sayfası değerleri doğrulandı. Düzeltme 2026-10-23 tarihinde apps/web/src/components/share-modal.tsx:348-350,409-410, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/lib/share/create.ts:91-93,214-216,373,435 ve apps/api/src/lib/share/create.unit.test.ts:505-507 üzerinden kontrol edildi. Mevcut bağlantıyla paylaşım isteği baş ve son boşlukları kırpılmış başlık ve mesajı paylaşımda saklar. Mevcut oluşturma ve sonuç görüntüleri incelendi, doğruluğunu koruyor.",
  "related": [
    "hc-password-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-folder-link"
  ],
  "keywords": [
    "güvenli dosya paylaşım bağlantısı oluşturma",
    "bulut dosyası paylaşım URL’si",
    "parolalı dosya bağlantısı",
    "geçerlilik süreli dosya paylaşımı",
    "belirli alıcılarla özel paylaşım",
    "salt görüntülemeli dosya bağlantısı"
  ],
  "sourceRevision": 7,
  "sourceHash": "482bc24b474aea4d1041876d83b83fd27de5b164ba971cf7a4921bc05bd350ef"
}
---
**Dosyalar** bölümünde yüklemesi bitmiş dosyada **Paylaş** seçeneğini seçin. Herkese açık URL için **Bağlantıyla**, belirli alıcılar için **E-postayla** kullanın. Erişim denetimlerini ayarlayıp göndermeden önce sonucu özel olarak test edin.

## Başlamadan önce

- Etkin çalışma alanını, dosya adını ve yüklemenin tamamlandığını doğrulayın. Paylaşım URL’si seçilen çalışma alanı öğesine yönelir, yerine başka dosya yüklemez.
- Rolünüzde **Paylaşım bağlantısı oluştur** izni gerekir. Klasörle kısıtlı üye yalnızca atanan alt ağaçtaki hedefleri paylaşabilir.
- Gizli hedef, kendisinden gizlendiği üyeye kullanılamaz görünür. Hedefte veya üst klasörde **Tam kilit** ayarlıysa mevcut üye oturumunuzda kişisel kilit açma izni olsa bile herkese açık bağlantı oluşturulamaz.
- URL’nin iletilebilip iletilemeyeceğine karar verin. **Bağlantıyla**, parola, geçerlilik süresi ve diğer denetimlere tabi olarak URL’yi elinde bulunduran herkese açıktır. **E-postayla** erişimi doğrulanmış adreslerle sınırlayabilir.
- Hassas URL ve parolaları herkese açık taleplere veya ekran görüntülerine koymayın.

## Adımlar

### Paylaşımı kimlerin açabileceğini seçin

1. **Dosyalar** bölümünde yüklemesi bitmiş dosyayı bulun. Satır/kart menüsünden veya sağ tık menüsünden **Paylaş** seçeneğini seçin.
2. **Paylaşım** başlığının altındaki hedef adını doğrulayın.
3. Gönderime uygun alıcı yolunu seçin:
   - **Bağlantıyla**, **Bağlantıya sahip herkes bu dosyaya erişebilir.** mesajını gösterir. Bağlantıyı elinde bulundurmaya dayalı URL oluşturur, davet göndermez.
   - **E-postayla** en fazla 50 farklı geçerli adres kabul eder. Özel bağlantı için **Yalnızca bu kişiler açabilir.** seçili kalsın. Her ziyaretçi davetli adresi ve o adrese e-postayla gelen tek kullanımlık kodu girmelidir.
4. Kısıtlı e-posta erişiminde kod 15 dakika geçerlidir, beş yanlış denemeye izin verir. Başarılı alıcı erişimi en fazla 30 dakika sürer. Yalnızca URL’yi iletmek başka adres eklemez.

<figure class="help-screenshot">
  <a href="/screenshots/share-by-link-2026-10-10.webp">
    <img src="/screenshots/share-by-link-2026-10-10.webp" alt="project-notes.txt paylaşımında bağlantıyla paylaşım ve 7 gün seçili, bağlantı oluşturma hazır." width="454" height="394" loading="lazy" decoding="async" />
  </a>
  <figcaption>Herkese açık URL için <strong>Bağlantıyla</strong> kullanın. <strong>Bağlantı süresi</strong> değerini doğrulayın. Yalnızca görünen hedefi doğruladıktan sonra oluşturun. <a href="/screenshots/share-by-link-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Geçerlilik süresini ve indirmeyi ayarlayın

1. **Bağlantı süresi** değerini inceleyin. Web seçenekleri **1 saat**, **24 saat**, **7 gün**, **30 gün**, **90 gün**, **Özel tarih…** ve **Hiçbir zaman** şeklindedir.
2. Özel zaman en az bir dakika, en fazla 3.650 gün ileride olmalıdır. Çalışma alanı ilkesi uzun seçimi sessizce kısaltabilir, başlangıç varsayılanını da belirleyebilir. Oluşturduktan sonra kaydedilen süreyi kontrol edin.
3. **Gelişmiş ayarlar** bölümünü açıp yalnızca gönderim için gereken denetimleri uygulayın:
   - **Parola (isteğe bağlı)** baş ve son boşlukları çıkarıldıktan sonra en az sekiz karakter gerektirir. Alıcının e-posta doğrulamasından bağımsızdır.
   - **Salt görüntüleme.** normal ek indirmesini engeller, uygun satır içi önizlemeleri sunar. JPEG, PNG ve HEIC, uzun kenarı en fazla 1.600 px olan WebP olarak yeniden kodlanır. WebP, AVIF, GIF, SVG, BMP ve ICO için bu sunucu çözücüsü yoktur. Orijinal baytlarıyla satır içinde gösterilebilirler. Bu yüzden salt görüntüleme her görselin kaynak baytlarının gizleneceğini garanti etmez. Görünen her içerik yine kaydedilebilir.
   - **Fotoğraf üstverilerini kaldırın.** Teslim edilen fotoğraflardan konum, kamera ve çekim zamanı üstverilerini çıkarır. Çalışma alanındaki orijinal değişmez.
   - **İndirme sınırı (isteğe bağlı)**, 1 ile 10.000 arasında tam sayı kabul eder. İlk uygun önizleme veya indirme bayt oturumu bir kontenjan kullanır. Salt görüntüleme önizlemesi de buna dâhildir. Aynı dosya için bir saatlik imzalı oturum içindeki sonraki Range istekleri aynı kontenjanı kullanır. Yeni tarayıcı veya daha sonraki oturum başka kontenjan kullanabilir.
4. Pencerede **Başlık (isteğe bağlı)** da bulunur. Mevcut **Bağlantıyla** isteği, baş ve son boşlukları kırpılmış **Başlık (isteğe bağlı)** ve mesajı paylaşımda saklayıp alıcı sayfasında gösterir. Dosya adı gönderimi tek başına tanımlamıyorsa açık başlık girin. Oluşturduktan sonra **Paylaşıldı** içinde kayıtlı değerleri doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp">
    <img src="/screenshots/share-password-2026-10-10.webp" alt="Güvenli dosya bağlantısında parola, salt görüntüleme, üstveri kaldırma ve indirme sınırı için gelişmiş denetimler." width="454" height="748" loading="lazy" decoding="async" />
  </a>
  <figcaption>URL oluşmadan parola, salt görüntüleme önizlemesi, fotoğraf üstverisi kaldırma ve sayısal indirme üst sınırını birleştirmek için <strong>Gelişmiş ayarlar</strong> açın. <a href="/screenshots/share-password-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

### Gönderimi oluşturup doğrulayın

1. **Bağlantıyla** ile URL oluşturup kopyalayın. **E-postayla** ile davetleri gönderin:
   - **Bağlantıyla** için **Bağlantı oluştur** seçeneğini seçip **Paylaşım bağlantısı oluşturuldu** sonucunu bekleyin. Kopyalama simgesini kullanıp **Tamam** seçeneğini seçin. Otomatik pano başarısı **Bağlantı kopyalandı — Paylaşım bağlantısı panoya kopyalandı.** ile doğrulanır.
   - **E-postayla** için **Gönder** seçeneğini seçin. Başarı bildirimi kaç adrese davet ulaştığını ve başarısız olanları gösterir. Pencere sıfırlanıp kapanır. **Paylaşım bağlantısı oluşturuldu** veya kopyalama sonucu göstermez.
2. **Paylaşıldı → Paylaştıklarım** bölümünde kayıtlı satırı inceleyin. Ayrıntısında kimlerin açabileceği, kayıtlı süre, parola durumu ve **İndirme: İzinli** veya **Salt görüntüleme** görünür. E-posta penceresi kapandıktan sonra kayıtlı URL’yi de buradan alırsınız.
3. Herkese açık bağlantıda kopyalanan adresi özel pencerede açın. Kısıtlı e-posta gönderiminde adresi **Paylaşıldı → Paylaştıklarım** bölümünden alıp tek kullanımlık kodu alabilen davetli bir posta kutusuyla deneyin.
4. Hedefi, parola istemini, alıcı doğrulamasını, süreyi ve indirme davranışını doğrulayın. Tek kontenjanlı gönderimi denerken dosya baytlarını açmayın. Uygun satır içi önizleme bile tek kontenjanı tüketir. Özel pencerede bayt testi ve bir alıcı oturumu ikisi de başarılı olacaksa sınırı en az iki yapın.
5. **Bağlantıyla** adresini ancak kontrolden sonra dağıtın. Mümkünse parolayı ayrı gönderin. **E-postayla** davetleri zaten göndermiştir. Bağlantı sonucu beklemek yerine başarısız adresleri düzeltip yeniden deneyin.

<figure class="help-screenshot">
  <a href="/screenshots/share-created-2026-10-10.webp">
    <img src="/screenshots/share-created-2026-10-10.webp" alt="Oluşturulan URL, kopyalama simgesi ve tamam işlemiyle paylaşım bağlantısı sonucu." width="454" height="331" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Tamam</strong> seçmeden önce oluşturulan adresin tamamını kopyalayın. Özel alıcı testinde aynı adresi kullanın. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Yeni satır, seçilen hedef, son geçerlilik süresi, parola durumu, alıcı kapsamı ve indirme moduyla **Paylaşıldı → Paylaştıklarım** altında görünür. Özel penceredeki ziyaretçi istediğiniz dosyaya ulaşır. Erişim denetimine tabi baytlar sunulmadan önce ayarlanan tüm doğrulamalarla karşılaşır.

## Plan ve çalışma alanı sınırları

- Free plandaki oluşturucu, çalışma alanları toplamında beş etkin paylaşım bağlantısına sahip olabilir. Tam ret mesajı: **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**
- **Hiçbir zaman** veya daha uzun süre seçilse bile Free bağlantıları yedi günle sınırlanır. Daha kısa çalışma alanı üst sınırı geçerlidir.
- Geçersiz kılınan ve süresi dolan URL’ler etkin bağlantı kontenjanını artık kullanmaz.
- Free hesaba ait herkese açık paylaşım trafiği için UTC günü başına 10 GiB kota vardır. Tükenince alıcılar **This link's owner has reached their free plan's daily share-transfer allowance. Try again later - or the owner can upgrade for unmetered sharing.** görür.
- Çalışma alanı paylaşım bağlantılarını kapatabilir, hepsine parola zorunluluğu getirebilir, varsayılan veya en uzun geçerlilik süresi belirleyebilir.
- Çok dosyalı bağlantı 1 ile 100 dosya destekler. 101 dosya **Maximum 100 files per share link** ile reddedilir.

Bu sınırlar yalnızca formdaki görüntüye değil, sonuçta kaydedilene uygulanır. Dağıtmadan önce **Paylaşıldı** içindeki son satırı doğrulayın.

## Kilitler, gizleme ve sonraki değişiklikler

Herkese açık bağlantı oluşturma, üyenin geçici kilit açmasını bilerek yok sayar. Seçilen dosyada veya üst klasörde **Tam kilit** ayarlıysa uygun izinle bu ayarlı kilidi kaldırın veya değiştirin. Ya da ayrı gönderim kopyası paylaşın. Gizli dosya, göremeyen role bulunamadı olarak bildirilir.

URL oluştuktan sonra hedefe **Tam kilit** ayarlanırsa veya hedef bağlantıyı oluşturandan gizlenirse açılışta herkese açık erişim engellenir. Ayarlı durum kaldırılınca değiştirilmemiş ve geçersiz kılınmamış bağlantı yeniden erişilebilir olabilir. Geçersiz kılma farklıdır: belirteci kalıcı olarak sonlandırır.

Hedef düzeyindeki **Salt görüntüleme**, bağlantı indirmeye izin vererek oluşturulmuş olsa bile onu fiilen salt görüntülemeli yapar. Kişisel kilit açma izinleri bu herkese açık bağlantı kararlarının hiçbirini aşmaz.

## Geçersiz kılma ve geri alınamayan sonuçlar

**Paylaşıldı → Paylaştıklarım** bölümünde doğru satırı bulun. **Paylaşım bağlantısını geçersiz kıl** seçeneğini seçip **Geçersiz kıl** ile onaylayın. Sonraki istekler hemen **This share link has been revoked** döndürür. URL yeniden etkinleştirilemez. Erişim geri verilecekse yenisini oluşturun.

Geçersiz kılma kaynak dosyayı silmez, indirilmiş kopyayı geri almaz, gönderilmiş e-postayı geri çekmez ve aynı hedefin diğer etkin URL’lerini değiştirmez. Öğe hiçbir yerde paylaşılmamalıysa tüm satırları inceleyin.

## Sorun giderme

**Bağlantı oluştur, paylaşımın kapalı olduğunu veya parola gerektiğini söylüyor.** Mesajdaki çalışma alanı ilkesini izleyin. Bu denetimleri yalnızca izinli çalışma alanı yöneticisi değiştirmelidir.

**Seçilen süre Paylaşıldı içinde daha kısa.** Free plan ve çalışma alanı üst sınırları uzun seçimleri kısaltır. Kayıtlı zaman damgası geçerlidir.

**Form kilitli veya bulunamayan dosya bildiriyor.** Öğenin rolünüze görünür olduğunu ve ayarlı Tam kilit altında olmadığını doğrulayın. Kişisel kilit açma parolasını yeniden girmek kalıcı herkese açık belirtece izin vermez.

**Özel alıcı devam edemiyor.** Davetli adresi aynen kullanmalıdır. Tek kullanımlık kod 15 dakikada geçersizleşir, yeni kod gönderilince eskisinin yerine geçer. Beş yanlış denemeden sonra yeni kod isteyin.

**İndirme sınırı erken tükendi.** Özel pencere önizlemeniz veya indirmeniz bir kontenjan tüketebilir. Aynı dosyanın bir saatlik imzalı oturumundaki Range istekleri birlikte sayılır. Başka tarayıcı, başka dosya veya sonraki oturum başka kontenjan kullanabilir.

**Alıcı Free plan aktarım mesajı görüyor.** UTC günü kotasının yenilenmesini bekleyin veya hesabın sahibi planı değiştirsin. Aynı Free sahibinin yeni bağlantı oluşturması ayrı kota oluşturmaz.

## Sık sorulan sorular

### Herkese açık paylaşım alıcısına dosya.dev hesabı gerekir mi?

Hayır. **Bağlantıyla** ziyaretçisi URL’nin denetimlerine tabi olarak herkese açık sayfayı açar. Kısıtlı **E-postayla** erişimi, çalışma alanı üyeliği yerine davetli posta kutusunun kontrolünü doğrular.

### Gönderdikten sonra URL’yi düzenleyebilir miyim?

Oturum gerektiren API bazı ayarların yerinde güncellenmesini destekler. Mevcut web akışı ise bağlantı oluşturur ve geçersiz kılar. Arayüzünüzde gerçekten bulunan denetimleri kullanıp her değişiklikten sonra yeniden test edin.

### Paylaşım parolası Tam kilit ile aynı mı?

Hayır. Paylaşım parolası o URL’yi korur. **Tam kilit** çalışma alanındaki hedefe veya klasör ağacına ayarlanır. Üyenin geçici kilit açmasından bağımsız olarak oluşturmayı veya herkese açık erişimi engeller.

## İlgili rehberler

- [Paylaşım bağlantısına parola koyun](/sharing/password-link)
- [Bağlantıyı belirli alıcılarla kısıtlayın](/sharing/named-recipients)
- [Salt görüntüleme ile indirmeyi kapatın](/sharing/share-disable-downloads)
- [Bağlantı süresini ayarlayıp doğrulayın](/sharing/link-expiry)
- [Paylaşım URL’sini geçersiz kılın](/sharing/revoke-link)
- [Bulut klasörü paylaşın](/sharing/folder-link)
