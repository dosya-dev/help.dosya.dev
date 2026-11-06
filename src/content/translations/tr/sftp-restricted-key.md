---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "tr",
  "revision": 1,
  "title": "Kısıtlı anahtarla SFTP bağlantısı kurun",
  "summary": "Yalnızca SFTP’ye açık dosya.dev API anahtarı oluşturun. Hesap e-postanızla 2222 bağlantı noktasından bağlanıp hangi kısıtların doğrulamayı engellediğini öğrenin.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts ve apps/ftp-server/src/sftp.ts kaynakları yerelde incelendi. Canlı SFTP girişi denenmedi. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts ve apps/api/src/lib/kv-cache.ts üzerinden kontrol edildi. SFTP önbellek süreleri ayrı API yetkilendirme önbelleğinin yayılmasından ayrıldı; uygulanabildiği yerde ayarlanabilir liste gecikmesi ve sürüm değiştirme açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "kısıtlı SFTP anahtarı",
    "yalnızca SFTP API anahtarı",
    "sftp.dosya.dev 2222 bağlantı noktası",
    "güvenli bulut depolama aktarımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
dosya.dev SFTP, API anahtarıyla parola doğrulaması kullanır. SSH özel anahtarı kullanmaz. Kullanıcı adı hesap e-postanızdır; parola istemine tam `dos_…` API anahtarı girilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Protokol kısıtı, isteğe bağlı çalışma alanı sabitlemesi, e-postayla giriş, 2222 bağlantı noktası ve izinli listelemeyle yalnızca SFTP anahtarı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erişim bilgisini SFTP’ye kısıtlayın. Uyumsuz klasör ve IP kısıtlarını kapalı tutun; amaçlanan çalışma alanının listelenebildiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Uyumlu kısıt kümesi oluşturun

**Profil → API anahtarları** içinde özel anahtar oluşturup **Kısıtlamalar ve geçerlilik süresi** bölümünü açın:

1. **Nelere erişebilsin? → Protokoller** altında **Yalnızca seçtiklerim** seçeneğini belirleyip yalnızca **SFTP** seçeneğini işaretleyin. Form, seçilmeyen her protokolün anahtarı reddedeceğini açıklar.
2. Gerekiyorsa **Çalışma alanı** ile anahtarı tek alana sabitleyin. Bu SFTP’de desteklenir; diğer çalışma alanlarına erişimi engeller.
3. **Klasör** kökü seçmeyin. Klasöre bağlı erişim bilgileri yalnızca WebDAV ve S3 ağ geçidinde çalışır; SFTP bilerek reddeder.
4. **İzin verilen IP aralıkları** boş kalsın. SFTP sunucusu sizin adınıza API’ye bağlanıp adresinizi sunamadığından form **Bu anahtarla SFTP kullanılamaz.** diye uyarır.
5. **Etkin saatler:** isteğe bağlı haftalık aralık erişim bilgisine uygulanır. Aralık dışındaki doğrulama veya işlemlerin reddedilmesini bekleyin.
6. Listeleme ve indirme için **Salt okunur** seçin. **Tam erişim** yalnızca yükleme, klasör oluşturma, adlandırma, taşıma veya silme gereken istemcide kullanılır. Çalışma alanı rolü bu işlemleri yine reddedebilir.

Görünen her çalışma alanında rolünüz `access_sftp` izni vermelidir. Etkin alan reddediyorsa entegrasyon sayfası **Rolünüz SFTP kullanmanıza izin vermiyor.** mesajını gösterir. Rolü sahip veya yönetici değiştirmelidir; başka anahtar o izni aşamaz.

## Adımlar

1. Terminalden belgelenen `sftp` bağlantısını başlatın:

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Parola isteminde `dos_…` API anahtarını girin. Kabuk geçmişi ve süreç çıktısında açığa çıkabileceği için komut satırına koymayın.
3. `sftp>` isteminde, anahtarın ve üyeliklerinizin izin verdiği kökleri görmek için `ls` çalıştırın.
4. Sabitlenen veya amaçlanan çalışma alanına girip bilinen yolu listeleyin. `get` ile zararsız test dosyası indirin.
5. Anahtar tam erişimliyse ve yazma gerekiyorsa `put` ile geçici küçük dosya yükleyin. dosya.dev Dosyalar’da doğrulayıp onaylı yoldan test dosyasını kaldırın.

Kayıtlı OpenSSH kısayolu için şunu kullanın:

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Sonra `sftp dosya` çalıştırıp API anahtarını etkileşimli girin.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="sftp.dosya.dev sunucusu, 2222 bağlantı noktası, e-posta kullanıcı adı ve API anahtarı parola alanlarıyla dosya.dev SFTP genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>SFTP entegrasyon değerlerini aynen kullanın: sunucu `sftp.dosya.dev`, bağlantı noktası `2222`, kullanıcı adı olarak anahtar sahibinin e-postası ve parola olarak tam API anahtarı. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sorun giderme

- Hemen parola reddi; geçersiz/sonlandırılmış anahtarı, sahip e-postasıyla eşleşmeyen giriş adını, kapalı SFTP protokolünü, klasör kökünü, IP kısıtını veya etkin olmayan aralığı belirtebilir.
- Tek adresten **1 dakika** içinde beş ret, **15 dakikalık** geçici IP yasağı başlatır. Tahminleri tekrarlamak yerine erişim bilgisini düzeltin.
- Giriş başarılı ama çalışma alanı yolu reddediliyorsa alan, anahtar sabitlemesinin veya üyelik sınırınızın dışındadır ya da rolün SFTP izni yoktur.
- Salt okunur anahtar bağlanıp indirebilir; yazamaz. **Tam erişim** vermek çalışma alanının yükleme/silme izinlerini veya içerik kilitlerini yine aşmaz.
- dosya.dev yalnızca SFTP alt sistemini sunar. Kabuk ve uzaktan exec kanalları reddedilir; `ssh host command` gibi komutlar desteklenen bağlantı testi değildir.
- SFTP başarılı girişleri en fazla **60 saniye** önbelleğe alır. API yetkilendirmesinin ayrı önbellekleri vardır. Bu toplam geçersiz kılma sınırı değildir. Geçersiz kılma tamamlanınca yeni bağlantı ve zararsız işlemle reddi doğrulayın. Mevcut işlemler de hassas noktalarda alan erişimini yeniden kontrol eder.

API anahtarının geçersiz kılınması veya süresinin dolması gelecekteki erişimi durdurur; aktarılmış dosyaları silmez. İzinli tam erişimli oturumdan silmek gerçek bulut veri değişikliğidir. Mümkünse ilgili dosya.dev saklama yoluyla kurtarılmalıdır.

## Beklenen sonuç

İstemci `sftp.dosya.dev:2222` adresinde kimlik doğrular. Yalnızca anahtar sabitlemesinin ve üyenin mevcut erişiminin izin verdiği çalışma alanlarını listeler. Yalnızca API anahtarı izin kapsamı ve çalışma alanı rolünün birlikte izin verdiği işlemleri yapar.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [Protokol erişimini kısıtlayın](/developers/api-key-protocols)
