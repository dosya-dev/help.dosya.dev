---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "tr",
  "revision": 1,
  "title": "İşe özel bir rclone bağlantısı oluşturun",
  "summary": "İşe özel rclone WebDAV bağlantısını protokol ve çalışma alanı kısıtlı anahtarla kurun. Kayıtlı gizli bilgiyi açığa çıkarmadan kökünü doğrulayın.",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/help/src/content/articles/rclone-copy.md, apps/web/src/pages/integrations/webdav.tsx, apps/api/src/lib/webdav/auth.ts ve apps/api/src/pages/webdav/[...path].ts kaynakları yerel olarak incelendi. “İşe özel bir rclone bağlantısı oluşturun” işleminin üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone işe özel bağlantı oluşturma",
    "rclone otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
Gözetimsiz her iş veya farklı güven düzeyi için ayrı WebDAV bağlantısı oluşturun. Açıklayıcı bağlantı adı ve protokol ve çalışma alanıyla sınırlı API anahtarı, geniş kapsamlı tek erişim bilgisini paylaşmadan gerçek hedefi incelemeyi sağlar.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="Özel anahtar oluşturma, WebDAV URL kopyalama, other sağlayıcısını kullanıcı ve gizli parolayla ayarlama, bağlantı kökünü listeleme adımları." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Özel anahtar oluşturma, WebDAV URL kopyalama, other sağlayıcısını kullanıcı ve gizli parolayla ayarlama, bağlantı kökünü listeleme adımları. <a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. dosya.dev üzerinde **Profil → API anahtarları** açıp makine ve iş adıyla bir anahtar oluşturun. İndirme için **Salt okunur**, yükleyen, taşıyan veya silen iş için **Tam erişim** seçin.
2. **Kısıtlamalar ve geçerlilik süresi** altında **WebDAV** izni verin, amaçlanan çalışma alanına sabitleyin ve anahtar yenileme planlanıyorsa geçerlilik süresi ekleyin. Tam anahtarı bir kez kaydedin.
3. Bu alanın **Entegrasyonlar → WebDAV** sayfasını açın. Bağlama yolu, kodlanmış karakterler ve sondaki eğik çizgiyle birlikte tam HTTPS adresini kopyalayın.
4. `rclone config` çalıştırıp **New remote** seçin, `dosya-archive` gibi benzersiz ad kullanın. `webdav`, sağlayıcı `other`, kopyalanan URL, anahtar sahibinin e-postasını seçin. API anahtarını gizli parola istemine girin.
5. **Bearer token** boş kalsın. İlk testte gelişmiş değişiklikleri reddedip bağlantıyı kaydedin. Tanılama bilgisi paylaşmadan önce `rclone config redacted dosya-archive` çalıştırın.
6. `rclone lsf dosya-archive:` çalıştırın. Normal kökte **All**, **Documents**, **Videos**, **Images**, **Shared** ve **Deleted** listelenir. Sabitlenmiş anahtar izinli klasörü doğrudan gösterir.

rclone ayarındaki gizlenmiş parola geri çözülebilir. Bu koruma şifreleme değildir. Ayar dosyasını yalnızca iş hesabına açın. Ham anahtarı günlük kayıtlarına veya komut satırı bağımsız değişkenlerine asla yapıştırmayın.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="“İşe özel bir rclone bağlantısı oluşturun” referansı: dosya.dev rclone genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>“İşe özel bir rclone bağlantısı oluşturun” için referans: dosya.dev rclone genel bakış sayfası. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Adlandırılan bağlantı yalnızca amaçlanan dosya.dev içeriğini listeler ve özel anahtarın sahibine ait e-postayı kullanır. Anahtar kapsamı, protokol seçimi, çalışma alanı/klasör sabitlemesi veya üyelik izinlerinin dışında hiçbir işlem yapamaz.

`401 Unauthorized` e-posta/anahtar çiftine, geçerlilik süresine veya geçersiz kılınmaya işaret eder. **This API key is not permitted to use WebDAV** ve **This role is not permitted to use WebDAV** ayrı engelleri belirtir. Sabitlenmiş bağlantıda **All** olmaması doğru olabilir.

## İlgili rehberler

- [dosya.dev ile rclone kullanın](/integrations/rclone)
- [rclone senkronizasyonunu önizleyin](/integrations/rclone-sync-dry-run)
