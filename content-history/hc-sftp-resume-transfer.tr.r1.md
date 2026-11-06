---
{
  "articleId": "hc-sftp-resume-transfer",
  "locale": "tr",
  "revision": 1,
  "title": "Kesilen SFTP aktarımını sürdürün",
  "summary": "Değişmemiş SFTP indirmesini bayt konumundan sürdürün. Başlangıç baytlarının kaybıyla bozulmayı önlemek için yüklemeyi sıfırdan başlatıp tüm baytları doğrulayın.",
  "category": "integrations",
  "articleSlug": "sftp-resume-transfer",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde şu kaynaklarla incelendi: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/sftp.astro; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/streaming-writer.ts; apps/ftp-server/dosya-sftp.service; apps/api/src/middleware.ts; apps/api/src/middleware.sftp-metering.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/ftp-server/src/sftp.unit.test.ts; apps/ftp-server/src/sftp.write-size-limit.unit.test.ts; apps/ftp-server/src/streaming-writer.unit.test.ts; apps/ftp-server/src/sftp.stale-read.unit.test.ts; apps/api/src/pages/api/files/[id]/download.ts; apps/api/src/lib/usage/enforce.ts. İzin verilirken tam kaynak boyutunun dışarı aktarım hesabına yazılması, apps/ftp-server/src/api.ts içindeki getFileDownloadUrl/openRangeReader ile incelendi. Konumdan indirme READ’den; yüklemeyi sürdürme desteğinin yokluğu boş yazma OPEN’ı ve CLOSE birleştirmesinden çıkarıldı. Süreç haritası yanıltıcı eski şemayı değiştirir. Canlı üretim aktarımı denenmedi. Resmî başvurular: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı. Komut anlamıyla ilgili dar kapsamlı düzeltme, 2026-10-23 tarihinde yerel geçici dosyalarla kontrol edildi: shasum -a 256, farklı girdiler için farklı özetler yazdırdı ve eşitliği karşılaştırmadan exit0 döndürdü. macOS ve PowerShell yönergeleri artık bildirilen özetlerin açıkça karşılaştırılmasını gerektirir. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Üretim aktarımı yapılmadı.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP aktarımını sürdürme",
    "SFTP istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 7,
  "sourceHash": "7163ea3b370196b19442ab140d1d6e22272e2942c5c17f453e7d4680a08643fc"
}
---
**İndirmeyi yalnızca kısmi yerel dosyanız güncel uzak dosyanın değişmemiş başlangıcıysa sürdürün. Kesilen yüklemeyi sıfır bayttan başlatın.** SFTP sunucusu bayt konumundan okumayı destekler. Ama her OPEN’da yazma tanıtıcısı boş arabellekle başlar. İstemcinin yükleme Resume seçeneği mevcut başlangıç baytlarını güvenle yeniden oluşturamaz.

İstemciniz hem **Resume** hem **Overwrite** sunsa da bu ayrım önemlidir. Genel SFTP istemci yeteneği, bağlandığınız depolama sunucusunun desteklediğini kanıtlamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" alt="Kesilen SFTP kararı: İndirmeyi yüklemeden ayırın, indirme başlangıcının değişmediğini doğrulayın. Yerel kısmı reget ile sürdürüp tam baytları karşılaştırın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İndirmeyi sürdürmek değişmemiş kaynak baytları gerektirir. Yükleme kurtarma, tam özgünü sıfır konumundan gönderir. <a class="workflow-map-full" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sürdürüp sürdürmeyeceğinize karar verin

| Kesilen yön | Güvenli kurtarma |
| --- | --- |
| dosya.dev’den bilgisayara indirme | Yalnızca uzak dosya ve yerel başlangıç değişmediyse OpenSSH `reget` gibi konumdan okuyabilen istemci kullanın. |
| Bilgisayardan dosya.dev’e yükleme | Resume/Append kapatıp tüm özgünü, tercihen benzersiz test/kurtarma adıyla yeniden gönderin. |
| Yön veya kısmi dosya kimliği belirsiz | Yerel kısmın kopyasını tutup farklı yola temiz aktarım başlatın. |

Sürdürülen indirmede istemci genellikle kısmi yerel dosyanın uzunluğundan okumaya başlar. Sunucu bayt konumlu READ isteklerini kabul eder; konum uzak boyuta ulaşınca EOF döndürür. Yerel baytlarınızı uzak başlangıçla karşılaştırmaz; kopan oturumlar arasında kilitli anlık görüntü sağlamaz. Aynı ad veya boyut, içeriğin değişmediğini tek başına kanıtlamaz.

## Adımlar: değişmemiş indirmeyi OpenSSH ile sürdürün

1. Kesilen dosyayı mevcut yerel yolunda tutun. Hangi çalışma alanı, uzak klasör ve dosyadan geldiğini doğrulayın. Başka dosyayı bu kısım gibi göstermek için yeniden adlandırmayın.
2. E-posta/API anahtarınız ve güvenilir SSH sunucu anahtarıyla yeniden bağlanın:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

3. İstemde aynı uzak çalışma alanı/klasöre girin. `ls -l` bilgisini ilk aktarımla karşılaştırın. Daha küçük kaynak, değişmiş sürüm veya farklı dosya temiz indirme gerektirir. Başka üye veya entegrasyon değiştirmiş olabilirse bunun yerine yeni yerel yola `get` kullanın.
4. Değişmemiş kaynak ve gerçek kısmi dosyası için şunu çalıştırın:

```text
sftp> cd "My Workspace"
sftp> reget source.bin ./source.partial.bin
```

İki dosya adını gerçek yollarınızla değiştirin. OpenSSH [sftp kılavuzu](https://man.openbsd.org/sftp.1), `reget` işlemini sürdürülen indirme olarak belgeler; mevcut içerik değiştiyse sonucun bozulabileceğini belirtir. Kurulu istemcinizin kılavuzundan bu komut desteğini kontrol edin. Yüklemeyi sürdüren `reput` kullanmayın.
5. Tamamlanınca son bayt sayısını ve tam SHA-256 özetini güvenilir özgün veya bağımsız indirilmiş başvuruyla karşılaştırın. Sürdürülen indirme, başlangıcı uyumsuz olsa da beklenen boyuta ulaşabilir.

macOS’ta `shasum -a 256 source.partial.bin source.reference.bin` çalıştırıp iki özeti yazdırın. İki onaltılık değeri kendiniz karşılaştırın; komut eşitliği otomatik denetlemez. Windows PowerShell’de her yerel kopya için `Get-FileHash -Algorithm SHA256` kullanıp bildirilen özet değerlerini karşılaştırın. Eşleşen SHA-256 değerleri tüm baytların eşleştiğini doğrular; dosya adlarını karşılaştırmak doğrulamaz.

## Beklenen sonuç

Sürdürülen indirme özgünün tam bayt sayısına ve SHA-256 özetine sahiptir. Sıfırdan yükleme, sunucudaki önceki kısmi veriye dayanmadan son kapatma başarılı olunca tam bulut dosyası olarak görünür.

## Zararsız indirme sürdürme testi

Özgün baytları zaten yerelde bulunan, yeni adlı ve eşzamanlı düzenlenmeyen geçici uzak örnek kullanın. Hassas veya yerine konamaz dosyalardan kaçının. `resume-check.partial.bin` yoluna indirin. Bazı baytlar geldikten sonra istemciyi kesin; yerel kısmı yerinde bırakın. Aynı kaynağa yeniden bağlanıp `reget` ile tam o kısmi yola sürdürün.

Uzak/kaynak boyutunu, son yerel boyutu ve SHA-256’yı özgününüzle karşılaştırın. İstemci kısmi dosyayı sildiyse veya kesilmeden bitirdiyse sürdürülecek kısım yoktur. Yalnızca yeterince büyük zararsız örnekle yineleyin. Bu test istemcinin indirme yolunu doğrular; üretimde yükleme sürdürme iddiası oluşturmaz. Kılavuz yazılırken canlı protokol testi yapılmadı.

## Kesilen yüklemeyi kurtarın

Ağ geçidi, bağlantı başına yazma parçalarını toplar; dosya.dev’e kaydetmeyi **CLOSE** aşamasında başlatır. Öncesinde bu parçaları kalıcı uzak kısım olarak sunmaz. Bu yüzden CLOSE öncesi bağlantı kaybında sürdürülecek kayıtlı başlangıç yoktur. CLOSE sırasında veya sonrasında koparsa arka uç zaten kaydetmiş olabilir. Yükleme başarısız demeden **Dosyalar**, boyut ve indirilen baytları inceleyin.

Ad zaten var olsa da her yeni yazma OPEN’ı boş parçalardan başlar. Append, truncate ve exclusive-create bayrakları bu uygulamada önceki baytları veya çakışma korumasını garanti etmez. Küçük yüklemede gönderilmemiş boşluklar birleştirmede sıfır baytla dolabilir; büyük çok parçalı birleştirme kesintili boşlukları reddeder. Bu yüzden yalnızca kalan konumdan yükleme hata verebilir veya mevcut dosyayı bozuk içerikle değiştirebilir. **Resume**, **Append**, `reput`, `put -a` ve otomatik yükleme sürdürme modunu kullanmayın.

Kurtarmak için tam yerel özgününüzü koruyun. Yeni hedef adı seçip yeniden bağlanın. Sıfır konumundan tüm dosyayı gönderen olağan `put` kullanın. Kapatma sonucunu bekleyin; tamamlanan bulut kopyasını başka yerel yola indirip tüm baytlarını/özetini karşılaştırın. Mevcut hedefi yalnızca doğrulama sonrası düzenleyin veya bilerek değiştirin.

Aynı bulut adı zaten varsa olağan tam yükleme dosya.dev’in değiştirme/sürüm yolunu kullanır. Eski sürümler saklamayla sınırlıdır. Varsayılan sayı 10’dur; ücretsiz sahibin eski sürümleri yedi günlük temizlemeye tabidir. Üzerine yazma süresiz yedek garantisi değildir. İstemcinin `rm`/`rmdir` işlemleri izin varsa bulut içeriğini çöp kutusuna taşır ve ilgili paylaşım bağlantılarını geçersiz kılar. Sürdürmeyi kolaylaştırmak için sağlam uzak özgünü kaldırmayın. Kalıcı temizleme saklanan içeriği geri alınamaz biçimde kaybettirir.

## Sınırlar, süreler ve hatalar

Dağıtılan SFTP ağ geçidi en fazla **352 MiB** yüklemeye izin verir. Kalan depolama alanı, çalışma alanı boyut/tür ilkesi veya açık anahtar/rol sınırları daha dar olabilir. Yalnızca son kısmı yüklemek sınırı aşmaz; en yüksek yazma konumu boyut denetimine katılır. Olağan indirmeler konumdan okur; 64 MiB ve üzerinde tüm dosyayı tek seferde okumak yerine sınırlı aralık getirir. Sürdürme, yerel istemciye yeniden aktarılan baytları azaltabilir. Ancak her yeni veya yenilenen indirme izni tam kaynak boyutuyla hesaplanır. İndirmeyi yeniden açmak yeni izin ister; süresi dolan aralıklı indirme URL’sini yenilemek bir tane daha isteyebilir. Bu nedenle dışarı veri aktarımı kotasından yalnızca son kısmın düşüleceği garanti edilmez.

Son kapatmada bekleme olağandır; bulut depolamasına aktarım bu aşamada başlar. Bu, Resume bekleyen kalıcı SFTP kısmı değildir. Başarıyı veya açık hatayı bekleyip hedefi inceleyin. Tamamlanma süresi garantisi yoktur.

| Hata veya şüpheli sonuç | Sonraki işlem |
| --- | --- |
| **no such file** / **no such file or directory** | Uzak çalışma alanı ve yolu kontrol edin. Kaynak taşınmış veya kaldırılmış mı belirleyin. |
| **handle is not open for reading** veya **unknown or already-closed file handle** | Yeni indirme tanıtıcısıyla yeniden bağlanın. Kopmuş tanıtıcı yeniden kullanılamaz. |
| **write past the … MB per-file limit** | Tam dosyayı uygun alternatif yükleyiciyle gönderin. Konumdan yinelemek sınırı artırmaz. |
| **upload finished with … bytes of non-contiguous data still parked** | Yüklemeyi sıfırdan başlatın. İstemci eksik aralık bıraktı. |
| **close failed: API …** | API durumu/ilke ayrıntısını ve Dosyalar’ı inceleyin. İlerleme yüzdesi kaydetme onayı değildir. |
| Boyut doğru, özet farklı | Şüpheli kopyayı koruyun. Doğrulanmış kaynaktan yeni yola tam indirme yapın. |

İlgili SFTP giriş veya rol önbelleği, anahtar/rol kararını en fazla 60 saniye tutabilir. API yetkilendirmesinin ayrı önbellekleri vardır; bu aralık toplam geçersiz kılma garantisi değildir. Geçersiz kılma tamamlanınca değişen sınırı doğrulayın. Yükleme kapanırken izinler yeniden kontrol edilir; erişimi kaldırılmış hedef baytlar alındıktan sonra bile son kaydetmeyi reddedebilir. Yeniden başlamadan erişim veya sıklık sorununu çözün. Klasör kökü ve izinli IP kısıtı olmayan özel SFTP anahtarı kullanın.

## İlgili kılavuzlar

- [SFTP bağlantısı, güven ve erişim bilgileri](/integrations/sftp-connect)
- [Dosya sürümleri ve kurtarma](/files/version-history)
