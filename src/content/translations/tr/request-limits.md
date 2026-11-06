---
{
  "articleId": "hc-request-limits",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteği tür, boyut, sayı ve süresini ayarlayın",
  "summary": "İsteğin ne kabul ettiğini, dosyaların yerini, yüklemenin bitişini ve yükleyen klasörlerinin düzenini seçin.",
  "category": "sharing",
  "articleSlug": "request-limits",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel Dosya iste, İsteği düzenle pencereleri, genel istek koşul/ön kontrol hataları, web/API kaynağı ve odaklı testler 2026-10-12 tarihinde doğrulandı. Görseller yerel güncel API test ortamı ve kurmaca istek verisi kullanır. Uzantı, tek dosya boyutu, toplam sayı ve süre girdileri; sunucu denetimi; varsayılan yükleyen klasörleri; başlık klasörü; hedef görünürlüğü/tam kilit ve alan depolama koşulları doğrulandı. Üretim e-postası ve büyük çok parçalı aktarım denenmedi. Görsel ve tekrar eden metin rehberin mevcut yönergesi ve görsel konusuyla incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel varlık değişmedi.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-storage-usage"
  ],
  "keywords": [
    "dosya isteği sınırları",
    "izin verilen uzantılar",
    "en büyük dosya boyutu",
    "en fazla dosya",
    "istek geçerlilik süresi",
    "yükleyen klasörleri",
    "yükleme hedefi"
  ],
  "sourceRevision": 2,
  "sourceHash": "1cd58caa872542fbbed21aae46da2ec06a68e456aca73f84ed3f300d8058814d"
}
---
**Dosya istekleri → Yeni istek** açın. **Bağlantıyla** veya **E-postayla** seçip **Gelişmiş ayarlar** açın. Tür için **İzin verilen uzantılar**, tek dosya için **En büyük dosya boyutu (MB)**, toplam yuva için **Dosya sayısı sınırı** kullanın. Genel sayfa seçim öncesi etkin kuralları gösterir.

## Başlamadan önce

- Erişebildiğiniz mevcut hedef seçin. Gizli, eksik veya tam kilitli klasör genel yükleme hedefi olamaz.
- En büyük asıl dosyayı ve toplam gönderimi tahmin edin. Test yüklemesi de yuva kullanır.
- Alıcı alanın boş depolamasını kontrol edin. Boş alan bırakmak depolama veya çalışma alanı ilkesini aşmaz.
- Her yükleyene ayrı klasör gerekip gerekmediğini seçin. Yeni istekte varsayılan açıktır.

## Adımlar: istek kurallarını ayarlayın

1. **Dosya istekleri** açıp **Yeni istek** seçin.
2. Kendiniz dağıtacağınız URL için **Bağlantıyla**, izlenen davet için **E-postayla** seçin.
3. Açık başlık ve mesaj girin. Ne gönderileceğini anlatır.
4. **Sona erme** seçin: **Hiçbir zaman**, **1 gün**, **7 gün**, **30 gün** veya **90 gün**. İlk seçim **7 gün**.
5. **Yükleme hedefi** seçin. Klasör seçilmezse **Kök (çalışma alanının en üst düzeyi)** görünür.
6. Gönderimler ayrı kalacaksa **Her yükleyen için ayrı klasör oluştur** seçili olsun. Başlık varsa dosya.dev başlık klasörü, altında her yükleyene klasör oluşturur.
7. **Gelişmiş ayarlar** açın.
8. **İzin verilen uzantılar** başta noktayla ve virgülle ayrılmış girilsin: örneğin `.pdf, .svg, .png`.
9. En büyük tek dosya için **En büyük dosya boyutu (MB)** girin.
10. İstek genelindeki tamamlanmış dosya yuvası için **Dosya sayısı sınırı** girin.
11. İsteği üretin veya gönderin. Genel sayfayı özel pencerede açıp **Accepts**, **Per file**, **Slots** satırlarını doğrulayın.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp"><img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Brand asset collection için Gelişmiş ayarlarda PDF, SVG, PNG uzantıları, 50 MB en büyük boyut ve 12 dosya sınırıyla Dosya iste penceresi." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Uzantı, tek dosya boyutu ve toplam sayıyı birlikte inceleyin. Ayrı yükleyen klasörü kabulü değil, düzeni kontrol eder. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Her sınırın davranışı

**İzin verilen uzantılar** son dosya uzantısını harf büyüklüğünden bağımsız karşılaştırır. Liste varsa uzantısız dosya tarayıcı tür kontrolünü geçemez. Uzantıyı yeniden adlandırmak içeriği dönüştürmez.

**En büyük dosya boyutu (MB)** tek dosyaya uygulanır. Toplam aktarım boyutu sınırı değildir. Tarayıcı hazırlanmış büyük dosyayı yükleme öncesi reddeder, API kayıttan önce tekrar kontrol eder.

**Dosya sayısı sınırı** istek genelindeki tamamlanmış yüklemeleri sayar. Genel sayfa mevcut sayıyı çıkarıp kalan yuvayı gösterir. Tümü dolunca bırakma alanını kapatır, isteğin dolu olduğunu söyler.

**Sona erme** oluşturma veya düzenleme zamanına göre son tarih saklar. Sonrasında genel sayfa dosya kabul etmez. **Hiçbir zaman** istek düzeyi süreyi kaldırır. Geçersiz kılma, depolama ve diğer koşullar sürer.

## Yükleyen klasörleri ve hedef

Yükleyen klasörleri açıksa dosya.dev adı girilen ad, doğrulanmış davet adresi, girilen e-posta, bırakılan klasör adı veya misafir kodundan seçer. İki kişi aynı adı seçerse kod klasörleri ayrı tutar.

Klasör seçimi alan sınırlarına tabidir. Sınırlı üye yalnızca izinli alt ağacı hedefler. Oluşturan kendi oturumunda geçici açsa da istek tam kilitli klasöre yönlenemez.

## Beklenen sonuç

Genel istek sayfası etkin kuralları belirtir. Kabul edilen dosya hazırlanıp gönderilebilir. Yasak uzantı, büyük/boş dosya ve kalan sayıyı aşan dosya aktarımdan önce işaretlenir. Tam dosyalar seçili hedefe, açıksa yükleyen klasörlerine gider.

## Sınırlar ve düzenleme davranışı

- Boş gelişmiş alan, o alana isteğe özgü kısıt eklemez.
- Güncel denetimlerde düzenleme sırasında sıfır girmek boyut/sayı kısıtını temizler. Negatif ve sonlu olmayan değer API tarafından reddedilir.
- Kural düzenleme sonraki gönderimi etkiler, alınmış dosyayı yazmaz veya kaldırmaz.
- İstek sınırları depolama ayırmaz. Başka yükleme veya çalışma alanı ilkesi bitişten önce kapasite kullanabilir.

## Sorun giderme

**Geçerli dosya kabul edilmiyor.** Son uzantıyı görünen etiketlerle karşılaştırın. Yalnızca adını değiştirmek yerine kabul edilen biçime dışa aktarın.

**İstek tüm yuvalar dolu diyor.** Ayrıntıyı açıp tam yüklemeleri inceleyin. Daha fazlası gerekiyorsa **Dosya sayısı sınırı** artırın veya yeni istek açın.

**Dosya isteğe uyuyor ama hata veriyor.** Alan depolamasını, kilitleri, hizmet durumunu kontrol edin. İstek boyut sınırı koşullardan yalnızca biridir.

**Hedef seçilemiyor.** Klasörün varlığını, role görünürlüğünü ve tam kilitli olmadığını doğrulayın. Gerekirse başka erişilebilir klasör seçin.

## Sık sorulan sorular

### Dosya sayısı sınırı yükleyen başına mı?

Hayır. Yükleyenler genelinde tamamlanmış toplam dosya sayısıdır.

### En büyük dosya boyutu tüm gruba mı uygulanır?

Hayır. Her dosyaya ayrı uygulanır.

### Bağlantıyı gönderdikten sonra sınır değişir mi?

Evet, isteği hâlâ yönetebiliyorsanız. Sonraki yükleme yeni kuralı kullandığı için kayıttan sonra aynı genel URL adresini yeniden test edin.

## İlgili rehberler

- [Dosya istekleri](/sharing/file-request)
- [İstek parolası ekleme](/sharing/request-password)
- [Yükleyen daveti ve takibi](/sharing/request-recipients)
- [İstek yüklemesini tamamlama](/sharing/request-upload)
- [Depolama alanı kullanımı](/uploading/storage-usage)