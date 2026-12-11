---
{
  "articleId": "hc-sftp-connect",
  "locale": "tr",
  "revision": 2,
  "title": "SFTP istemcisi bağlayın",
  "summary": "SFTP sunucusunu, bağlantı noktasını ve parola doğrulamasını ayarlayın. SSH sunucu anahtarını doğrulayıp ağ geçidi sınırları içinde aktarımı deneyin.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde şu kaynaklarla incelendi: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/sftp.astro; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/streaming-writer.ts; apps/ftp-server/dosya-sftp.service; apps/api/src/middleware.ts; apps/api/src/middleware.sftp-metering.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts. Bağlantı ve süreç haritası kaynak koduna dayanır; canlı istemci onayı yoktur. Üretim sunucu anahtarı parmak izi (sftp.dosya.dev bağlantı noktası 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) 2026-12-11 tarihinde üretim ağ geçidine yapılan ssh-keyscan ile kontrol edildi ve ağ geçidindeki anahtar dosyasıyla eşleşiyor. OPEN/CLOSE incelendi: yazma tanıtıcıları boş başlar, sıfır baytlı CLOSE yüklemeyi atlar; mevcut ağ geçidi kalıcı yükleme sürdürmesini desteklemez. Resmî başvuru: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "SFTP bağlantısı",
    "SFTP sunucusu",
    "SFTP erişim bilgileri",
    "bulut depolama"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
**SFTP over SSH** ile **sftp.dosya.dev** sunucusuna **2222** bağlantı noktasından bağlanın. Kullanıcı adı dosya.dev hesap e-postanız, parola tam API anahtarıdır. Hizmet yalnızca dosya işlemleri sunar; FTP, FTPS veya etkileşimli SSH kabuğu değildir.

## Bu istemcinin kullanabileceği erişim bilgilerini oluşturun

Web uygulamasında çalışma alanını seçip **Entegrasyonlar → SFTP** bölümünü açın. **Rolünüz SFTP kullanmanıza izin vermiyor.** görünürse istemci profili oluşturmadan çalışma alanı sahibi veya yöneticisinden erişim isteyin. SFTP erişimi ile yükleme, indirme ve silme izinleri ayrı rol kararlarıdır.

**Profil → API anahtarları → Yeni API anahtarı** açın. **Ne için kullanılacak?** altında bu bilgisayar için anahtarı adlandırın. Listeleme ve indirme için **Salt okunur**, yükleme ve yönetim için **Tam erişim** seçeneğini belirleyin. **Kısıtlamalar ve geçerlilik süresi → Nelere erişebilsin? → Protokoller → Yalnızca seçtiklerim** seçip **SFTP** seçeneğini işaretleyin; uygun **Çalışma alanı** sabitlemesini yapın. Anahtarı oluşturup bir kez gösterilen sırrı özel olarak saklayın.

SFTP erişim bilgisinde **Klasör seç…** seçeneğini kullanmayın; klasöre bağlı anahtarlar bu protokolde reddedilir. Çalışma alanına sabitlenmiş anahtarlar desteklenir. **Yalnızca yükleme** anahtarı, bu bağlantı kılavuzunun gerektirdiği liste isteklerini yapamaz. İzinli IP kısıtlaması da kullanmayın; ağ geçidi sizin adınıza API’ye bağlandığı için API özgün adresinizi doğrulayamaz ve IP kısıtlı anahtarı reddeder. Geçerlilik süresi, etkin saatler ve uygulanabilir kullanım sınırları yine önemlidir.

## Bağlantıyı ayarlayın

| İstemci ayarı | dosya.dev değeri |
| --- | --- |
| Protokol | SFTP / SSH File Transfer Protocol |
| Sunucu | `sftp.dosya.dev` |
| Bağlantı noktası | `2222` |
| Kullanıcı adı | Anahtar sahibinin hesap e-postası; aynı büyük/küçük harflerle |
| Kimlik doğrulama | Parola |
| Parola | Tam `dos_…` API anahtarı |
| Başlangıç dizini | Çalışma alanı listesi için `/` |

Sunucu parola doğrulamasını destekler; SSH açık anahtarıyla giriş desteklenmez. E-postanız çalışma alanı adı değildir; burada hesap parolasıyla oturum açılmaz. Anahtarı yalnızca istemcinizin özel erişim bilgisi deposunda saklayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="sftp.dosya.dev sunucusu, 2222 bağlantı noktası, sunucu anahtarı doğrulama, çalışma alanı seçimi ve örnek bayt karşılaştırmasıyla SFTP bağlantı süreci." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>API anahtarı için parola doğrulaması kullanın. Örnek aktarmadan önce çalışma alanını seçin. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

OpenSSH’de e-postayı SSH’nin hesap seçeneğiyle sunucu adından ayrı tutun:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Örnek e-postayı kendinizinkiyle değiştirin. API anahtarını yalnızca parola isteminde girin; komut, kayıtlı betik veya kabuk geçmişinde sır bulunmamalı. `-P` SFTP bağlantı noktasını seçer; küçük harfli `-p` farklı anlam taşır. İstemci bilgisayarınızda kurulu olmalıdır.

## Kimlik doğrulamadan önce sunucuyu kontrol edin

İlk bağlantıda istemci, SSH sunucu anahtarı parmak izini gösterip güvenip güvenmediğinizi sorar. Sunucu anahtarı sunucuyu, API anahtarı hesabınızı tanımlar. Üretim anahtarını burada, HTTPS üzerinden sunulan Yardım Merkezi’nde ve güvenlik teknik belgemizde yayımlıyoruz. Bu iki kaynak da SSH bağlantısından bağımsızdır.

| Sunucu ve bağlantı noktası | Anahtar türü | Parmak izi |
| --- | --- | --- |
| `sftp.dosya.dev`, bağlantı noktası `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Kabul etmeden önce istemcinizin gösterdiği parmak izini bu değerle karakter karakter karşılaştırın. OpenSSH parmak izini tam olarak bu `SHA256:` biçiminde gösterir. Bağlanmadan önce görmek için `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` komutunu çalıştırın. Tarama yalnızca ağınız üzerinden size ulaşan anahtarı alır; kimliği kanıtlayan, bu anahtarın yayımlanan değerle karşılaştırılmasıdır.

Parmak izi farklıysa bağlanmayın ve API anahtarınızı göndermeyin. Gördüğünüz parmak izini, zamanı ve bağlı olduğunuz ağı security@dosya.dev adresine e-postayla bildirin. Bu anahtarı değiştirirsek bunu Yardım Merkezi’nde ve güvenlik teknik belgesinde önceden duyururuz.

**REMOTE HOST IDENTIFICATION HAS CHANGED!** görünürse durun. Bilinen sunucu kayıtlarını değiştirmeden önce yeni parmak izini yayımlanan değerle karşılaştırın. Olağan çözüm olarak `StrictHostKeyChecking=no` ayarlamayın. Kayıtlı güven kaydı istemci parolasından bağımsızdır; API anahtarı yenilemek sunucu anahtarı uyuşmazlığını çözmez.

## Adımlar: gezinip aktarımı doğrulayın

1. Bağlanıp `pwd` ve `ls` kullanın. SFTP, `/` altında anahtar ve rolün erişebildiği çalışma alanlarını listeler. WebDAV’nin All/akıllı görünüm koleksiyonlarını sunmaz.
2. Örnekteki adı listelenenle değiştirerek `cd "My Workspace"` kullanın. Çalışma alanı kısa adı da çözümlenir. Gerçek dosya ve klasörleri görmek için yeniden `ls` kullanın.
3. Mevcut hedef klasöre girin veya izin varsa `mkdir "sftp-check"` ile geçici klasör oluşturun. SFTP kökünden çalışma alanı oluşturulamaz.
4. `put sample.txt sftp-check-20261014.txt` ile benzersiz adlı, boş olmayan yerel örnek yükleyin. Tamamlanmayı ve son kapatma yanıtını bekleyin. Ağ geçidi dosya kapanırken yüklemeyi kaydeder; ilerleme çubuğu %100’e bulutta tamamlanmadan ulaşabilir.
5. Aynı çalışma alanı/klasörde dosya.dev **Dosyalar** içinden adı ve boyutu doğrulayın. `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` ile indirin; baytlarını veya SHA-256 değerini özgünle karşılaştırın.
6. Kayıtlı konumu doğrulamak için yeniden bağlanıp listeleyin. Başka istemciden değişiklik kısa süre gecikebilir. Dizin önbelleği varsayılan 10 saniyedir; bulunamayan yollar yeniden kontrol edilir.

Salt okunur erişimi olanlar bunun yerine `get` ile bilinen uzak örneği doğrulayabilir. Olağan indirmeler bayt konumundan okuma yapabilir. 64 MiB ve üzerindeki büyük okumalar sınırlı aralık istekleri kullanır; ilk bayt süresi ve hız farklı olabilir. Karşılaştırma için sunucuda özet komutu veya kabuk oturumu yoktur. Özetleri yerel kaynağınızda ve indirilen kopyada hesaplayın.

## Beklenen sonuç

Çalışma alanı yolu istenen dosyaları listeler; tamamlanan örnek indirme özgünle eşleşir. Yüklenen örnek yalnızca buluta başarıyla kaydedildikten sonra dosya.dev Dosyalar’da olağan dosya olur. Herkese açık paylaşım bağlantısı değildir.

## Desteklenen işlemler ve sınırlar

Ağ geçidi listeleme/stat, `get`, `put`, `mkdir`, yeniden adlandırma/taşıma, `rm` ve `rmdir` işler. `chmod`/`chown` öznitelik istekleri, çalışma alanı izinleri değiştirilmeden kabul edilir. Sembolik bağlantılar ve SSH kabuk/exec desteklenmez. Kabuk arayan istemci yalnızca SFTP modunda devam etmelidir.

Dağıtılan sunucu ayarında yükleme sınırı **352 MiB (369.098.752 bayt)** olarak belirlenir. Kurulum daha düşük sınır ayarlayabilir; hata etkin MB değerini bildirir. Bu sınır planınızın toplam bulut depolama alanından bağımsızdır. Çalışma alanı boyut/uzantı ilkesi, kalan depolama alanı ve açık erişim bilgisi/rol kullanım sınırları daha küçük dosyayı reddedebilir. Ücretsiz ve ücretli hesaplar SFTP kullanabilir. Planın istek/eşzamanlılık sınırları bu protokole uygulanmaz; günlük dışarı veri aktarımı ve açık sınırlar yine uygulanır. Tek aktarımla başlayın; hizmet kısıtlama bildirirse istemci eşzamanlılığını azaltın.

SFTP yüklemeleri CLOSE gelene kadar oturumda arabelleğe alınır. Boş yüklemeler şu anda dosya oluşturmaz. Kesilen yükleme kalıcı biçimde sürdürülemez. **Yüklemede Resume, Append, `reput` veya `put -a` kullanmayın**. Mevcut sunucu, yazma için açarken eski başlangıç baytlarını yeniden yüklemez. Tüm dosyayı sıfır konumundan, tercihen yeni adla yeniden yükleyin.

Tam dosyayı mevcut adla yüklemek, mevcut dosya kimliğini dosya.dev’in sürümlü yükleme yoluna iletir. Güncel baytları değiştirebilir ve sürüm ekleyebilir. Sürüm geçmişi aksi ayarlanmadıysa varsayılan 10’dur; saklama/temizlemeye tabidir. Değiştirmeden önce bağımsız özgünleri koruyun. `rm` ve klasör silme bulut içeriğini etkiler; uygun öğeleri çöp kutusuna taşıyıp paylaşım bağlantılarını geçersiz kılar. Çöp kutusu süresi ücretsiz sahiplerde yedi, diğer planlarda 30 gündür. Kalıcı temizleme geri alınamaz. İçeriği geri yüklemek eski geçersiz paylaşım URL’sini etkinleştirmez.

## Ret nedenlerini belirleyin

| Mesaj veya durum | Yapılacak işlem |
| --- | --- |
| Parola doğrulaması yapılamıyor | Tam e-posta harflerini/API anahtarını, SFTP seçimini, çalışma alanı sabitlemesini, süreyi ve klasör/IP kısıtlarını kontrol edin. Tekrarlanan tahminler geçici IP yasağına yol açabilir. |
| **Rolünüz SFTP kullanmanıza izin vermiyor.** | Çalışma alanı erişimi isteyin. İstemci değiştirmek rol denetimini aşmaz. |
| **access to that workspace is not permitted for this credential** (SFTP durumu 3) | Üyeliği ve rolün SFTP iznini doğrulayın. |
| **no such file or directory** (durum 2) | Listelenen çalışma alanı adı ve yolu kontrol edin. Göremediğiniz kaynaklar yok görünebilir. |
| **the parent directory does not exist or is not writable by this credential** | Mevcut çalışma alanı/klasöre girip oluşturma/yükleme izinlerini doğrulayın. |
| **write past the 352 MB per-file limit** (veya başka etkin değer) | Ağ geçidi sınırını aşan dosyada web yükleyicisini veya uygun başka protokolü kullanın. Bayt konumlarını bölerek sınırı aşmayın. |
| **close failed: API 403 …** veya **close failed: API 429 (rate limited - back off and retry) …** | İzin/ilke ayrıntısını inceleyin veya bekleyin. Başarılı WRITE, CLOSE işleminin kaydedebileceğini kanıtlamaz. |
| **access to this workspace was revoked while the upload was in flight** | Son kaydetme reddedildi. Kısmi yazmayı sürdürmek yerine sahibe başvurun. |

SFTP, API 403’ü permission denied, 404’ü no-such-file, diğer hataları durum 4’e çevirir. İstemci yalnızca bu genel adları gösterebilir. Sunucu ayrıntıları 180 karakterle sınırlıdır; anahtara benzeyen sırlar gizlenir. Erişim bilgilerini açığa çıkarmadan işlem, hata ve zamanı kaydedin.

## Bağlantıyı kesip anahtarı geçersiz kılın

`bye` kullanın veya istemci bağlantısını kesin. Kayıtlı erişim bilgilerini ayrıca kaldırın. Erişim bitecekse özel anahtarı **Profil → API anahtarları** içinde geçersiz kılın. SFTP başarılı giriş ve rol izni önbelleklerinin her biri en fazla 60 saniye sürer. API yetkilendirmesinin ayrı önbellekleri vardır; 60 saniye toplam geçersiz kılma garantisi değildir. Geçersiz kılma tamamlanınca yeniden bağlanıp gereken işlemin reddedildiğini doğrulayın. Açık bağlantı, geçersiz anahtarın hâlâ işlem kaydedebildiğini kanıtlamaz. Erişim bilgisini geçersiz kılmak mevcut çalışma alanı dosyalarını silmez.

## İlgili kılavuzlar

- [Kesilen SFTP aktarımını kurtarın](/integrations/sftp-resume-transfer)
- [API anahtarı kurulumu ve kısıtlamaları](/developers/api-key)
