---
{
  "articleId": "hc-rclone-download",
  "locale": "tr",
  "revision": 1,
  "title": "rclone ile dosya indirin",
  "summary": "Salt okunur rclone WebDAV bağlantısıyla bulut dosyalarını indirin. Yolları önizleyin, yerel çakışmaları yönetin ve indirilen içeriği doğrulayın.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi: apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts; apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/rclone.astro. Resmî kaynaklar kontrol edildi: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_check/; https://rclone.org/local/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. İlgisiz Cyberduck görseli kaldırıldı. hc-rclone-copy geçmişinden gerçek 2026-10-11 rclone-download-complete görseli ve doğrulanan kaynak bayt kontrolleri kullanıldı. Akış haritası korundu. Yeni kontrol ve bayraklar yalnızca belgelendi, üretim yerine yerel test ortamlarında güvenle denendi. Yerel kaynak incelemesi yapıldı, komutlar üretim erişim bilgileri olmadan kontrol edildi. İnceleme düzeltmesi: GET başına kullanım yuvası edinimi apps/api/src/lib/webdav/methods/get.ts içinde, paralel dosyalar ve dosya başına aralık akışları https://rclone.org/docs/#multi-thread-streams-int ve #multi-thread-cutoff-sizesuffix ile kontrol edildi. Seri indirme komutunun bayrak ayrıştırması ve içeriği üretim bağlantısında değil, geçici yerel test ortamında doğrulandı.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "rclone bulut depolamadan dosya indirme",
    "rclone WebDAV indirme",
    "buluttan yerele kopya",
    "rclone kontrolü",
    "salt okunur API anahtarı",
    "dosya indirme"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
rclone ile dosya.dev bulut depolamasından indirmek için önce bulut yolunu, sonra yerel dizini yazın. Örnek, `All/rclone-checks` içeriğini `./sample-download` içine indirir. Buluttaki asıllar yerinde kalır:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Yeni yerel hedefle başlayın. Kendi dosyalarınızda çalıştırmadan önce aşağıdaki kurulum ve önizlemeyi inceleyin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="“rclone ile dosya indirin” akışı: buluttan boş yerel klasöre kopyalama, yerel dosyaların bulut seçimiyle eşleştiğini doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>“rclone ile dosya indirin” akışı: buluttan boş yerel klasöre kopyalama, yerel dosyaların bulut seçimiyle eşleştiğini doğrulama. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Salt okunur WebDAV bağlantısı hazırlayın

rclone uygulamasını [resmî indirmelerden](https://rclone.org/downloads/) kurup `rclone version` çalıştırın. dosya.dev üzerinde anahtar sahibinin hesabında oturum açıp dosyaların olduğu alanı seçin. Hesabın dosya erişimi ve indirme izni olmalı, rolü WebDAV kullanımına izin vermelidir.

[Profil → API anahtarları](https://app.dosya.dev/profile/api) içinde **Yeni API anahtarı** seçin. Bu indirme işi için **Salt okunur** seçip **Kısıtlamalar ve geçerlilik süresi → Protokoller** altında **WebDAV** izni verin. Alan ve klasör erişimini inceleyin. **Anahtar oluştur** sonrası tam anahtarı saklayın. **Yalnızca yükleme** erişim bilgisi okumalarda reddedilir. Seçilen alanın **Entegrasyonlar → WebDAV** sayfasında **Uç nokta ve kimlik bilgileri** altından tam HTTPS adresini bağlama yolu ve sondaki eğik çizgiyle kopyalayın.

`rclone config` çalıştırıp `dosya-webdav` adlı bağlantı oluşturun. Değerler:

| Ayar | Değer |
| --- | --- |
| Storage | `webdav` |
| URL | Kopyalanan alan WebDAV bağlama adresi |
| Vendor | `other` |
| User | API anahtarı sahibinin e-postası |
| Password | Tam API anahtarını gizli parola istemlerinde girin |
| Bearer token | Boş |
| Advanced configuration | Bu kurulumda hayır |
| Keep remote | Evet |

[Resmî WebDAV arka uç kaynağı](https://rclone.org/webdav/) ayarları açıklar. Ayar dosyasını koruyun, erişim bilgisini işlem bağımsız değişkenlerinde açığa çıkarmayın. Parola gizleme geri çözülebilir. [rclone obscure](https://rclone.org/commands/rclone_obscure/) belgesine bakın.

## Adımlar: doğru kaynağı bulup önizleyin

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Okuyabildiğiniz mevcut bulut klasörünü kullanın. Normal bağlantı **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** listeler. `All/` mevcut alan ağacına erişir. Sabitlenen anahtar izinli klasörün alt öğelerini doğrudan gösterir, doğru kaynak `dosya-webdav:rclone-checks` olabilir. Anahtar `rclone-checks` klasörüne sabitliyse `dosya-webdav:` kullanın. Her adrese `All/` eklemek yerine kök listesini doğrulayın.

Önizleme kalıcı aktarım yapmaz. Adları ve buluttan yerele yönü kontrol edin, sonra `--dry-run` olmadan tekrarlayın. Boşluklu yerel yolu tırnak içine alın. Göreli yerel yol terminalin geçerli dizinine göre çözülür. Hedef dizin yoksa oluşturulur. Fazladan `rclone-checks` katmanı değil, kaynak dizinin içeriği yerleştirilir. Yol kuralları [rclone copy](https://rclone.org/commands/rclone_copy/) belgesindedir.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="rclone-checks örneğini indiren Terminal görüntüsü: sample-download içine tamamlanan iki aktarım ve başarılı komut çıkışı." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Gerçek Terminal doğrulaması: rclone, <strong>All/rclone-checks</strong> içindeki iki dosyayı ayrı <strong>sample-download</strong> dizinine indirir ve sıfır çıkışla bitirir. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

Gerçek görüntü yalıtılmış dosya.dev alanı test ortamında **macOS üzerinde 1.75.2** rclone kullanır. İndirilen iki dosya kaynak baytlarıyla karşılaştırıldı. Alan adresiniz ve seçili dosya adları farklı olacaktır. Görüntü üretim aktarımını kanıtlamaz veya her işletim sistemini doğrulamaz.

## Mevcut yerel dosyalar ve kesilen indirmeler

`copy` yalnızca hedefteki yerel dosyaları korur ama aynı göreli yoldaki farklı içerikli dosyanın üzerine yazabilir. Çakışmayı önlemek için boş dizin seçin. Mevcut klasöre bilerek ekleme yaparken `--ignore-existing` mevcut yolları atlar. Bu adlardaki eski veya eksik dosyaları da atlar, bütünlük kontrolü değildir. Bayrak rclone [copy ayarlarında](https://rclone.org/docs/#ignore-existing) açıklanır.

rclone varsayılan olarak geçici dosyaya indirip bitince yeniden adlandırır. `--inplace` bunu değiştirir, hedef dosyayı kısmen yazılmış bırakabilir. Kesintiden sonra başarılı yerel dosyaları tutup incelenen kopyayı yeniden çalıştırın. rclone değişmediğini düşündüğü öğeleri atlayabilir. Ancak kısmi indirmenin sonraki çalıştırmada aynı bayttan süreceğini varsaymayın. Özellikle karşılaştırma üstverisi sınırlıysa sonuçları kontrol edin. [rclone yerel arka ucuna](https://rclone.org/local/) ve [yerinde aktarım ayarına](https://rclone.org/docs/#inplace) bakın.

dosya.dev WebDAV bayt aralığı desteği bildirir ve **istek başına bir bayt aralığı** sunar. Geçerli aralık `Content-Range` ile **206**, karşılanamayan aralık **416** döndürür. Her aralık dahil her akış GET isteği ayrı kullanım yuvası tutar. Aralık desteği istemcinin kısmi dosyayı sürdüreceğini garanti etmez.

rclone normalde **aynı anda 4 dosya** aktarır. Ayrıca varsayılan **256 MiB** eşiğini aşan buluttan yerele dosya **4 eşzamanlı aralık akışı** kullanabilir. Yalnızca `--transfers 1` paralel dosyaları sınırlar ama tek büyük dosya bir yuvalı kotayı aşabilir. İncelenen indirmeyi iki eşzamanlılık denetimiyle tekrarlayın:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` her dosyada birden çok akışı kapatır. [Paralel dosya denetimi](https://rclone.org/docs/#transfers-int) ve [çoklu iş parçacığı denetimleri](https://rclone.org/docs/#multi-thread-streams-int) farklı eşzamanlılık türlerini sınırlar. Hiçbiri günlük dışa aktarım veya istek sıklığı kısıtını kaldırmaz. Yeniden başlamadan HTTP **429** yeniden deneme ipucuna uyun.

## İndirilen baytları doğrulayın

Kopya biter bitmez özeti ve çıkış durumunu inceleyin: macOS/Linux üzerinde `echo $?`, PowerShell üzerinde `$LASTEXITCODE`. rclone aktarım gerekmese de hata kalmadığında **0** döndürür. Sıfır dışı durumda önceki hataları kontrol edin. [Çıkış kodu kaynağı](https://rclone.org/docs/#exit-code) kategorileri listeler.

İndirilen dizini listeleyin. Ad ve boyutları bulut seçimiyle karşılaştırın, temsili dosyaları açın. Arka ucun uyumlu sağlama toplamı sunmasına dayanmayan daha derin kontrol:

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Bu, bulut verilerini yeniden okuyup yerel verilerle karşılaştırır. İki tarafı da değiştirmez. `--one-way` yalnızca yereldeki ek dosyaları yok sayar. Uyuşmazlık ve eksik dosya raporları için [rclone check kaynağını](https://rclone.org/commands/rclone_check/) kullanın. Tam klasör indirmede yalnızca başarı sayısını değil, beklenen dosyaları doğrulayın.

`other` sağlayıcısıyla düz WebDAV, rclone için tam sağlama toplamı ve değişiklik zamanı karşılaştırması sunmaz. dosya.dev dosya tarihlerini, ETag ve varsa kayıtlı SHA-256 özelliklerini döndürür. Genel istemcinin bunları bayt bayt karşılaştırmada kullandığını garanti etmez. Unix sahipliği, izinler, genişletilmiş öznitelikler ve eksiksiz asıl üstveri bu kurulumda garanti edilmez.

## Dışa veri aktarımı, izin hataları ve bulutta kalanlar

İndirme, dosya.dev kaynak dosyasını, paylaşım ayarlarını ve sürüm geçmişini korur. Bağımsız yerel kopya oluşturur. Bulut erişimi sonra geçersiz kılınsa da bilgisayarınızda kalır. Hesap erişimini geçersiz kılmak indirilmiş dosyayı silmez.

Her WebDAV GET, akış başlamadan istenen gövde boyutunu geçerli dışa aktarım kotasından sayar. Aralıkta istenen uzunluk sayılır. HEAD ve değişmemiş koşullu yanıtlarda gövde kotası düşülmez. Tekrar indirme ve `check --download` ek kota kullanır. Kesintinin kotayı geri kazandıracağını varsaymayın. Yerleşik ücretsiz plan yedek sınırı **günlük 100 GiB**. Etkin sınırı plan kataloğu ve daha sıkı anahtar/rol kısıtları belirler. Protokol trafiğine planın istek/eşzamanlılık üst sınırları uygulanmaz ama belirlenen anahtar/rol sınırları sürer.

| Sunucu yanıtı | Yeniden denemeden önce çözün |
| --- | --- |
| `Unauthorized` (401) | Anahtar sahibinin e-postası, tam anahtar, süre ve geçersiz kılınmayı kontrol edin. |
| `API key scope 'upload' cannot download files` (403) | Yalnızca yükleme erişim bilgisini okuma izni olanla değiştirin. |
| `Download not allowed` (403) | Alan yöneticisinden indirme iznini incelemesini isteyin. |
| `Resource not found` (404) | Bağlantı kökü, yol, klasör erişimi ve öğenin üyeliğe görünürlüğünü kontrol edin. |
| `Locked` (423) | İzin verilen dosya.dev akışıyla dosya veya üst klasör kilidini çözün. |
| Kullanım reddi (429) | Varsa `Retry-After` uyarısına uyun. Dışa aktarım, istek veya aktarım kısıtlarını inceleyin. |

Doğrulama bitene kadar indirilen dizini ve asıl bulut listesini tutun. Okuma hatasını çözmek için `move` veya `sync` kullanmayın. Bunların silme etkisi farklıdır.

## Beklenen sonuç

Seçilen bulut dosyaları sample-download içinde okunabilir, beklenen içerikle eşleşir. Asıl alan klasörü durur. Kopyalama bulut dosyalarını veya yalnızca yereldeki ekleri silmemiştir.

## İlgili rehberler

- [rclone WebDAV kurun](/integrations/rclone)
- [Copy veya sync seçin](/integrations/rclone-copy-vs-sync)
