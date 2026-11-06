---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "tr",
  "revision": 1,
  "title": "FileZilla’yı SFTP ile dosya.dev’e bağlayın",
  "summary": "FileZilla’yı dosya.dev SFTP için 2222 bağlantı noktasına ayarlayın. API anahtarını parola olarak kullanın; SSH sunucu anahtarını doğrulayıp izinli çalışma alanını açın.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts ve apps/ftp-server/src/access.ts kaynakları yerelde incelendi. FileZilla veya üretim sunucusunun parmak izi sınanmadı.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "FileZilla SFTP bağlantısı",
    "SFTP istemci işlemleri",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "ddcf42bcf1892c577369542b0af4f4a87b6189c862df906aad38b2a35182a1ef"
}
---
FileZilla’da FTP veya FTPS değil, **SFTP - SSH File Transfer Protocol** kullanılmalıdır. dosya.dev `sftp.dosya.dev:2222` adresinde dinler. Kullanıcı adı API anahtarı sahibinin tam hesap e-postasıdır; parola alanına tam `dos_…` API anahtarı girilir. SSH açık anahtarıyla giriş veya etkileşimli kabuk yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Dört adım: FileZilla sitesini 2222 bağlantı noktasında oluşturun, SSH sunucu anahtarını kontrol edin. İzinli çalışma alanını açıp zararsız örnek aktarın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: FileZilla sitesini 2222 bağlantı noktasında oluşturun, SSH sunucu anahtarını kontrol edin. İzinli çalışma alanını açıp zararsız örnek aktarın. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Profil → API anahtarları → Yeni API anahtarı** içinde özel erişim bilgisi oluşturun. Göz atma ve indirme için **Salt okunur**, yükleme, yeniden adlandırma, taşıma veya silme için **Tam erişim** seçeneğini belirleyin. Protokol kısıtlamalarına **SFTP** ekleyin. Çalışma alanına sabitleme desteklenir; klasör kökleri ve izinli IP kısıtları anahtarı bu ağ geçidinde kullanılamaz yapar.

## Adımlar

1. FileZilla’da **File → Site Manager** bölümünü açın. **New site** seçeneğini belirleyip **Protocol** değerini **SFTP - SSH File Transfer Protocol** yapın.
2. **Host** için `sftp.dosya.dev`, **Port** için `2222` girin. Parola tabanlı giriş kullanın; **User** alanına anahtar sahibinin tam e-postasını yazın. API anahtarını site adına veya yorumlara koymayın.
3. Bağlanıp parolayı göndermeden SSH sunucu anahtarı istemini inceleyin. Sunucu adını, bağlantı noktasını, anahtar türünü ve parmak izini güvenilir dosya.dev desteği veya yönetici kanalından alınan değerle karşılaştırın.
4. Sunucu anahtarını yalnızca bu bağımsız karşılaştırma başarılıysa kabul edip saklayın. Ardından parola olarak tam API anahtarını girin. Bu kaynak kodu deposu onaylı üretim parmak izi yayımlamaz.
5. Uzak panelde `/` altında gösterilen çalışma alanlarından birini açıp bilinen klasörü listeleyin. Rolde `access_sftp` yoksa kimlik doğrulama başarılı olsa da çalışma alanı gizlenir veya reddedilir.
6. Bilinen zararsız dosyayı indirin veya anahtar ve rol izin veriyorsa benzersiz adlı, boş olmayan örnek yükleyin. Siteyi olağan kullanıma kaydetmeden dosya.dev **Dosyalar** içinde sonuç adını ve bayt boyutunu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="FileZilla’yı desteklenen istemci olarak adlandıran ve 2222 bağlantı noktasındaki komutu gösteren dosya.dev SFTP sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>FileZilla’yı desteklenen istemci olarak adlandıran ve 2222 bağlantı noktasındaki komutu gösteren dosya.dev SFTP sayfası. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

FileZilla kimlik doğrulama hatası bildirirse protokolün FTP değil SFTP olduğunu doğrulayın. E-posta harflerini ve tam anahtarı yeniden kontrol edin. Geçerlilik, etkin saatler, protokol seçimi, çalışma alanı sabitlemesi ve uyumsuz klasör/IP koşullarını inceleyin. Tek adresten bir dakikada beş ret, 15 dakikalık geçici yasak getirir. Yeniden denemeden profili düzeltin.

Liste açılıp yazma reddediliyorsa genellikle **Salt okunur**, yükleme izni olmayan rol, içerik kilidi veya ilke/kota reddi vardır. SFTP yüklemesi dosya CLOSE işleminde kaydedilir. Son kuyruk sonucu görünene kadar FileZilla’yı açık tutun.

## Beklenen sonuç

FileZilla özel API anahtarıyla kimlik doğrular. Uzak panel yalnızca mevcut üyeliğin ve rolün SFTP erişiminin izin verdiği çalışma alanlarını gösterir. Test aktarımı eşleşen baytlarla tamamlanır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [Kısıtlı anahtarla SFTP bağlantısı kurun](/integrations/sftp-restricted-key)
