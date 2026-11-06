---
{
  "articleId": "hc-download-choose-method",
  "locale": "tr",
  "revision": 1,
  "title": "Doğrudan indirme veya ZIP arşivi seçin",
  "summary": "Tek bulut dosyasını doğrudan indirin; klasörleri ve seçili öğeleri arşiv sınırları içinde bir veya daha fazla ZIP akışı olarak alın.",
  "category": "uploading",
  "articleSlug": "download-choose-method",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde yerel kaynaklar apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/lib/archive-download.test.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/pages/api/files/download-archive.access.unit.test.ts, apps/api/src/pages/api/files/download-archive.get.unit.test.ts, apps/api/src/pages/api/files/download-archive.repo.unit.test.ts, apps/api/src/lib/archive-stream.ts ve apps/api/src/lib/archive-stream.unit.test.ts incelendi. Tek dosya/ZIP olarak indir kontrolleri, arşiv akışı, bölünmüş istek sınırları, sunucu arşiv sınırları, erişilemeyen kayıtların sessiz filtrelenmesi, tümü erişilemezken normal 404 yanıtı ve yalnız nesne okuma hatalarına ait eksik notları doğrulandı. Güncel tek dosya menü görüntüsü incelendi; genel akış haritası ürün arayüzü gibi sunulmak yerine kaldırıldı. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/files.tsx dosya menüsündeki İndir görünürlüğünün download_files iznine bağlı olduğu; apps/api/src/pages/api/files/[id]/download.ts kaynağının ise salt görüntüleme ve diğer erişilemez hedefleri ayrıca reddettiği doğrulandı. Eksik işlem ile görünür ama reddedilen işlem ayrıldı. İlk tam inceleme tarihi korundu; üretimden indirme yapılmadı.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-folder-download-troubleshoot",
    "hc-download-clean-up-local-copy"
  ],
  "keywords": [
    "doğrudan dosya indirme",
    "ZIP arşivi indirme",
    "bulut klasörü indirme",
    "toplu bulut indirme",
    "ZIP arşivi sınırı",
    "dosya.dev ZIP olarak indir"
  ],
  "sourceRevision": 6,
  "sourceHash": "b8c54a2263b0aecba2d37f5146670593141dab3091e6ea5cef09028f583ff954"
}
---
Tek dosyanın güncel baytlarını ve adını arşivsiz almak için **İndir** kullanın. Klasör yapısını koruyan paket için klasörün indirme işlemini veya çoklu seçimde **ZIP olarak indir** kullanın. Büyük seçim birkaç ZIP halinde gelebilir.

## Adımlar

### Doğru yöntemi seçin

| İhtiyaç | İşlem | Gelen sonuç |
| --- | --- | --- |
| Tek güncel dosya | Dosya menüsünden **İndir** seçeneğini seçin | Güncel adıyla dosyanın kendisi |
| Tek klasör | Klasör menüsünden indirme işlemini seçin | Erişilebilir klasör içeriğini içeren ZIP |
| Seçili dosya veya klasörler | Kutularını işaretleyip **ZIP olarak indir** seçeneğini seçin | Bir veya daha fazla ZIP akışı |
| Eski dosya sürümü | Sürüm geçmişinden o sürümü indirin | Bu Dosyalar akışından ayrı, seçili eski sürüm |

Tek dosyanın kutusunu işaretleyip **ZIP olarak indir** seçmek de arşiv ister. Dosyayı doğrudan almak için üç nokta veya sağ tık menüsünü açın.

### İndirmeden önce

- İçeriğin çalışma alanında **Dosyalar** bölümünü açın.
- Rolünüzde indirme iznini doğrulayın. `download_files` yoksa normal indirme kontrolleri gizlenir.
- Cihazdaki boş depolama alanını ve tarayıcının indirme konumunu kontrol edin.
- Başlamadan çoklu seçimi inceleyin. Sunucu klasörü indirilebilir alt öğelerine genişletir; tek seçili satır binlerce dosyayı temsil edebilir.
- Yerel sonucu doğrulayana kadar bulut dosyalarını yerinde tutun. İndirme yerel kopya oluşturur; kayıtlı öğeyi kaldırmaz.

### Tek dosyayı doğrudan indirin

1. **Dosyalar** bölümünde dosyayı bulun; etkin çalışma alanı ve gezinti yolunu doğrulayın.
2. Satırın üç nokta veya sağ tık menüsünde **İndir** seçeneğini bulun.
3. Adı belirtilen dosya için **İndir** seçeneğini seçin.
4. Tarayıcının kaydetme davranışını izleyin. Konum sorabilir veya ayarlı İndirmeler klasörüne kaydedebilir.
5. Sonucu açıp adını ve bayt boyutunu bulut öğesiyle karşılaştırın.

Doğrudan indirme, ZIP açmayı gerektirmez ve tek dosya için en açık seçenektir. Son yerel konumu tarayıcı belirler; dosya.dev sonucu başka bulut klasörüne kaydetmez.

### Klasörü veya seçimi ZIP olarak indirin

1. **Dosyalar** bölümünde gereken satırları işaretleyin. **ZIP olarak indir** seçmeden seçim çubuğundaki üst düzey öğe sayısını doğrulayın.
2. **ZIP olarak indir** seçeneğini seçin.
3. Tek arşiv isteğinde dosya.dev **ZIP dosyanız tarayıcı tarafından hazırlanıyor.** bildirir.
4. Seçim bölünürse **Tek dosya için çok fazla öğe var. _N_ ZIP dosyası olarak indiriliyor.** görünür. Yalnız bu sayı işleminizle eşleşiyorsa çoklu indirmeye izin verin.
5. Duyurulan her arşivi bekleyin; her ZIP’i açıp ağacını seçimle karşılaştırın.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="annual-report.pdf satırının Dosyalar menüsü açık; doğrudan İndir işlemi görünür." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption><strong>annual-report.pdf</strong> satır menüsündeki <strong>İndir</strong>, dosyanın kendisini getirir. Yalnız ZIP paketi istiyorsanız bu menüyü kapatıp kutuları seçin. <a href="/screenshots/download-single-action-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Arşiv sınırları ve bölme davranışı

- Web uygulaması tek arşiv isteğine en fazla 300 seçili kimlik koyar.
- Tek tıklama en fazla 20 indirme başlatır. Daha fazlası gerekirse sayfa gereken parça sayısını bildirip daha az öğe seçmenizi ister.
- Sunucudaki her ZIP en fazla 10.000 kayıt ve 5 GiB kaynak veri içerir. Alt öğeleri sayıldığında bir klasör bu sınırları aşabilir.
- ZIP tarayıcıya akışla gönderilir. Hazırlık, dosya.dev çalışma alanında ikinci kayıtlı kopya oluşturmaz.
- Arşiv kayıtları medyayı yeniden sıkıştırmak yerine saklama modunu kullanır. ZIP’in kaynak dosyalardan çok küçük olacağını varsaymayın.

Bölünmüş parçanın biri hata verirse tüm seçimi başlatmak yerine daha küçük grubu yeniden deneyin. Tek klasör de arşiv sınırını aşabilir; içini açıp daha küçük alt klasör veya dosya grupları indirin.

## Beklenen sonuç

Doğrudan dosyada yerel adı, boyutu ve açan uygulamayı doğrulayın. Arşivde her ZIP parçasını kontrol edin, geçici klasöre çıkarın; kayıt listesini ve yollarını indirmeye izniniz olan her istenen öğeyle karşılaştırın.

**MISSING -** metin kaydı, erişim filtresini geçen öğenin nesnesinin akış sırasında depolamadan okunamadığını belirtir. Gizli, kilitli veya erişilemeyen öğeler kayıtlar oluşturulmadan filtrelenir; başarılı ZIP’te **MISSING -** notu olmadan eksik olabilir. Notu içeren arşivi koruyup belirtilen dosyayı doğrudan indirin. Bu da çalışmazsa desteğe başvurun.

## Sorun giderme

**Menüde İndir yok.** Rolde indirme iznini ve canlı Dosyalar görünümünde olduğunuzu doğrulayın. İşlemin görünmesi, öğenin kilit, gizleme, rol ve üst klasör kontrollerini geçeceği anlamına gelmez. Salt görüntüleme dosyasında işlem görünüp istek reddedilebilir. Sahipten veya yöneticiden rolü ve öğe durumunu kontrol etmesini isteyin.

**ZIP isteği `Too many files to archive at once (max 10000)` diyor.** Klasörü veya seçimi genişletilmiş kayıt sayısı daha az gruplara bölün.

**Tarayıcı `Archive too large (max 5 GiB)` gösteriyor.** Daha az toplam kaynak veri seçin. Sınır sıkıştırılmış boyuta değil her ZIP isteğine uygulanır.

**İstek `No items found` döndürüyor.** Güncel erişim kontrollerinden sonra indirilebilir öğe kalmamıştır veya seçili kimlikler eskidir. Çalışma alanı ve seçimi doğrulayın; sahipten gizleme ve kayıtlı kilit durumlarını incelemesini isteyin. Yalnız erişilemez öğeler içeren seçim genelde engelleyen durumu açıklamadan bu 404 yanıtını verir.

**Duyurulan ZIP’lerin yalnız bir kısmı geldi.** Tarayıcının otomatik indirme iznini ve indirme panelini kontrol edin. Yalnız eksik grubu daha az seçimle yeniden deneyin.

**ZIP açılıyor ama istenen öğe yok.** Arşiv kayıtlarını seçimle karşılaştırın. Erişilemeyen öğe filtrelenirken izinli dosyalar başarılı ZIP oluşturabilir; **MISSING -** notu olmayabilir. Görünür **MISSING -** notu ise erişimden sonraki nesne okuma hatasını belirtir.

## İlgili kılavuzlar

- [Bir veya daha fazla bulut dosyasını indirin](/uploading/download-files)
- [İndirilen arşivi doğrulayın](/uploading/verify-downloaded-archive)
- [Klasör indirme sorunlarını giderin](/uploading/folder-download-troubleshoot)
- [İndirilen kopyayı ortak bilgisayardan kaldırın](/uploading/download-clean-up-local-copy)
- [Yükleme çalışma alanını ve klasörünü doğrulayın](/uploading/upload-confirm-workspace)
