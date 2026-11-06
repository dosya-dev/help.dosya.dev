---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "tr",
  "revision": 1,
  "title": "SFTP kimlik doğrulama hatasını çözün",
  "summary": "SFTP parola hatasında tam e-postayı, API anahtarı kısıtlarını, geçici IP yasaklarını ve yalnızca parola gerektiren doğrulama yöntemini kontrol edin.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts ve apps/ftp-server/src/config.ts kaynakları yerelde incelendi. Üretimde kimlik doğrulama denenmedi.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP kimlik doğrulama hatasını çözme",
    "SFTP bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
dosya.dev SFTP yalnızca parola doğrulamasını kabul eder. Kullanıcı adı, API anahtarı sahibinin e-postasına tam eşit; parola `dos_` ile başlayan tam değer olmalıdır. Hesap parolası, SSH özel anahtarı, açık anahtar yöntemi, çalışma alanı adı veya başka üyenin e-postası reddedilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Dört adım: SFTP parola doğrulamasını kontrol edin, anahtar sahibinin tam e-postasını eşleştirin. Uyumsuz kısıtları kaldırıp 15 dakikalık yasağın dolmasını bekleyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: SFTP parola doğrulamasını kontrol edin, anahtar sahibinin tam e-postasını eşleştirin. Uyumsuz kısıtları kaldırıp 15 dakikalık yasağın dolmasını bekleyin. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Giriş hatasını daha sonraki yol reddinden ayırın. Kimlik doğrulama başarılı olsa da rolün SFTP erişimi olmadığı için bir çalışma alanı gizli kalabilir veya **Permission denied** döndürebilir. İstemci değiştirmek çalışma alanı denetimini aşamaz.

## Adımlar

1. Profilde `sftp.dosya.dev` sunucusu, `2222` bağlantı noktası, SFTP ve parola doğrulaması kullanıldığını doğrulayın. Yalnızca SSH açık anahtarı ayarı olmamalı. 22 bağlantı noktası veya FTP bu hizmetin dışındadır.
2. **Profil → API anahtarları** içinde anahtarı adı veya görünen önekiyle eşleştirin. Süresinin dolmadığını ve geçersiz kılınmadığını doğrulayın. Sahip e-postasını dosya.dev’in o anahtar için döndürdüğü harflerle tam aynı yazın.
3. Anahtarın kısıtlama ayrıntılarını açın. **Protokoller**, SFTP içermelidir. **Klasör** kökü veya dolu **İzin verilen IP aralıkları** anahtarı uyumsuz yapar. Çalışma alanı sabitlemesi, kullanacağınız alanı belirtmelidir.
4. Etkin saatleri ve kullanım koşullarını kontrol edin. Sırrın sonradan gösterilen maskeli önek değil, bir kez gösterilen tam `dos_…` değeri olduğunu doğrulayın. Anahtarı terminal bağımsız değişkenine veya sorun günlüğüne asla yazmayın.
5. Birkaç hatadan sonra tahminleri bırakın. Tek adresten bir dakikada beş ret, 15 dakikalık yasak başlatır. Profili düzelttikten sonra tüm aralığın dolmasını bekleyin.
6. Bir kez yeniden bağlanın. Giriş başarılıysa `ls` çalıştırıp çalışma alanına girin. Yine hata verirse zamanı ve istemcinin zaman aşımı mı parola reddi mi bildirdiğini kaydedin. Tahminleri sürdürmek yerine özel anahtarı geçersiz kılıp yeniden oluşturun.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="API anahtarı al aşaması ve ardından 2222 bağlantı noktasında e-postayla bağlantı komutunu gösteren dosya.dev SFTP sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>API anahtarı al aşaması ve ardından 2222 bağlantı noktasında e-postayla sunucuya bağlanma komutunu gösteren dosya.dev SFTP sayfası. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Sunucu, 30 saniyede bitmeyen kimlik doğrulama denemelerini kapatır. Arka uç zaman aşımı veya 5xx oturumu yine reddedebilir. Ancak bu erişilebilirlik hataları yanlış erişim bilgisi tahmini sayılmaz; sonraki deneme çalışabilir. API 401 ve uyumsuz anahtar 403 yanıtları adres yasağı için sayılır.

Giriş sonrası **access to that workspace is not permitted for this credential**, üyelik veya `access_sftp` kontrolünün geçmediğini belirtir. İlgisiz API anahtarını genişletmek yerine sahip veya yöneticiden rolü düzeltmesini isteyin.

## Beklenen sonuç

Tek düzeltilmiş bağlantı tam e-posta ve API anahtarıyla kimlik doğrular; ardından anahtar ve rolün izin verdiği çalışma alanlarını listeler. Doğrulama hâlâ yapılamıyorsa kanıtlar sırrı açığa çıkarmadan erişim bilgisi reddini, geçici yasağı ve hizmet zaman aşımını ayırır.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
