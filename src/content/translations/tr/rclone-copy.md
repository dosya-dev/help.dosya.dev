---
{
  "articleId": "hc-rclone-copy",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV üzerinden rclone ile dosya kopyalayın",
  "summary": "Çalışma alanı API anahtarıyla rclone WebDAV kurun, örnek kopyalamayı önizleyip yüklemeleri doğrulayın. Kök yollarını ve değiştirme sınırlarını öğrenin.",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 kaynak incelemesi: src/pages/developer/rclone.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/mkcol.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts. Resmî dış kaynaklar: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_obscure/; https://rclone.org/docs/. 2026-10-11 doğrulaması korundu: resmî rclone 1.75.2 macOS ARM64 sağlama toplamı ve yerel kurulum, HTTPS ile yalıtılmış güncel kaynak test ortamı, altı kök koleksiyon, gerçek 56 baytlık yükleme ve yalnızca buluttaki dosyanın korunması, kaynak baytlarıyla eşleşen ayrı indirme, önizlemede sıfır çıkış/değişiklik yok. Görseller bu örneği korur. Kaynaktan incelenen sınır/değiştirme kuralları eklendi. Sync silmesi ve üretim doğrulanmadı. İnceleme düzeltmesi: GET başına kullanım yuvası edinimi apps/api/src/lib/webdav/methods/get.ts içinde, paralel dosyalar ve dosya başına aralık akışları https://rclone.org/docs/#multi-thread-streams-int ve #multi-thread-cutoff-sizesuffix ile kontrol edildi. Seri indirme komutunun bayrak ayrıştırması ve içeriği üretim bağlantısında değil, geçici yerel test ortamında doğrulandı.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "rclone WebDAV kurulumu",
    "rclone kopyalama",
    "dosya.dev bağlantısı",
    "WebDAV API anahtarı",
    "All koleksiyonu",
    "önizleme",
    "bulut depolamaya yükleme"
  ],
  "sourceRevision": 3,
  "sourceHash": "75a2be2ac5ecb64612cc96a46c5f8eeaea7e349693d7625a7ebf6f08724ee9fa"
}
---
**WebDAV**, alanınızdan kopyalanan HTTPS adresi, hesap e-postanız ve API anahtarıyla rclone bağlantısı oluşturun. Normal alan bağlantısında ilk örneği **All** veya alt klasörüne gönderin. `--dry-run` ile önizleyin, `copy` çalıştırın. Sonra hedefi ve ayrı indirilen kopyayı kontrol edin.

## Başlamadan önce

- İşletim sisteminize uygun rclone sürümünü [resmî indirme sayfasından](https://rclone.org/downloads/) kurun. Terminalde `rclone version` çalıştığını doğrulayın. Bu akış macOS üzerinde 1.75.2 ile kontrol edildi. İstemler sürüme göre değişebilir.
- dosya.dev üzerinde oturum açıp amaçlanan alanı seçin. Rolünüz WebDAV ve kullanacağınız işlemlere izin vermelidir.
- `sample-source` adlı yerel klasöre zararsız, boş olmayan, benzersiz adlı tek örnek koyun. Aslını tutun. Komutları bu klasörün bulunduğu dizinden çalıştırın veya gerçek kaynak yolunuzu kullanın.
- Ayrı test hedefi seçin. Rehber mevcut `rclone-checks` alan klasörünü kullanır. Gerekirse **Dosyalar** içinde oluşturun.
- Bu akış normal alan dosyalarına erişir. Vault ayrı akış kullanır.

## Adımlar: anahtarı ve adresi hazırlayın

1. **Profil → API anahtarları altında özel anahtar oluşturun.** **rclone on this Mac** gibi tanınabilir etiket verin. Yükleme akışı için **Tam erişim** seçin. Bu izin hesabınızın erişebildiği yerde taşıma ve silmeye de izin verir. Listeleme ve indirmeye **Salt okunur** yeterlidir. **Yalnızca yükleme** klasörlere göz atamaz.
2. **Erişimini sınırlayın.** **Kısıtlamalar ve geçerlilik süresi** açın, **Protokoller** altında **Yalnızca seçtiklerim** seçip **WebDAV** işaretleyin. Amaçlanan **Çalışma alanı** seçin. Anahtarı üretmeden önce diğer sınırları inceleyin.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="WebDAV protokolü seçili, rclone help samples çalışma alanına sabitlenmiş örnek rclone API anahtarı formu." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Bu WebDAV bağlantısı için <strong>WebDAV</strong> ve amaçlanan alanı seçin. İzin, protokol ve alan kısıtlamaları ayrı ayarlardır. <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

3. **Tam anahtarı özel olarak saklayın.** **Anahtar oluştur** seçip sonuç penceresini kapatmadan kopyalayın. rclone parola istemine gireceksiniz. Etiket veya kayıtlı önek istemcinin kimliğini doğrulayamaz. [API anahtarı yönetimine](/developers/api-key) bakın.
4. **Alanın WebDAV adresini kopyalayın.** **Entegrasyonlar → WebDAV** açıp **Uç nokta ve kimlik bilgileri** altındaki tam URL adresini alın. Bağlama yolunu, kodlanmış boşlukları ve sondaki eğik çizgiyi de alın.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="Örnek alanın tam bağlama adresi ve hesap e-postası/API anahtarı bilgileriyle WebDAV entegrasyon sayfası." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Geçerli alanın <strong>Entegrasyonlar → WebDAV</strong> adresini kopyalayın. Kullanıcı adınız hesap e-postası, parolanız API anahtarıdır. <a href="/screenshots/rclone-endpoint-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: bağlantıyı ayarlayın

1. **Kurulum sihirbazını başlatın.** `rclone config` çalıştırın, **New remote** seçip `dosya-webdav` adını verin. Ad varsa yenisini seçin ve aşağıdaki komutlarda tutarlı kullanın.
2. **Arka uç ve erişim bilgilerini seçin.** Ekran görüntüsünden sağlayıcı numarası kopyalamak yerine metin değerlerini yazın. Numaralar değişebilir. [rclone WebDAV kurulumu](https://rclone.org/webdav/) için şu değerleri kullanın:

| İstem | Girilecek değer |
| --- | --- |
| Storage | `webdav` |
| URL | Kopyaladığınız tam dosya.dev HTTPS bağlama adresi |
| Vendor | `other` |
| User | API anahtarının ait olduğu hesabın e-postası |
| Password | Kendi parolanızı girme seçimini yapıp tam API anahtarını girin ve doğrulayın |
| Bearer token | Boş bırakın |
| Edit advanced config? | İlk bağlantı için hayır |
| Keep this remote? | Evet, ardından sihirbazdan çıkın |

Gizli parola istemlerini kullanın. Oluşan ayar dosyasını özel tutun. rclone parolayı geri çözülebilir biçimde gizler, dosyayı şifreli gizli bilgi kasası olarak korumaz. [rclone gizleme açıklamasına](https://rclone.org/commands/rclone_obscure/) bakın. Anahtarı komut bağımsız değişkenine, paylaşılan ayar parçasına veya ekran görüntüsüne koymayın.

3. **Bağlantı ve klasör listesini kontrol edin.** Çalıştırın:

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

Normal alan bağlantısında **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** beklenir. İki nokta bağlantı adını yolundan ayırır. Klasör kısıtlı anahtarın kökü farklıdır. Aşağıdaki sınırlara bakın.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="rclone erişim bilgilerini gizleyerek WebDAV bağlantısını ve altı dosya.dev kök koleksiyonunu gösteren gerçek Terminal çıktısı." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Gerçek istemci altı koleksiyon listeler. Tanılama görüntüsü kullanıcı adı ve parolayı gizleyen <strong>rclone config redacted</strong> kullanır. Yerel örnek URL yerine kopyaladığınız dosya.dev HTTPS adresini koyun. <a href="/screenshots/rclone-config-list-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Adımlar: örneği önizleyip kopyalayın

1. **İki yolu kontrol edin.** Yerel `./sample-source` klasörü terminalin geçerli dizininde bulunmalıdır. `dosya-webdav:All/rclone-checks`, yazılabilir **All** koleksiyonu altındaki `rclone-checks` klasörüdür. Boşluk içeren yolu tırnak içine alın.
2. **İşlemi önizleyin.** Çalıştırın:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Dosya adlarını ve yönü inceleyin. Önizleme planlanan toplamı veya %100 ilerleme gösterebilir. **Skipped copy as --dry-run is set** mesajını arayın. Bu önizlemedir, dosyanın ulaştığının kanıtı değildir.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="56 baytlık örneğin dry-run ayarı nedeniyle kopyalanmadığını açıkça belirten gerçek rclone önizleme çıktısı." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong> önizlemeyi belirtir. Örnek planda listelenir ama bu komutla yüklenmemiştir. <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

3. **Kopyalamayı çalıştırın.** Yollar ve önizleme doğruysa `--dry-run` kaldırın:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

Komutun bitmesini bekleyip hataları inceleyin. `copy` eşleşen hedef dosya adlarını güncelleyebilir ama diğer hedef dosyalarını silmez. `sample-source` içindeki dosyaları seçilen hedefe koyar, oraya bir `sample-source` klasörü daha eklemez. [rclone copy kaynağı](https://rclone.org/commands/rclone_copy/) bu davranışı açıklar.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="Sıfır çıkışla tamamlanan, yüklenen örneği ve önceden yalnızca bulutta bulunan dosyayı listeleyen gerçek rclone copy." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Tamamlanan örnek kopyadan sonra hedef listelenir. <strong>existing-remote-only.txt</strong> yeni örneğin yanında durur. <a href="/screenshots/rclone-copy-complete-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

4. **dosya.dev üzerinde doğrulayın.** Aynı alanda **Dosyalar → rclone-checks** açıp gerekirse yenileyin. Örneğin adını ve boyutunu doğrulayın. WebDAV **All** koleksiyonu Dosyalar içindeki normal alan ağacına karşılık gelir.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="56 baytlık yüklenen örnek ve korunan existing-remote-only.txt ile rclone-checks içindeki dosya.dev Dosyalar." width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Örnek, amaçlanan alan klasöründe 56 baytlık <strong>rclone-upload-check.txt</strong> olarak görünür. Mevcut bulut dosyası yanında kalır. <a href="/screenshots/rclone-destination-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

5. **Ayrı indirilen kopyayı kontrol edin.** Yeni, boş yerel klasör seçip buluttan oraya kopyalayın:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Bu yön bulut klasöründeki dosyaları indirir. İndirdiğiniz örneği açıp beklediğiniz dosya olduğunu doğrulayın. Kontrol ederken asıl kaynağı tutun.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Alan test klasöründen sample-download içine iki aktarımla ve sıfır çıkışla tamamlanan gerçek rclone indirmesi." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Kaynak artık bulut klasörü, hedef ayrı yerel dizindir. Örnek, <strong>rclone-checks</strong> içindeki iki dosyayı indirir. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Amaçlanan örnek rclone hedef listesinde ve dosya.dev **Dosyalar** sayfasında görünür. Kaynakta olmayan mevcut hedef dosyaları `copy` sonrası kalır. İndirdiğiniz örnek aslıyla eşleşir.

## Sınırlar ve başka işlem seçimi

- **Copy ve sync farklı etki yapar.** `sync`, gerektiğinde silme dahil hedefi kaynakla aynı yapar. Seçmeden önce önizleyip yönü ve hedefi inceleyin. Rehber `copy` kullanır. Tam kopya çalıştırmadan [sync kaynağına](https://rclone.org/commands/rclone_sync/) bakın.
- **Normal kök bir koleksiyon dizinidir.** **All** veya alt klasörüne yükleyin. Bağlantı kökü ve **Documents**, **Videos**, **Images**, **Shared**, **Deleted** salt okunur görünümlerdir.
- **Klasör kısıtlı kökler farklıdır.** Sabitlenen anahtarda izinli klasörün alt öğeleri doğrudan görünür, **All** koleksiyonu yoktur. `All/` önekini körü körüne eklemeyin. [WebDAV klasör kısıtlarına](/integrations/webdav#folder-restricted-keys-and-other-limits) bakın.
- **Üstveri desteği değişir.** `other` sağlayıcısıyla rclone düz WebDAV kullanır. Tam sağlama toplamı/değişiklik zamanı karşılaştırmaları yoktur. dosya.dev dosya tarihlerini, ETag ve varsa kayıtlı SHA-256 özelliğini sunar. Ancak arka ucun bunları tam içerik kontrolünde kullandığı anlamına gelmez. Tekrar aktarım kararlarına güvenmeden indirilen örneği karşılaştırın.
- **Diğer arka uçların ayarları farklıdır.** dosya.dev **Entegrasyonlar → rclone** sayfası yerleşik arka uç kurulumunu anlatır. Rehber `webdav` seçer. `dosya`, S3 veya SFTP bağlantısı farklı erişim bilgisi/ayar ve yollar kullanır.
- **Kopya komutu kendini zamanlamaz.** Otomatik işler, sürücü bağlama ve çift yönlü senkronizasyon ayrıca ayarlanır. Bu akış masaüstü klasör senkronizasyonu eşlemesi kurmaz.


## Çalışma alanı kuralları, sınırlar ve değiştirmeler

Anahtar üyeliğinizde olmayan izinleri veremez. Listeleme dosya erişimi, indirme ayrıca indirme izni gerektirir. Yükleme ve klasör oluşturma ayrı rol izinleri gerektirir. Anahtar ve rol **WebDAV** protokolüne izin vermelidir. Alan sabitlemesiyle başka alana erişilemez. Klasör sabitlemesi bağlantıyı o alt ağaçla sınırlar. Normal rol izni olsa da kilitli dosya veya üst klasör HTTP **423 Locked** döndürebilir.

Klasör kısıtlı bağlantıda önce `rclone lsf dosya-webdav:` kullanın. `rclone-checks` bu kökün alt öğesiyse `All/` olmadan `dosya-webdav:rclone-checks` yolunu kullanın. Doğrudan test klasörüne köklenen anahtar içeriğe `dosya-webdav:` ile erişir. Normal bağlantıdaki akıllı koleksiyonlar sanal görünümdür. Köklerini yazılabilir dosya sistemi olarak senkronize etmeyin.

Aktarılan dosya seçilen gerçek klasörde zaten varsa, mevcut içeriği **o dosyanın yeni sürümüyle** değiştirir. Eski sürümler depolama alanı kullanır ve geçmiş sınırlarına tabidir. Alan sınırı varsayılan **10 sürümdür**. Sıfır veya negatif değer sayı sınırını kaldırır. Ücretsiz plan sahiplerinin eski sürümleri **7 gün** sonra da temizlenebilir, en yenisi kalır. Copy yalnızca buluttaki öğeler için tam kopyadan güvenlidir ama eşleşen adların dokunulmadan kalmasını garanti etmez.

Uzantı kuralları, alanın en büyük dosya boyutu, erişim bilgisi/rol boyut sınırları ve boş depolama alanı WebDAV için geçerlidir. İstek `Content-Length` taşımalıdır. Boyutu bilinmeyen akış deneyen istemci kullanılabilir yükleme yerine **Content-Length header is required** alabilir. İndirmeler günlük dışa aktarım kotası da kullanır. Yerleşik ücretsiz plan yedek sınırı **günde 100 GiB**. Etkin plan kataloğu veya belirlenen anahtar/rol sınırları farklı üst sınır getirebilir. WebDAV trafiğine planın çağrı/eşzamanlılık sınırları uygulanmasa da belirlenen istek ve aktarım eşzamanlılık kısıtları sürer.

rclone varsayılan **4 dosyayı paralel** aktarır. `--transfers 1` dosya sayısını azaltır ama tek başına büyük indirmeyi sıraya koymaz. Varsayılan **256 MiB** çoklu iş parçacığı eşiği üzerindeki buluttan yerele dosyalarda istemci **bir dosya için 4 aralık akışı** açabilir. dosya.dev her akış GET isteğine aktarım yuvası ayırır. Tek dosya bir yuvalı anahtar/rol sınırını aşabilir. Kontrollü indirme tekrarı için dosya içi çoklu iş parçacığını da kapatın:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

[rclone paralel dosya ayarına](https://rclone.org/docs/#transfers-int) ve [dosya başına akış ayarına](https://rclone.org/docs/#multi-thread-streams-int) bakın. Bunlar eşzamanlı indirmeyi azaltır, istek sıklığı veya dışa aktarım sınırını aşmaz. Kullanım politikası sağlıyorsa HTTP **429** yeniden deneme ipucu içerir. Doğrulama için buluttaki dosyayı yeniden okumak daha fazla dışa aktarım kotası kullanır. Örneği küçük tutun.

Kopya sonrası komutun çıkış durumunu hemen kontrol edin: POSIX kabuğunda `echo $?`, PowerShell üzerinde `$LASTEXITCODE`. **0** komut hatası kalmadığını belirtir. Aktarım gerekmemiş de olabilir. Sıfır dışı durumda zamanlanmış işi tamamlanmış saymadan hata kaydı incelenmelidir. [rclone çıkış kodlarına](https://rclone.org/docs/#exit-code) ve [aktarım denetimlerine](https://rclone.org/docs/#transfers-int) bakın.

## Sorun giderme

**Komut bulunamadı.** Resmî kurulum yönergeleriyle çalıştırılabilir dosyanın kurulumunu ve PATH değerini kontrol edin. PATH değiştiyse yeni terminal açın.

**Bilinmeyen bağlantı veya ayar dosyası bulunamadı.** Komutu çalıştıran aynı hesap/ortamda `rclone listremotes` ve `rclone config file` çalıştırın. Seçili adı, iki noktayı ve özel `--config` yolunu kontrol edin. Başka kabuk, zamanlanmış iş veya kapsayıcı farklı ayar kullanabilir.

**Kaynak dizin bulunamadı.** Terminalin geçerli dizinini ve yerel klasör yolunu doğrulayın. `./sample-source` gibi göreli yol geçerli dizine göre çözülür. Boşluklu yolları tırnak içine alın.

**Yetkisiz veya tekrarlanan kimlik doğrulama hatası.** Sihirbazın parola isteminde anahtar sahibinin e-postasını ve tam API anahtarını kullanın. Geçerlilik süresini/geçersiz kılınmayı kontrol edin. Anahtar değiştiyse bağlantıyı güncelleyin. Ham anahtarı ayardaki `pass` alanına yapıştırmak parola istemini tamamlamakla aynı değildir.

**Yasak veya yükleme reddi.** **This API key is not permitted to use WebDAV**, **This role is not permitted to use WebDAV**, **Upload not allowed** ve **API key scope 'read' cannot upload files** farklı engelleri belirtir. Çalışan parolayı değiştirmek yerine ilgili ayarı kontrol edin. Normal bağlantıda akıllı görünüm yerine **All** kullanın. Adres, zamanlama, kullanım ve hedef kısıtları sürer.

**Sertifika hatası.** Kopyalanan HTTPS adresi ve amaçlanan sunucuyu kontrol edin. Açıklanamayan üretim hatasını kaldırmak için sertifika kontrolünü kapatmayın. Hatayı desteğe özel olarak iletin.

**Önizleme %100 diyor ama dosya yok.** Önizleme aktarımı planladı. İncelenen kopyayı `--dry-run` olmadan çalıştırıp gerçek hedefi doğrulayın.

Sorun sürerse [özel destek kanalına](https://app.dosya.dev/support) rclone sürümü, arka uç, işlem ve hatayı gönderin. Tanılama bilgilerinden erişim bilgilerini ve özel yolları çıkarın. Gizlenmiş ayarı bile paylaşmadan yeniden kontrol edin.

## Sık sorulan sorular

### WebDAV yerleşik dosya.dev arka ucuyla aynı mı?

Farklı rclone arka uçlarıdır. Rehber `type = webdav`, alanın WebDAV adresi ve normal kökte **All** yolunu kullanır.

### Copy yalnızca dosya.dev üzerinde olan dosyaları kaldırır mı?

`copy` diğer hedef dosyalarını yerinde bırakır. Eşleşen dosya adını yine de güncelleyebilir. `sync` silme yapar. Bu işlemi ayrıca inceleyin.

### All yoksa nereye yüklemeliyim?

Anahtar veya alan üyeliğinin klasör kısıtlı olup olmadığını kontrol edin. İzinli klasör köktür, alt öğeleri doğrudan görünür.

## İlgili rehberler

- [WebDAV ile dosya.dev bağlantısı kurun](/integrations/webdav)
- [API anahtarlarını yönetin](/developers/api-key)
- [Dosya ve klasör yükleyin](/uploading/files-and-folders)
- [Masaüstü senkronizasyonunu kurun](/desktop/sync-folder)
