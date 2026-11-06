---
{
  "articleId": "hc-verify-downloaded-archive",
  "locale": "tr",
  "revision": 1,
  "title": "İndirilen dosya.dev ZIP arşivini doğrulayın",
  "summary": "ZIP’in bittiğini doğrulayın, yol ve dosya sayılarını bulut seçimiyle karşılaştırın. Paylaşmadan çakışma adlarını ve eksik nesne notlarını belirleyin.",
  "category": "uploading",
  "articleSlug": "verify-downloaded-archive",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Arşiv adlandırma, yol çakışması ve eksik nesne notları apps/api/src/lib/archive-entries.ts, apps/api/src/lib/archive-stream.ts ve apps/web/src/lib/archive-download.ts kaynaklarında doğrulandı. Yalnız yerel kaynak kodu kanıtı kullanıldı; üretime istek yapılmadı.",
  "related": [
    "hc-download-selection-archive",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "ZIP indirmesini doğrulama",
    "indirilen arşivi kontrol etme",
    "arşivde eksik dosya",
    "bulut yedeğini doğrulama"
  ],
  "sourceRevision": 6,
  "sourceHash": "1172ccfb95773e88392677f52eccc8dddf715be8e8a8518790572c65933b2b76"
}
---
Arşivi paylaşmadan, bulut kaynağını silmeden veya yedek saymadan doğrulayın. Tarayıcıdaki **İndirme başlatıldı**, hazırlığın başladığını doğrular; her baytın yerel depolamaya ulaştığını kanıtlamaz.

dosya.dev `dosya-download.zip` adını verir. Birkaç arşiv istendiğinde tarayıcının tamamlananlar listesi ve kaynak listenizle her yerel kopyanın hangi seçimi içerdiğini belirleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" alt="Tamamlanan dosya.dev ZIP’inde son tarayıcı durumu, beklenen klasör yolları, okunabilir örnekler ve eksik dosya notları kontrol ediliyor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tamamlanma, yapı, sayı ve okunabilir içerik ayrı kontrollerdir. Arşive güvenmeden dördünü de yapın. <a class="workflow-map-full" href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-light-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/verify-downloaded-archive-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tarayıcının indirme listesinde beklenen zamanda başlayan arşivi bulun.
2. Tamamlandı işaretini bekleyin.
3. Başarısız, iptal edilmiş veya engellenmiş olmadığını kontrol edin. Bitmediyse belirtilen nedeni düzeltip yeni dosya.dev arşiv indirmesi başlatın.
4. Tamamlanan ZIP’i çıkarmadan denetiminizdeki klasöre taşıyın. Geçici indirme konumundan bitmemiş kopyayı açmayın.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Tamamlanan ZIP’i karşılaştırmak için kullanılan ilk dosya.dev çoklu seçimi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Yerel arşiv her karşılaştırmayı geçene kadar kaynak seçimin kaydını tutun. <a href="/screenshots/download-multi-select-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Yapıyı ve kayıtları karşılaştırın

ZIP’i işletim sisteminizin arşiv görüntüleyicisi veya güvenilir başka araçla açın; çalıştırılabilir içerik çalıştırmayın. Doğrudan seçilen dosyaların adları ZIP kökünde olur. İndirilen klasör kendi adıyla başlamalı ve alt yolları korumalıdır.

Şunları kaynakla karşılaştırın:

- Doğrudan seçilen her dosya bir kez bulunmalı.
- Her klasörde beklenen iç dallar bulunmalı.
- Örnek dosya boyutları makul olmalı; örnek belgeler açılmalı.
- Toplu indirme bildiriminin duyurduğu her ZIP bulunmalı.
- Arşiv aracı kesilmiş merkezi dizin, CRC hatası veya beklenmedik dosya sonu bildirmemeli.

Aynı arşiv yoluna denk gelen iki kaynak kaydı da tutulur. Sonraki ad `name (2).ext` gibi son ek alır. Bunu çakışma çözümü sayın; iki dosyayı içerik veya boyutla eşleştirin.

## ZIP içindeki notları okuyun

`MISSING - <original filename>.txt` adlı metin kaydı asıl dosya değildir. dosya.dev öğeyi listelese de arşiv akarken kayıtlı nesnesini okuyamamıştır. Belirtilen dosyada **İndir** işlemini deneyin. Çalışmazsa notu koruyun; çalışma alanı, görünür yol, yaklaşık deneme zamanı ve arşiv grubuyla desteğe başvurun. Parola, API anahtarı veya kurtarma anahtarı göndermeyin.

Fotoğraf üstverisi kaldırılan paylaşım bağlantısından alınan arşivde bunun yerine **`NOT INCLUDED - filename.txt`** bulunabilir. Bu not gönderenin gizlilik ayarının asıl biçimin gönderilmesini engellediğini belirtir. Yalnız ilkesi asıl dosyanın paylaşılmasına izin veriyorsa gönderenden üstveri kaldırılmayan yeni bağlantı isteyin.

Mevcut erişiminiz izin vermiyorsa kilitli veya gizli çalışma alanı öğeleri not olmadan dışlanabilir. Yöneticinin özel envanteriyle değil rolünüzün erişebildiği görünür, kilitsiz seçimle karşılaştırın.

## Beklenen sonuç

Tarayıcı tüm ZIP’leri tamamlandı olarak işaretler; her arşiv yapısal hata olmadan açılır. Beklenen indirilebilir yollar bulunur ve örnek dosyalar okunur. Her çakışma son eki veya eksik nesne notu bulut kaynağıyla karşılaştırılıp açıklığa kavuşmuştur.

## Doğrulama çalışmazsa

- Açılmayan veya beklenmedik son bildiren ZIP eksiktir. Yerel kopyayı silin; ağ kararlı olunca yeniden indirin.
- Parçalardan biri yoksa yalnız o kaynak grubunu seçip **ZIP olarak indir** kullanın.
- Tarayıcı sıfır bayt veya HTML/JSON hata yanıtı kaydettiyse dosya.dev’ye dönüp görünen izin, boyut veya kayıt sayısı sorununu giderin.
- Hem aynı dosyanın tek başına indirilmesi hem yeni arşiv hata veriyorsa destek incelerken bulut kaydını değiştirmeyin.

Arşivi yalnız bu kontrollerden sonra yeniden adlandırın veya başkasına verin. Çıkarma ve doğrulama asıl bulut dosyalarını değiştirmez.

## İlgili kılavuzlar

- [Seçili grubu indirin](/uploading/download-selection-archive)
- [Tek bulut klasörünü indirin](/uploading/download-folder-archive)
