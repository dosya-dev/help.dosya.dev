---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "tr",
  "revision": 4,
  "title": "dosya.dev CLI ile klasör yükleyin",
  "summary": "Çalışma alanı ve klasör bayraklarıyla komut satırından klasör yükleyin. Alt yolları, ilerlemeyi, kısmi hataları ve kaldığı yerden devam edilebilen aktarımları izleyin. Tekrar çalıştırmada zaten yüklenmiş dosyaları atlayın.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde CLI 1.2.0 için apps/cli/src/commands/upload.ts, apps/cli/src/compare.ts, apps/cli/src/multipart.ts ve apps/cli/tests/unit/backup-ready-2026-12-11.test.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI klasör yükleme",
    "komut satırından klasör yükleme",
    "özyinelemeli yükleme",
    "çok parçalı yükleme",
    "yükleme sürdürme",
    "çalışma alanı kimliği",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d4256f88c6d947aae5e9a04fced2d20ea8b35d815332e82a454576c7ce4bbaa"
}
---
Komut satırından klasör yüklemek için `dosya upload ./sample-source --recursive --workspace ws_example` kullanın. Çalışma alanı yer tutucusunu gerçek kimlikle değiştirin. dosya.dev varsayılan olarak `sample-source` adlı hedef klasör oluşturur veya mevcut olanı kullanır. Alt dosya yollarını korur. `--contents` ise içeriği doğrudan hedefe koyar.

<figure class="help-screenshot"><a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp" alt="“dosya.dev CLI ile klasör yükleyin” akışı: özyinelemeli yüklemeyi çalıştırıp aktarım özetini saklayın. Hedef beklenen klasör yapısını içerir." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>“dosya.dev CLI ile klasör yükleyin” akışı: özyinelemeli yüklemeyi çalıştırıp aktarım özetini saklayın. Hedef beklenen klasör yapısını içerir. <a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

Akış görseli bir çizimdir. Aşağıdaki bayrak ve sınırlar güncel komut ayrıştırıcısı ve aktarım uygulamasıyla kontrol edildi.

## Kimlik doğrulayıp hedefi seçin

CLI kurulu olsun. `dosya upload --help` kontrol edin. [Profil → API anahtarları](https://app.dosya.dev/profile/api) altında **Yeni API anahtarı** seçin. Listeleme/yükleme için **Tam erişim** seçin. Protokolde **REST API** izni verin. Gerekirse hedef çalışma alanıyla sınırlayın. **Anahtar oluştur** sonrasında tam anahtarı kaydedin.

```sh
dosya auth login
dosya workspace list
dosya workspace use ws_example
```

Gizli **Enter API key:** istemine erişim bilgisini girin. `ws_example` yerine liste yanıtındaki kimliği kullanın. Son komut varsayılanı kaydeder. Bunu atlayıp her yüklemede `--workspace` verebilirsiniz. Ortamdan gelen `DOSYA_API_KEY` kayıtlı anahtardan önceliklidir. CLI adlandırılmış hesap profilleri değil tek ayar dosyası tutar. Özel dosyaları aktarmadan hesabı ve alanı kontrol edin.

Üyelik yükleme ve gereken klasörleri oluşturma izni vermelidir. Yalnızca yükleme anahtarı listeleme/doğrulama yapamaz. Salt okunur anahtar yükleyemez. Tam erişimde de alan kuralları, anahtar sınırları, depolama hakkı ve klasör sınırı geçerlidir. Mevcut klasörü seçmek için kimliği `dosya ls --workspace ws_example` içinden alıp `--folder fld_example` verin. Klasör seçilen alanda ve erişiminiz içinde olmalıdır.

## Yüklemeden önce yerel ağacı inceleyin

- İç içe klasörler özyinelemeli taranır. `.env` ve noktayla başlayanlar dahil gizli normal dosyalar yüklenir. Komutta yok sayma dosyası veya dışlama bayrağı yoktur. Gizli bilgi veya istenmeyen dosya varsa seçerek ayrı kaynak klasör hazırlayın.
- İç içe sembolik bağlantı, soket ve aygıt girdileri atlanır. Normal çıktıda **Skipping … non-regular file(s)** görünür. Verilen üst yol normal dosya sistemi bilgisiyle çözümlenir. Hedefini izlemek istemiyorsanız kaynak olarak sembolik bağlantı kullanmayın.
- Yalnız kabul edilen dosyaların gerektirdiği klasörler oluşturulur. Boş alt klasör kopyalanmaz. Normal dosyasız ağaç **Directory is empty.** hatası verir.
- Aynı hedef klasördeki eşleşen canlı adlar ikinci ayrı dosya değil yeni sürüm olur. Yalnızca yükleme anahtarı ise bu dosyaları reddeder. `--skip-existing` olmadan yapılan tekrar, değişmemiş dosyalarda bile sürüm oluşturur. Yalnız uzakta olan dosyalar hiçbir zaman silinmez.

Aktarım ve doğrulama bitene kadar kaynak dosyaları değiştirmeyin. Hedefte çalışma kopyaları varsa önce yeni deneme klasörü seçin.

## Adımlar: klasör yüklemesini çalıştırın

```sh
dosya upload ./sample-source --recursive --workspace ws_example --parallel 3
```

Mevcut uzak klasörün altına koymak için:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --folder fld_example
```

Ek `sample-source` düzeyini atlamak için:

```sh
dosya upload ./sample-source --recursive --contents --workspace ws_example --folder fld_example
```

Boşluklu yerel yolları tırnak içine alın. `--recursive` kısa biçimi `-r`, `--workspace` kısa biçimi `-w` olur. Dosya eşzamanlılığı varsayılan **3**, en fazla **16** olur. Bu değer `--parallel` veya `-c` ile ayarlanır. CLI bunu daha düşük çalışma alanı oturum sınırına indirir. Tek çok parçalı dosyada bayrak paralel parçaları yönetir.

En fazla **5 MiB** normal dosyalar, en fazla **200 dosya** ve **48 MiB** veri içeren isteklerde paketlenir. En fazla **4** grup paralel çalışır. Seçtiğiniz eşzamanlılık bunu da sınırlar. Grup kullanılamazsa tekil yüklemeye dönülür. **50 MiB** üzeri, **10 MiB** parçalarla sürdürülür. Son parça küçük olabilir. Bunlar aktarım eşikleridir. Her boyutta yükleme hakkı vermez. Uzantı, en büyük boyut, üye hakkı ve depolama denetimleri yüklemeyi yine reddedebilir.

CLI klasör oluşturmadan alan kurallarını okur. Normal çıktı en fazla **10** reddedilen yol gösterip kabul edilenlerle sürer. Atlanan kural ihlalleri tüm klasörün yüklendiğini kanıtlamaz. `--json` ile reddedilen dosya varsa `files_rejected` ve çıkış **2**, klasör oluşmadan döner. Kota tahmini yetmezse uyarıp her dosyada kararı sunucuya bırakır. Bazıları çalışmayabilir.

## Sonucu okuyup uzak ağacı doğrulayın

Normal çıktı önce dosya sayısı ve toplam boyutu bildirir. Etkileşimli ilerleme stderr üzerinden gider. Ardından **Done. N uploaded, M failed.** görünür. Betik dosya kimliği ve tekil sonuç istiyorsa JSON kullanın:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --json > upload-result.json
```

Klasör sonucu `uploaded`, `failed`, `failures` ve `files` içerir. Başarılı girdide kimlik, ad, boyut ve sürüm bulunur. JSON yanında çıkış durumunu kontrol edin. Diğer dosyalar bitse de aktarım veya klasör oluşturma hatası çıkış **1** verir. Genel sınıflar **2** kullanım, **3** doğrulama, **4** ağ, **5** izin reddi ve **75** bakımdır. Başarı **0** olur.

Aynı çalışma alanında **Dosyalar** açıp kökü ve alt klasörleri inceleyin. Ad, boyut ve sayıları yerel ağaçla karşılaştırın. Örnek dosya indirip açın. Atlanan tüm yolları ve uyarıları inceleyin. Klasör oluşturma uyarısı alt dosyaları kalan üst klasöre yönlendirebilir. Yalnız başarı sayısı doğru yapıyı kanıtlamaz.

## Kesinti, sürdürme ve güvenli yeniden deneme

Ctrl+C **Interrupted.** yazdırıp **130** ile çıkar. Tamamlanan dosya ve klasörler bulutta kalır. Kesinti işlemi geri almaz, bunları silmez.

Çok parçalı dosyada bayt göndermeden `<local-file>.dosya-upload` yazılır. Tamamlanınca kaldırılır. Aynı dosyanın sonraki yüklemesi boyut ve değiştirme zamanı eşleşiyorsa ve sürdürme adresleri ayarlı API sunucusuna aitse parçaları kullanabilir. Sürdürme kayıt dosyasını koruyun, düzenlemeyin. Tek akışlı yükleme geçici hatayı **1, 3 ve 8 saniye** bekleyerek en fazla **3** kez dener. 4xx reddi geçici hata gibi tekrarlanmaz.

Kesilen bir klasör için ya da her gece yeniden yüklediğiniz bir klasör için aynı komutu `--skip-existing` ile tekrar çalıştırın:

```sh
dosya upload ./sample-source --recursive --skip-existing --workspace ws_example
```

CLI hiçbir şey göndermeden önce hedefte zaten bulunanları okur. Her yerel dosyayı aynı yoldaki dosyayla boyut ve SHA-256 üzerinden karşılaştırır. Eşleşen dosyalar atlanır, değişen dosyalar yeni sürüm olarak yüklenir, yeni dosyalar her zamanki gibi yüklenir. Normal çıktı aktarımdan önce **N file(s) already on dosya, skipped** bildirir. `--json` ise `skipped` ve `skipped_files` alanlarını ekler. dosya.dev tarafından henüz özeti hesaplanmamış dosya yalnız boyutuyla eşleştirilir. Çıktı bunun kaç dosyada olduğunu belirtir. Bu seçenek dosyaları listeleyebilen bir anahtar ister. Salt okunur anahtar yükleyemez, Yalnızca yükleme anahtarı listeleyemez. Bu yüzden Yedekleme veya Tam erişim kullanın. Liste okunamazsa hiçbir şey yüklenmez. Seçenek olmadan yapılan tekrar her dosyayı yeniden gönderir ve her biri kendisinin yeni sürümü olur.

Özyinelemeli tarama `.dosya-upload` sürdürme kayıt dosyalarını hiçbir zaman yüklemez. Eski oturum kullanılamıyorsa bilerek baştan başlatırken yalnız o dosyanın kaydını kaldırın. Yerel kayıt silinince buluttakiler etkilenmez.

## Tam ret mesajını çözün

| Çıktı | Sonraki adım |
| --- | --- |
| `Use --recursive to upload a directory.` | Kaynak ağacı kontrol edip `--recursive` ekleyin. |
| `Workspace ID required.` | `--workspace` verin veya `dosya workspace use` ile varsayılan ayarlayın. |
| `Every file was refused by this workspace's upload rules.` | Uzantı ve boyut sınırlarını inceleyin. Aynı girdiyi tekrarlamayın. |
| `--version-of can only be used with a single file.` | Normal özyinelemeli yükleyin veya açık sürüm hedefiyle tek dosya değiştirin. |
| `Warning: failed to create folder` | Sayıya güvenmeyi bırakın. Dosyaların yerini inceleyip tekrar denemeden klasör iznini veya hedefi düzeltin. |

`--version-of` tek dosyada vardır, klasörde yoktur. Mevcut dosyayı açıkça hedefler. Sürüm kurtarma çalışma alanı geçmiş saklamasıyla sınırlıdır. Doğrulama bitene kadar asıl yerel klasörü tutun.

## Beklenen sonuç

Kabul edilen dosyalar hedefin altında beklenen göreli yollarda görünür. --contents kullandıysanız doğrudan hedefe konur. Sonuç yüklenenlerin yanında atlanan/reddedilen yolları ve kısmi hataları içerir. Klasör yüklemesini tamamlanmış saymadan sonucu inceleyin.

## İlgili rehberler

- [dosya.dev CLI kurma](/developers/cli-install)
- [Dosya sürüm geçmişi](/files/version-history)
- [dosya.dev CLI ile klasör yedekleyin](/developers/cli-backup-folder)
