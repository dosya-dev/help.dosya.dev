---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "tr",
  "revision": 2,
  "title": "dosya.dev SFTP bağlantı veya aktarım sorununu giderin",
  "summary": "SFTP sunucu anahtarı, parola, anahtar kısıtı, rol, yol, yükleme kapatma, boyut, kota, sıklık ve kesilen aktarım hatalarını çözün.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14 tarihinde şu kaynaklarla inceleme yapıldı: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/sftp.ban.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/finalize-session.ts. Canlı SFTP oturumu doğrulanmadı. Üretim sunucu anahtarı parmak izi (sftp.dosya.dev bağlantı noktası 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) 2026-12-11 tarihinde üretim ağ geçidine yapılan ssh-keyscan ile kontrol edildi ve ağ geçidindeki anahtar dosyasıyla eşleşiyor. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "dosya.dev SFTP kimlik doğrulama hatası",
    "SFTP izin reddi",
    "SFTP kapatma hatası",
    "SFTP sunucu anahtarı değişti"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Hatanın kimlik doğrulamadan önce mi, çalışma alanı listelenirken mi, bayt aktarımında mı, sunucu dosyayı kapatırken mi oluştuğunu belirleyin. dosya.dev SFTP yüklemesini **CLOSE** aşamasında kaydeder. İstemci çubuğunun %100 olması dosyanın buluta kabul edildiğini kanıtlamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="SSH sunucu doğrulaması ve parola girişinden çalışma alanı listesine, tek örnek aktarıma, CLOSE yanıtına ve bulut dosyasını doğrulamaya SFTP kurtarma sırası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dizin listesi giriş ve yol erişimini kanıtlar. Yüklenen örnek yalnızca CLOSE başarılı olduğunda ve indirilen bulut baytları eşleştiğinde tamamlanır. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

| Ayar | dosya.dev değeri |
| --- | --- |
| Protokol | SFTP / SSH File Transfer Protocol |
| Sunucu | `sftp.dosya.dev` |
| Bağlantı noktası | `2222` |
| Kullanıcı adı | API anahtarı sahibinin hesap e-postası; aynı harflerle |
| Kimlik doğrulama | Parola |
| Parola | Tam `dos_…` API anahtarı |
| Başlangıç dizini | `/` |

Ağ geçidi hesap parolasını, OAuth/MCP belirteçlerini, SSH açık anahtarını, FTP veya FTPS’yi kabul etmez. Etkileşimli kabuk sunmaz. OpenSSH’de büyük harfli `-P 2222` bağlantı noktasını seçer; küçük harfli `-p` farklı anlam taşır.

**Profil → API anahtarları** içinde özel anahtar oluşturun. **SFTP** izni olmalı; kısıtlıysa erişilebilir çalışma alanına sabitlenmelidir. Listeleme/indirme için **Salt okunur**, yazma gerekiyorsa **Tam erişim** kullanın. **Yalnızca yükleme** anahtarı, çoğu SFTP istemcisinin gerektirdiği listeleme işlemlerini yapamaz. Ağ geçidi klasöre bağlı anahtarları ve izinli IP kısıtlarını reddeder; bunun yerine çalışma alanına sabitleyin. Geçerlilik, etkin saatler ve açık kullanım kısıtları uygulanır.

## Sunucu kimliğini paroladan ayrı ele alın

İlk bağlantıda sunucu adını, bağlantı noktasını, anahtar türünü ve parmak izini yayımladığımız değerlerle karşılaştırın: `sftp.dosya.dev`, bağlantı noktası `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Kabul etmeden önce karakter karakter eşleştiğini doğrulayın. Farklıysa bağlanmayın, API anahtarını göndermeyin; gördüğünüz parmak izini, zamanı ve bağlı olduğunuz ağı security@dosya.dev adresine e-postayla bildirin.

İstemci **REMOTE HOST IDENTIFICATION HAS CHANGED!** bildirirse durun. `known_hosts` dosyasını değiştirmeden önce yeni parmak izini yayımlanan değerle karşılaştırın. Anahtar değişikliklerini Yardım Merkezi’nde ve güvenlik teknik belgesinde önceden duyururuz. API anahtarı değiştirmek sunucu anahtarı uyuşmazlığını çözmez. Sunucu anahtarı kontrolünü kapatmak uyarının sağladığı korumayı kaldırır.

## Kimlik doğrulama hatalarını düzeltin

Tam e-postayı, anahtarı, SFTP seçimini, çalışma alanı sabitlemesini ve süreyi kontrol edin. İzleme aralığında tek adresten beş yanlış parola, adresi 15 dakika yasaklayabilir. Tahminleri bırakın, erişim bilgisini düzeltin; tek yeniden denemeden önce yasağın dolmasını bekleyin.

Sunucu, kimlik doğrulamayan bağlantıyı varsayılan 30 saniyede kapatır. Geçici API doğrulama hatası yanlış parola sayılmaz. Sağlam anahtarı hemen yenilemek yerine istemci zamanını kaydedip bir kez yeniden deneyin.

SFTP başarılı giriş ve rol izni önbelleklerinin her biri en fazla 60 saniye sürer. API yetkilendirmesinin ayrı önbellekleri vardır; bu aralık toplam geçersiz kılma garantisi değildir. Anahtar geçersiz kılındıktan veya rol değiştikten sonra, geçersiz kılma tamamlanınca yeni bağlantı ve zararsız işlemle reddi doğrulayın. Açık kanal, sonraki işlemin hâlâ kaydedilebildiğini kanıtlamaz.

## Yol ve izin mesajlarını yorumlayın

- **Rolünüz SFTP kullanmanıza izin vermiyor.**, etkin çalışma alanı rolünde `access_sftp` olmadığını belirtir. Sahip veya yöneticiden rolü değiştirmesini isteyin.
- **access to that workspace is not permitted for this credential** (durum 3), üyelik, alan sabitlemesi veya rol erişiminin yolu kapsamadığını belirtir.
- **no such file or directory** (durum 2), listelenen adın yanlış yazıldığını veya kaynağın bu erişim bilgisinden gizlendiğini belirtebilir. `/` kökünden başlayıp dönen çalışma alanı adını veya kısa adını kullanın.
- **the parent directory does not exist or is not writable by this credential**, mevcut hedef ve oluşturma/yükleme izni gerektirir.
- **this server supports open for reading or writing, not append or read-write**, istemcinin desteklenmeyen ekleme/sürdürme modunu seçtiğini belirtir.

Kök, izinli çalışma alanlarını listeler; WebDAV **All** koleksiyonu yoktur. SFTP ile çalışma alanı oluşturulamaz. `chmod` ve `chown`, dosya.dev izinleri değişmeden kabul edilir. Sembolik bağlantılar desteklenmez.

## Yükleme tamamlanmasını inceleyin

Güncel dağıtımda SFTP dosyası başına sınır **352 MiB (369.098.752 bayt)** değeridir. Kurulum daha düşük etkin değer bildirebilir. Çalışma alanı dosya ilkesi, kalan depolama alanı, anahtar ve rol sınırları daha küçük dosyayı reddedebilir.

| Aktarım sonucu | Yapılacak işlem |
| --- | --- |
| **write past the 352 MB per-file limit** (veya gösterilen başka değer) | Tam dosya için uygun dosya.dev yükleme yöntemini kullanın. Başka konuma yazmak sınırı aşmaz. |
| **close failed: API 403 …** | Ekli izin/ilke nedenini okuyun. WRITE başarılı diye dosya buluta kaydedilmiş sayılmaz. |
| **close failed: API 429 (rate limited - back off and retry) …** | Paralel aktarımları durdurup bekleyin. İlgili kota veya eşzamanlı yer boşalınca tüm dosyayı yeniden deneyin. |
| **access to this workspace was revoked while the upload was in flight** | Yetkili üyeliği/rolü düzeltin veya başka izinli hedef seçin. Kısmi tanıtıcıyı sürdürmeyin. |
| Genel `SSH_FX_FAILURE` | İşlemi ve sınırlı sunucu mesajını kaydedin. API 403 permission denied, 404 no-such-file, diğerleri durum 4 olur. |

Yüklemeler SFTP oturumunda arabelleğe alınır; kapatmada kaydedilir. Boş yükleme şu anda dosya oluşturmaz. Kesilen yazma sunucuda kalıcı sürdürme sağlamaz. **Resume**, **Append**, `reput` veya `put -a` kullanmayın. Yeniden açma eski başlangıcı yüklemediği için sıfır konumundan, tercihen yeni test adıyla başlayın.

Mevcut yolu değiştirmek dosya.dev dosya sürümü ekleyip güncel baytlarını değiştirebilir. `rm` ve klasör silme, uygun içeriği çöp kutusuna taşır ve ilgili paylaşım bağlantılarını geçersiz kılar. Çöp kutusu süresi ücretsiz sahipte yedi, diğer planlarda 30 gündür. Kalıcı temizleme geri alınamaz.

## Beklenen sonuç

1. Bağlanıp `/` kökünde `pwd` ve `ls` çalıştırın.
2. Sunucunun döndürdüğü çalışma alanı adına girip mevcut klasörü listeleyin.
3. Bilinen zararsız dosyayı indirin; baytlarını yerelde karşılaştırın.
4. İzin varsa boş olmayan, benzersiz adlı örnek yükleyip son kapatma sonucunu bekleyin.
5. dosya.dev **Dosyalar** bölümünü yenileyin. Adı ve boyutu karşılaştırın; bulut kopyasını indirip SHA-256 özetini doğrulayın.

Başka protokolden yapılan dizin değişiklikleri, ayarlı dizin önbelleğinin süresi dolana kadar gecikebilir. Varsayılan 10 saniyedir. Eski görünüm bildirmeden ilgili aralığı bekleyip yeniden listeleyin.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="SFTP iznini, çalışma alanı sabitlemesini, kapsamı, süreyi ve uyumsuz klasör/IP kısıtlarını kontrol etmeye yarayan dosya.dev API anahtarı penceresi." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>SFTP parolası olarak kullanılan tam anahtarı inceleyin. Geçerli sır, izin kapsamı veya erişim sınırları nedeniyle yine reddedilebilir. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Destek için istemci/sürüm, sunucu ve bağlantı noktası, işlem, özel adları gizlenmiş çalışma alanı/yol, durum/mesaj, boyut, zaman ve saat dilimini ekleyin. Hatanın girişte mi, WRITE’ta mı, CLOSE’ta mı olduğunu belirtin. API anahtarını, parola istemi içeriğini veya özel dosya baytlarını asla eklemeyin.

## İlgili kılavuzlar

- [SFTP bağlantısı kurun](/integrations/sftp-connect)
- [Anahtarı geçersiz kılın](/developers/revoke-api-key)
