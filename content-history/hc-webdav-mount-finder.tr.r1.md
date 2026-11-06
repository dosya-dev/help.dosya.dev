---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "tr",
  "revision": 1,
  "title": "macOS Finder’da dosya.dev WebDAV sürücüsü bağlayın",
  "summary": "WebDAV URL’si, e-posta ve kısıtlı API anahtarıyla etkin çalışma alanını macOS Finder’a bağlayın; bağlantı hatalarını araştırın.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts ve WebDAV yöntem işleyicileri yerel olarak incelendi. Finder bağlantısı veya üretim erişim bilgisi kullanılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "Finder WebDAV sürücüsü bağlama",
    "macOS bulut depolama bağlama",
    "dosya.dev WebDAV URL’si",
    "kısıtlı WebDAV anahtarı"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Finder tek çalışma alanını ağ sürücüsü olarak bağlayabilir. **Entegrasyonlar → WebDAV** adresindeki kimlik, kodlanmış etiket ve son eğik çizgiyi kullanın. Kimlik çalışma alanını seçer; son ad yalnız etikettir. Çalışma alanını yeniden adlandırmak bağlantıyı bozmaz.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="WebDAV Çalışma alanı uç noktası, hesap e-postasıyla kullanıcı adı, parola olarak API anahtarı ve bağlı sürücüyü gösteren Finder akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Çalışma alanına özel HTTPS adresi ve HTTP Basic erişim bilgileriyle bağlanın. Finder’ın doğru dosya.dev ağacını gösterdiğini doğrulayın. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Çalışma alanı rolünüzde **WebDAV kullan** olmalıdır. Yoksa entegrasyon sayfası **Rolünüz WebDAV kullanmanıza izin vermiyor.** der ve erişim bilgilerinin reddedileceğini açıklar. Finder sorunlarını araştırmadan sahip veya yöneticiden rolü değiştirmesini isteyin.

**Profil → API anahtarları** içinde ayrı anahtar oluşturun. **Kısıtlamalar ve geçerlilik süresi → Nelere erişebilsin?** altında **Yalnızca seçtiklerim** ve **WebDAV** seçin. **Salt okunur** listeler/indirir. Finder yükleme, taşıma, yeniden adlandırma veya silme yapacaksa **Tam erişim** kullanın. Çalışma alanına sabitleyebilirsiniz. İsteğe bağlı kök klasör, üstünü/yanını ve `Documents`, `Videos`, `Images`, `Shared`, `Deleted` akıllı görünümlerini erişim dışında bırakır.

Gösterildiğinde kopyalayıp güvenle saklayın. Finder’da kullanıcı adı API anahtarı sahibinin e-postası; parola tam `dos_…` anahtarıdır.

## Adımlar

1. Bağlanacak çalışma alanında **Entegrasyonlar → WebDAV** bölümünü açın.
2. **Uç nokta ve kimlik bilgileri** altındaki `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/` biçimli adresi son eğik çizgiyle kopyalayın.
3. Finder’da **Git → Sunucuya Bağlan…** veya <kbd>Command</kbd>+<kbd>K</kbd> kullanın.
4. HTTPS adresini yapıştırıp **Bağlan** düğmesine basın.
5. Kayıtlı kullanıcı doğrulamasını seçin. **Ad** alanına API anahtarı sahibinin e-postasını, **Parola** alanına `dos_…` anahtarını girin.
6. Bağlanıp yeni sürücüyü açın. Bilinen klasörü kontrol edip küçük test dosyası indirin. Yazılabilir anahtarda geçici klasör oluşturup testten sonra kaldırın.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Çalışma alanı uç noktası ve macOS Finder yönergeleri görünen WebDAV entegrasyon sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Entegrasyon sayfası etkin çalışma alanının tam uç noktasını ve e-posta/API anahtarı doğrulamasını verir. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sorun giderme

- Tekrar parola istemi genelde Basic çiftinin reddidir. Kullanıcı adının sahip e-postası olduğunu, parolanın `dos_` ile başladığını, anahtarın etkin ve WebDAV’a izinli olduğunu doğrulayın. Bozuk/geçersiz çift `Unauthorized` döndürür.
- **This API key is pinned to a different workspace**, adres ve anahtarın farklı alanları belirttiğini söyler. Sabitli çalışma alanına geçip yeniden kopyalayın.
- **This role is not permitted to use WebDAV** rol iznidir; Finder ayarı erişim vermez.
- **This API key's anchor folder is no longer available**, klasörün çöpe taşındığını/kaldırıldığını belirtir. Geri yükleyin veya canlı köklü yeni anahtar oluşturun.
- Sınırlı anahtar REST/SFTP’de bilerek reddedilir; WebDAV/S3’te geçerlidir. Finder beklenen klasör yerine genel kökü gösteriyorsa durup **Çalışma alanı** ve **Klasör** alanlarını inceleyin.
- `Read only` anahtarı yazmayı reddeder. Sürücü görünse de oluşturma, adlandırma veya silme hata verebilir. Okuma testini geçirmek için kapsamı genişletmeyin.

Finder bağlantısını kesmek bulut verisini değiştirmez. Tam erişimle silmek dosya.dev içeriğini değiştirir; üyenin silme izinleri ve kilitlere tabidir.

## Beklenen sonuç

Finder URL’nin son etiketiyle adlanan sürücüyü gösterir; yalnız izinli çalışma alanını veya sınırlı ağacı listeler. Küçük okuma başarılıdır; yazma hem anahtar kapsamına hem rol iznine uyar.

## İlgili kılavuzlar

- [WebDAV bağlayın](/integrations/webdav)
- [Cyberduck kullanın](/integrations/webdav-cyberduck)
