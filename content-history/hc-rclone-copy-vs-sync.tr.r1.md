---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "tr",
  "revision": 1,
  "title": "rclone copy ve sync arasında seçim yapın",
  "summary": "rclone copy ve sync farklarını, hedefteki silmeleri, dosya.dev sürümlerini ve çöp kutusu süresini inceleyin. Tamamlanan işlemi kontrol edin.",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi: src/pages/developer/rclone.astro; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts; apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/api/src/lib/usage/plan-limits.ts; apps/cron/src/index.ts. Resmî kaynaklar: https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/webdav/; https://rclone.org/docs/. Mevcut 2026-10-11 rclone-copy geçmişi yalnızca kopyalamanın koruduğunu doğrular, bulutta sync silmesini değil. Doğru copy/sync görseli korundu, pazarlama genel bakış görseli kaldırıldı. Örnekler yerel dosyalarda güvenle kontrol edildi, üretimde sync çalıştırılmadı. Yerel kaynak incelemesi yapıldı, komutlar üretim erişim bilgileri olmadan kontrol edildi.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone copy ve sync farkı",
    "rclone önizleme",
    "hedefte silme",
    "WebDAV senkronizasyonu",
    "dosya sürümleri",
    "çöp kutusu saklama süresi",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
Yalnızca hedefte bulunan dosyalar kalmalıysa `rclone copy` seçin. Hedef ancak eksiksiz, güvenilir bir kaynağın tam kopyası olacaksa `rclone sync` seçin. İkisi de aynı göreli yoldaki değişmiş dosyayı değiştirebilir. Yalnızca sync, kaynakta olmayan hedef dosyalarını da kaldırır.

| İşlem | Yerelden dosya.dev'e etkisi | dosya.dev'den yerele etkisi |
| --- | --- | --- |
| `copy` | Seçilen bulut dosyalarını ekler veya günceller, yalnızca buluttakileri korur | Yerel dosyaları ekler veya günceller, yalnızca yereldekileri korur |
| `sync` | Seçilen bulut hedefini silmeler dahil kaynakla aynı yapar | Seçilen yerel hedefi silmeler dahil bulut kaynağıyla aynı yapar |

Kaynak **ilk** yol, hedef **ikinci** yoldur. Bunlar çift yönlü senkronizasyon eşlemesi değil, tek yönlü işlemlerdir. Resmî [copy](https://rclone.org/commands/rclone_copy/) ve [sync](https://rclone.org/commands/rclone_sync/) kaynaklarına bakın.

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="“rclone copy ve sync arasında seçim yapın” akışı: ek hedef dosyalarını tutmak için copy, tam kopya için sync seçimi. Seçilen komut amaçlanan silme davranışına sahiptir." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>“rclone copy ve sync arasında seçim yapın” akışı: ek hedef dosyalarını tutmak için copy, tam kopya için sync seçimi. Seçilen komut amaçlanan silme davranışına sahiptir. <a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İşlem seçmeden çalışan bir bağlantı kurun

[rclone indirmeleri](https://rclone.org/downloads/) üzerinden kurduktan sonra `rclone version` çalıştırın. dosya.dev WebDAV için [Profil → API anahtarları](https://app.dosya.dev/profile/api) altında anahtar oluşturup protokol kısıtlamalarında **WebDAV** izni verin. Tam kopya yapacağınız bulut hedefi için **Tam erişim** seçin. Silme bu kapsamı gerektirir. Üyeliğinizde ayrıca yükleme, klasör oluşturma ve uygun silme izinleri olmalıdır. Bulut kaynağını yerele indirmek için salt okunur anahtar yeterlidir.

Amaçlanan alanın **Entegrasyonlar → WebDAV → Uç nokta ve kimlik bilgileri** adresini kopyalayın. `rclone config` içinde `dosya-webdav` oluşturun. Storage için `webdav`, Vendor için `other`, tam HTTPS URL, User için anahtar sahibinin e-postası, gizli Password isteminde tam API anahtarı girin. Taşıyıcı belirteci boş bırakıp bağlantıyı saklayın. [WebDAV kaynağı](https://rclone.org/webdav/) bu ayarları açıklar. Özel ayar dosyasını paylaşılan tanılama bilgilerine eklemeyin.

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

Normal bağlantılar altı koleksiyon gösterir. Gerçek yazılabilir ağaç için **All** kullanın. Klasöre sabitlenen anahtar ise izinli klasörün alt öğelerini doğrudan gösterir. `All/` önekini kaldırıp göreli alt yolu kullanın. Tam kopya hedefini özel bir alt klasörle sınırlayın. Bağlantı kökünü, akıllı görünümü veya başkalarının dosyalarının olduğu alanı seçmeyin. Gizli ya da erişilemeyen kaynak dosyaları listeyi eksik bırakabilir. Hedefte kalacak her şeyi içerdiğinden emin olun.

## Adımlar: zararsız bir örneği önizleyin

Özenle seçilmiş yerel `sample-source` klasörü ve ayrı test hedefi `rclone-checks` kullanın. Kaynak klasörün içeriği hedefe gider, fazladan kaynak klasör katmanı eklenmez.

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Bildirilen yolları ve planlanan her silmeyi inceleyin. Önizleme planlanan toplamları gösterebilir ama kalıcı kopyalama veya silme yapmaz. Yalnızca bulutta olan dosya kalacaksa ikinci plan o klasör için yanlış işlemdir. Boşluk içeren yolları tırnak içine alın. Göreli yollardan önce terminalin geçerli dizinini doğrulayın.

Boş veya yanlış yerel kaynak, tam kopyada özellikle tehlikelidir. Hedef dosyaları gereksiz gibi gösterebilir. Filtreler seçili kümeyi değiştirir. `--delete-excluded`, dışlanan hedef öğelerini de sync ile sildirebilir. Açıklanamayan bir uyuşmazlığı çözmek için eklemeyin. rclone hatalardan sonra normalde hedef silmelerinden kaçınır. `--ignore-errors` bu korumayı değiştirir. Etkileri [rclone sync](https://rclone.org/commands/rclone_sync/) belgesinde açıklanır.

## Copy çalıştırın veya tam kopyaya bilerek onay verin

Ekleme testi için:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

Tam sync önizlemesini inceledikten ve yalnızca hedefteki her öğenin kaldırılabileceğini doğruladıktan sonra çalıştırın:

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

İkinci komut gerçekten siler. Bu rehber komutu sizin yerinize çalıştırmaz. Mevcut doğrulanmış dosya.dev ekran görüntüleri başarılı örnek **copy** işlemini ve yalnızca buluttaki dosyanın korunduğunu gösterir. Tamamlanmış sync silmesi göstermez. Buradaki sync örnekleri resmî komut sözleşmesine ve dosya.dev kaynaklarından doğrulanan silme davranışına dayanır.

Yolları ters çevirmek yerel klasörü hedef yapar. Örneğin `rclone sync dosya-webdav:All/rclone-checks ./sample-download`, `sample-download` içindeki yalnızca yerel dosyaları silebilir. dosya.dev Çöp kutusu yalnızca bilgisayarınızdan kaldırılan dosyayı geri getiremez. Bu yönde sync öncesi bağımsız yerel yedek tutun.

## dosya.dev üzerinde değiştirme ve silmenin anlamı

rclone aynı gerçek bulut klasöründe, aynı adlı mevcut dosyaya farklı içerik gönderirse WebDAV **mevcut dosyanın yeni sürümünü** yazar ve kimliğini korur. Dolayısıyla `copy`, “asla üzerine yazma” demek değildir. Vendor `other` ile rclone üstveri/sağlama toplamı karşılaştırmaları sınırlıdır. Yeniden aktarmaya karar verdiği dosyalar ek sürüm oluşturabilir.

Çalışma alanı geçmiş sınırı varsayılan olarak **10 sürümdür**. Sıfır veya negatif ayarlanırsa sayı sınırı kalkar. Ücretsiz plan sahiplerinin eski sürümleri **7 gün** sonra temizlenebilir, en yeni sürüm korunur. Sayı sınırları ücretli alanlarda da geçerlidir. Değiştirme geçmişi sınırsız geri dönüş garantisi değildir. Asıl dosya ve tutulan sürümler depolama alanı kullanır.

WebDAV DELETE, bulut dosyasını çöp kutusuna taşır ve paylaşım bağlantılarını geçersiz kılar. Klasör silmek tüm alt ağacı çöpe taşır. Silme izinleri etkilenen her öğenin sahibi olup olmadığınıza bağlıdır. Kilitli dosya, üst klasör veya yedek, tam erişimli anahtarla da işlemi reddedebilir. Çöpteki dosyalar kalıcı temizlemeye kadar depolama alanı kullanır.

Uygun silinmiş bulut içeriğini süre dolmadan **Çöp kutusu** üzerinden geri yükleyin. Otomatik temizleme süresi fiilen ücretsiz planlı alan sahipleri için **7 gün**, diğerleri için **30 gün**. Süre rclone işlemini yapanın aboneliğine değil, alan sahibinin etkin planına dayanır. Kalıcı temizleme verileri ve tutulan sürümleri geri alınamaz biçimde kaldırır. İçerik geri yüklenince geçersiz paylaşım bağlantılarının yeniden açıldığını varsaymayın.

## İlerleme çubuğuna güvenmek yerine tamamlanmayı kontrol edin

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

Listelemeden önce aktarım komutunun çıkış durumunu alın: POSIX kabuğunda `echo $?`, PowerShell üzerinde `$LASTEXITCODE`. **0**, hata kalmadığını gösterir; aktarım yapılmış olması gerekmez. Sıfır dışı çıkış ve hataları [rclone çıkış kodları](https://rclone.org/docs/#exit-code) ile inceleyin.

`check --download --one-way`, kaynak içeriğini indirilen hedef baytlarıyla dosyaları değiştirmeden karşılaştırır. Copy sonrası yalnızca hedefteki fazlalıklara izin verir. Sync sonrası iki tarafın farklarını da bildirmek için `--one-way` kullanmayın. [rclone check](https://rclone.org/commands/rclone_check/) belgesine bakın. dosya.dev klasörünü **Dosyalar** içinde kontrol edin. Silme amaçlandıysa **Çöp kutusu** ile kalan mevcut listeyi de inceleyin.

Bu kontroller bulut baytlarını yeniden okur ve dışa veri aktarımı kotasını kullanır. Alan kapasitesi, yükleme kısıtları, anahtar/rol eşzamanlılığı ve günlük dışa aktarım kotası hâlâ geçerlidir. HTTP **429** alırsanız varsa sunucunun yeniden deneme ipucunu kullanın. Hemen döngüye girmek yerine geçerli sınırı araştırın.

## Reddedilen veya kısmen tamamlanan tam kopyayı düzeltin

- **API key scope must be 'full' to delete**, anahtar kapsamının yetersizliğini; **Delete not allowed**, rol/sahiplik engelini belirtir. Başarılı yükleme her hedef öğesini silebildiğinizi kanıtlamaz.
- **Kilitli** (423), ilgili dosya veya üst klasör kilidini çözmenizi gerektirir. Komutu tekrarlamak kilidi aşamaz.
- Bazı aktarımlar sonraki hata öncesi tamamlanabilir. Yeniden denemeden önce mevcut hedefi, çöp kutusunu ve sürüm geçmişini inceleyin. Sıfır dışı çıkış başarılı yüklemeleri geri almaz.
- Yanlış dosyalar çöpe taşındıysa işi durdurun, uygun bulut öğelerini hemen geri yükleyin ve değişen sürümleri ayrıca doğrulayın. Yerel hedef zarar gördüyse yerel yedeğinizden kurtarın.

Hedefte bağımsız oluşturulmuş dosyalar varsa varsayılan olarak copy kullanın. Kaynak seçimi veya hedef her değiştiğinde özel bir tam kopya klasörü kullanın ve yeni önizlemeyi inceleyin.

## Beklenen sonuç

Copy yalnızca hedefteki öğeleri korur. Bilerek onaylanan sync bunları seçili hedeften kaldırır. Başarılı aktarım özetinin eksiksiz kurtarma yolu kanıtladığını varsaymadan değiştirmeleri ve silmeleri ayrı ayrı doğrulayın.

## İlgili rehberler

- [rclone ayarlayıp test edin](/integrations/rclone)
- [rclone ile dosya indirin](/integrations/rclone-download)
