---
{
  "articleId": "hc-desktop-sync-exclusions",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya ve klasörleri masaüstü senkronizasyonundan dışlayın",
  "summary": "Eşleştirmeden önce varsayılan dışlamaları inceleyin, tam adlar veya desteklenen joker karakter kalıpları ekleyin. Eşleşen örneğin atlandığını doğrulayın.",
  "category": "desktop",
  "articleSlug": "sync-exclusions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Güncel masaüstü sihirbazı, tarayıcı ve izleyicinin ortak yok sayma mantığı, IPC doğrulaması ve varsayılan kalıp listesi 2026-10-12 tarihinde incelendi. Güncel Gelişmiş adımı yerel macOS uygulamasında görüntülendi. Tam adlar, sonek/önek joker karakterleri ve köke sabitlenmiş mutlak yollar kaynak kodu ve birim testleriyle incelendi. Üretimde yeni bir uçtan uca dışlama aktarımı yapılmadı. Görseller ve yinelenen metinler bu kılavuzun mevcut görev adımları ve ekran görüntüsüyle karşılaştırıldı. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görsel dosyaları değiştirilmedi.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "masaüstü senkronizasyon dışlamaları",
    "yok sayma kalıbı",
    "klasör dışlama",
    "node_modules dışlama",
    "joker karakter",
    "önbellek dosyaları"
  ],
  "sourceRevision": 2,
  "sourceHash": "5bb5f72af2aacbc080b990b13f03433ba56528121ed351363775d645d920c30a"
}
---
Senkronizasyon klasörü eklerken **Gelişmiş** adımında dışlamaları ayarlayın. Liste o klasör çiftiyle kaydedilir. İlk taramada ve sonraki dosya izlemede uygulanır. Eşleşen öğe atlanır. Bu çift onu yüklemez, indirmez veya silmez.

## Başlamadan önce

- Öğenin eşleştirmenin iki tarafında da dışarıda bırakılabileceğine karar verin. Desteklenen mod onu hangi yönde aktaracak olursa olsun dışlamalar çifte uygulanır.
- Önce gözden çıkarılabilir test klasörü kullanın. Sınırı doğrulamak için içine bir eşleşen dosya ve bir benzer ama eşleşmeyen dosya koyun.
- Görünen varsayılanları inceleyin. Sihirbaz yaygın geliştirme, sistem ve geçici öğe adlarıyla başlar. Ancak görünen her varsayılan kaldırılabilir.
- dosya.dev üzerinde zaten bir kopya varsa ayrı saklayın veya yönetin. Dışlama eklemek mevcut bulut dosyasını kaldırmaz.

## Adımlar: çift oluştururken dışlama ekleyin

1. **Senkronizasyon** bölümünü açıp **Senkronizasyon klasörü ekle** seçeneğini seçin.
2. Bulut ve yerel klasörü seçip **Devam et** seçeneğini seçin.
3. Senkronizasyon modunu ve çakışma davranışını seçip **Gelişmiş** adımına geçin.
4. **Dışlanan dosya ve klasörler** altındaki her kaydı inceleyin.
5. Alana desteklenen bir kalıp girip **Ekle** seçeneğini seçin. Ek kalıplar için tekrarlayın.
6. Bilerek dâhil etmek istediğiniz varsayılanın yanındaki kaldırma kontrolünü kullanın. **Varsayılanlara dön** başlangıç listesini geri getirir.
7. **Senkronizasyonu başlat** seçeneğini seçin. Eşleşen ve benzer ama eşleşmeyen örneklerle **Etkinlik** bölümünü ve iki klasörü inceleyin.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Senkronizasyon sihirbazının Gelişmiş adımı: dışlanan dosya/klasör kalıpları, giriş, Varsayılanlara dön ve Senkronizasyonu başlat." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Dışlama listesi çift başlamadan görünür. Her seferinde bir kalıp ekleyin. Bir kaydı yalnızca eşleşen dosyaları dahil etmek istiyorsanız kaldırın. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Desteklenen kalıp biçimleri

| Kalıp | Eşleşen öğeler |
| --- | --- |
| `node_modules` | Herhangi bir derinlikte tam bu adı taşıyan dosya veya klasör. Atlanan klasörün alt ağacı da atlanır |
| `.env` | Herhangi bir derinlikte tam bu adı taşıyan noktayla başlayan dosya veya klasör |
| `*.log` | `.log` ile biten adlar |
| `test_*` | `test_` ile başlayan adlar |
| `/bin` | Yalnızca tam bu mutlak dosya sistemi yolu. Projedeki `bin` adlı klasör değil |

Kalıplar basit ad kurallarıdır. Tam bir düzenli ifade dili değildir. `foo*bar` gibi ortasında joker karakter bulunan kalıp dosya izleyicisine iletilir. Ancak ilk taramanın eşleştiricisi yalnızca tam adları, `*.suffix`, `prefix*` ve tam mutlak yolları destekler. İlk tarama ve sonraki izlemenin tutarlı çalışması için belgelenen biçimleri kullanın.

## Kalıbın doğru olduğunu doğrulayın

`*.log` için yerel test klasöründe `excluded.log` ve `included.log.txt` oluşturun. İlk döngüden sonra `.log` dosyası bulut hedefinde bulunmamalı, benzer ama eşleşmeyen dosya görünmelidir. Uygulama kaydediyorsa atlama nedenini **Etkinlik** bölümünde kontrol edin.

`cache` gibi klasör adı kuralı için `cache/` ve `cache-copy/` içine birer zararsız dosya koyun. Tam adı `cache` olan dizin alt ağacıyla atlanır. `cache-copy` ise aktarıma uygun kalmalıdır.

## Sınırlar ve mevcut dosyalar

Dışlama, bu çiftin aktarım için hangi öğeleri değerlendirdiğini belirler. Bulutta zaten bulunan kopyayı silmez veya Dosyalar bölümünden geriye dönük olarak gizlemez. Artık gerekmediğini doğruladıktan sonra mevcut bulut öğesini ayrı yönetin.

Güncel Genel bakış bölümünde kayıtlı dışlama listesi düzenlenemez. Değiştirmek için çifti duraklatın, modunu ve hedeflerini kaydedin, kaldırın ve istediğiniz listeyle yeniden oluşturun. Çift kaldırılınca mevcut yerel ve bulut dosyaları kalır. Yeni çift ise yeni karşılaştırma yapar.

## Her zaman atlanan teknik öğeler

Motor kendi geçici senkronizasyon işaretlerini, geçici Office veya düzenleyici kilit dosyalarını, `~` ile biten düzenleyici yedeklerini, macOS AppleDouble yardımcı dosyalarını ve gerçek sanal dosya sistemi kökleri `/proc`, `/sys`, `/dev` ve `/run` yollarını her zaman atlar. Bu teknik önlemler kaldırılabilir tercihler olarak görünmez.

## Beklenen sonuç

Eşleşen test öğesi çiftin aktarım kümesinin dışında kalır. Benzer ama eşleşmeyen öğe normal aktarılır. Çift, dışlamayı başarısız dosya saymadan tamamlanır.

## Sorun giderme

**Kalıp çok fazla öğeyi atladı.** Desteklenen biçimlerle karşılaştırıp benzer ama eşleşmemesi gereken bir örneği test edin. Önemli kopyaları sakladıktan sonra çifti kaldırıp daha dar kapsamlı kalıpla yeniden oluşturun.

**Eşleşen dosya bulutta zaten var.** Dışlama onu silmedi. Kuraldan önce yüklenmiş, başka yükleme yolundan gelmiş veya başka çifte ait olabilir. Etkinlik bölümünü kontrol edip kopyayı ayrı yönetin.

**Dosya atlanmadı.** Kalıbın **Senkronizasyonu başlat** seçilmeden önce bulunduğunu ve dosyanın bu çiftin yerel klasöründe olduğunu doğrulayın. Büyük/küçük harf kullanımını kontrol edin ve belgelenen kalıp biçimini kullanın.

**Varsayılanı kaldırdım ama öğe hâlâ atlanıyor.** Bazı geçici ve sanal sistem öğeleri güvenli çalışma için her zaman atlanır. Diğer adlarda listedeki başka kalıbın da eşleşmediğinden emin olun.

**Kayıtlı listeyi değiştirmem gerekiyor.** Çiftin bulut klasörünü, yerel yolunu ve modunu kaydedin. Çifti duraklatıp kaldırın. Ardından düzeltilmiş dışlamalarla yeniden oluşturun.

## Sık sorulan sorular

### Dışlama dosya.dev üzerindeki mevcut dosyaları siler mi?

Hayır. Eşleşen öğeleri bu çiftin gelecekteki aktarım kümesinden çıkarır. Mevcut bulut dosyaları ayrı yönetilene kadar kalır.

### Aynı adlı proje klasörlerini dışlamadan tek mutlak sistem yolunu dışlayabilir miyim?

Evet. Baştaki eğik çizgi eşleşmeyi tam mutlak yola sabitler. `/bin`, projenin kendi `bin` klasörüyle eşleşmez.

### Dışlamalar yedekleme ilkesi midir?

Hayır. Bu senkronizasyon çiftinin aktarım kümesini belirler. Bilerek dışladığınız öğeler dâhil önemli dosyaların ayrı yedeğini tutun.

## İlgili kılavuzlar

- [Masaüstü senkronizasyonu kurulumu](/desktop/sync-folder)
- [Masaüstü senkronizasyon modu seçme](/desktop/sync-modes)
- [Sorunlar ve Etkinlik ile senkronizasyon tanılaması](/desktop/sync-issues)
