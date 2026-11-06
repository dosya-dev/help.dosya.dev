---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "tr",
  "revision": 1,
  "title": "Eski WebDAV erişim bilgilerini temizleyin",
  "summary": "İstemcide veya işletim sisteminde kayıtlı eski WebDAV girişini kaldırın. Doğru e-posta ve API anahtarıyla güvenle yeniden bağlanın.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts ve apps/web/src/components/api-keys/api-keys-section.tsx yerel kaynakları incelendi. İşletim sistemi erişim bilgisi pencereleri ve üretim kimlik doğrulaması test edilmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/webdav/views.ts interpretPath ve apps/api/src/lib/webdav/methods/propfind.ts doğrulandı. Klasörle sınırlı bağlantı, sanal All olmadan izinli klasörü doğrudan açar. Bilinen öğe testi kök türüne göre ayrıldı. İlk tam inceleme tarihi korundu; üretimde sürücü bağlanmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "eski WebDAV erişim bilgilerini temizleme",
    "WebDAV bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Görünen bağlantıyı güncelleseniz de istemci eski parolayı gönderebilir. WebDAV, HTTP Basic doğrulaması kullanır. Kullanıcı adı büyük/küçük harften bağımsız API anahtarı sahibinin e-postası, parola ise geçerli tam `dos_…` anahtarı olmalıdır. Hesap parolası, maskeli ön ek, geçersiz kılınmış anahtar veya başka e-postanın anahtarı **401 Unauthorized** alır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="WebDAV Bağlantıyı kesme, yalnız eski dosya.dev girişini kaldırma, yeni anahtarı kontrol etme ve etiketli uç noktaya bağlanma haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>WebDAV bağlantısını kesin, yalnız eski dosya.dev girişini kaldırın. Yeni anahtarı kontrol edip etiketli uç noktaya yeniden bağlanın. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Silmeden mevcut uç noktayı **Entegrasyonlar → WebDAV** bölümünden kopyalayıp çalışma alanı kimliğini kaydedin. Sunucu genelindeki bilgiyi temizlemek aynı `api.dosya.dev` girişini bilerek kullanan diğer bağlantıları etkileyebilir. En dar eşleşen kaydı kaldırın; diğerlerini yeniden bağlamaya hazır olun.

## Adımlar

1. Aktarımları bitirin, bağlı sürücüden açılan dosyaları kapatıp bağlantıyı kesin veya sürücüyü çıkarın. Bağlantı kapanana kadar doğrulanmış oturum tutulabilir.
2. İstemcinin erişim bilgisi yöneticisini açın. macOS’ta Keychain Access, Windows’ta Credential Manager olabilir; bazı WebDAV uygulamaları parolayı kendi bağlantı profilinde tutar.
3. `api.dosya.dev`, uç nokta veya kayıtlı e-postayı arayın. Yalnız eski internet/ağ kaydını silin veya ilgili profilin parolasını temizleyin. İlgisiz tarayıcı/sistem girişlerini kaldırmayın.
4. **Profil → API anahtarları** bölümünde yeni anahtarın etkinliğini, **WebDAV** iznini, uç noktanın çalışma alanına erişimini ve girilecek e-postaya ait olduğunu doğrulayın. Eski gizli değerin tamamı yoksa özel yeni anahtar oluşturun.
5. Sayfadan kopyalanan etiketli URL ile bağlanın. Kullanıcı adına anahtar sahibinin e-postasını, parolaya tam API anahtarını girin. Normal hesap parolası isteyen istemi reddedin.
6. Klasörle sınırlı değilse **All** klasörünü açın; sınırlıysa kökte doğrudan açılan izinli klasörü kullanın. Bu ağaçta bilinen klasörü listeleyip zararsız dosya indirin. Yalnız anahtar kapsamı ve rol izin veriyorsa geçici yazma testi yapın. Böylece giriş başarısıyla sonraki izin reddini ayırırsınız.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Kayıtlı giriş temizlendikten sonra API anahtarı alma, etiketli URL ve göz atma aşamalarını gösteren WebDAV özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kayıtlı giriş temizlendikten sonra API anahtarı alma, etiketli URL ve göz atma aşamalarını gösteren WebDAV özeti. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Temizledikten sonraki 401 hâlâ Basic girdisine işaret eder: bozuk başlık, eksik `dos_` parolası, geçersiz/iptal edilmiş anahtar, yanlış sahip e-postası veya WordPress site anahtarı. 403’te giriş başarılıdır; protokol, saat/IP koşulu, çalışma alanı sınırı, üyelik veya rol reddetmiştir. Sunucuda doğrulama araması hatası yeniden parola istemi yerine 500 döndürür.

Eski API anahtarını dosya.dev’de geçersiz kılmak sonraki kullanımı durdurur; cihaz kopyalarını silmez. Yerel bilgiyi silmek de anahtarı başka yerde geçersiz kılmaz. Erişim tümüyle bitecekse ikisini de yapın.

## Beklenen sonuç

İstemci doğru e-posta/API anahtarı çiftini isteyip kaydeder. Doğru çalışma alanı açılır, bilinen okuma başarılıdır. Kalan ret gizli eski parola yerine WebDAV izin kapsamı, çalışma alanı, rol, koşul veya içerik kuralını gösterir.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [WebDAV kilit ve izin hatalarını giderin](/integrations/webdav-lock-permission-errors)
