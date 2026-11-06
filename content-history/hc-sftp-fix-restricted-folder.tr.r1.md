---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "tr",
  "revision": 1,
  "title": "Kısıtlı klasöre SFTP erişimini düzeltin",
  "summary": "SFTP yol kısıtını belirleyin. Çalışma alanına sabitlemeyi desteklenmeyen klasör kökünden ayırıp anahtarı yeniden genişletmeden erişimi düzeltin.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts ve apps/ftp-server/src/vfs.ts kaynakları yerelde incelendi. Üretim kısıtlaması değiştirilmedi.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "kısıtlı klasöre SFTP erişimini düzeltme",
    "SFTP bağlantı güvenilirliği ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
SFTP, dosya.dev’in klasöre bağlı erişim bilgilerini desteklemez. Ağ geçidi klasör sınırını uygulayamadığı için tek klasöre sabit anahtar kimlik doğrulamada bilerek reddedilir. SFTP; çalışma alanı sabitlemesine, mevcut üyeliğe, rolün `access_sftp` kararına ve olağan dosya izinlerine uyabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Dört adım: Anahtar kısıtlarını inceleyin, uyumsuz klasör kökünü belirleyin. Çalışma alanına sabit SFTP anahtarı oluşturup amaçlanan yolu deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört adım: Anahtar kısıtlarını inceleyin, uyumsuz klasör kökünü belirleyin. Çalışma alanına sabit SFTP anahtarı oluşturup amaçlanan yolunu deneyin. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Bu ayrım tehlikeli çözümü önler: giriş başarılı olsun diye tüm kısıtları kaldırmak, işin gerektirdiğinden fazla çalışma alanı açar. Erişim bilgisinin yalnızca uyumsuz kısmını değiştirin. SFTP seçimini, geçerliliği, etkin saatleri, izin kapsamını ve çalışma alanı erişimini olabildiğince dar tutun.

## Adımlar

1. **Profil → API anahtarları** bölümünü açın. Hata veren istemcinin erişim bilgisini bulup ayarlarını genişletin. Sırrı açığa çıkarmadan **İzin**, **Protokoller**, **Erişim**, süre, etkin saatler ve anahtar önekini kaydedin.
2. **Erişim** klasör belirtiyorsa o anahtarla SFTP denemeyi bırakın. Oluşturma formu, klasör sınırlı anahtarın WebDAV veya S3 ağ geçidinde çalıştığını belirtir. SFTP, kök kısıtlamasını sessizce yok saymak yerine anahtarı reddeder.
3. Aynı istemci için yeni anahtar oluşturun. **SFTP** ekleyin; gereken **Çalışma alanı** seçeneğine sabitleyin. **Klasör** ayarlamayın; ağ geçidi özgün adresi iletemediği için **İzin verilen IP aralıkları** boş kalsın.
4. Listeleme/indirme için **Salt okunur**, yazma için **Tam erişim** seçeneğini belirleyin. Bir kez gösterilen sırrı saklayın. O çalışma alanındaki rolün SFTP’ye ve amaçlanan dosya işlemine izin verdiğini doğrulayın.
5. `sftp.dosya.dev`, `2222` bağlantı noktası ve tam hesap e-postasını koruyarak istemcinin parolasını değiştirin. `/` kökünde bağlanın. Sunucu klasör kökü değil, izinli çalışma alanı köklerini listeler.
6. Sabitlenen çalışma alanına girip hedef klasörü listeleyin. Bilinen bir dosyayı okumayı veya geçici, boş olmayan bir dosya yazmayı deneyin. Başarıdan sonra uyumsuz eski anahtarı geçersiz kılın; WebDAV veya S3 ile yeniden kullanılamasın.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Uyumsuz anahtar sonrası kullanılan API anahtarı al ve 2222 bağlantı noktasına bağlan aşamalarıyla dosya.dev SFTP özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Uyumsuz erişim bilgisini değiştirdikten sonra kullanılan API anahtarı al ve 2222 bağlantı noktasına bağlan aşamalarıyla dosya.dev SFTP genel görünümü. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Çalışma alanı yolunda **Permission denied**, rolün veya anahtarın o alanı kullanamadığını gösterir. **No such file or directory**, verilen parçanın görünür ağaçta olmadığını belirtir. Çalışma alanı adları ve kısa adları büyük/küçük harfe duyarlıdır. Başka yerde taşınan veya adlandırılan klasör, doğru anahtara rağmen eski istemci yer imini geçersiz yapabilir.

Başarılı değiştirme erişimi tek alt klasöre değil, seçili çalışma alanına daraltır. Kesin klasör sınırı gerekiyorsa SFTP’nin bunu sağladığını iddia etmek yerine klasör köküyle WebDAV kullanın.

## Beklenen sonuç

Yeni anahtar SFTP ile kimlik doğrular. `/`, yalnızca izinli çalışma alanlarını gösterir. İstenen yol o alanda çalışır. SFTP erişim bilgisinde desteklenmeyen klasör kökü veya izinli IP listesi kalmaz.

## İlgili kılavuzlar

- [SFTP istemcisi bağlayın](/integrations/sftp-connect)
- [SFTP sorunlarını giderin](/troubleshooting/sftp)
