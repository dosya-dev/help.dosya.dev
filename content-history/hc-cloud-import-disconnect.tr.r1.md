---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarma hesabının bağlantısını kesin",
  "summary": "Bağlı bulut hesabını kaldırmak belirteçleri siler, içe aktarmayı geri almaz. Önce etkin aktarım işlerini tamamlayın veya iptal edin.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts ve apps/api/migrations/0148_control_plane_fks_to_object_tables.sql kaynakları yerelde incelendi. “Buluttan içe aktarma hesabının bağlantısını kesin” akışı üretimde denenmedi; bu sürüm yayımlanmayı bekliyor. Dar kapsamlı kaynak düzeltmesi, 2026-10-23 tarihinde apps/api/src/pages/api/cloud/accounts/[id].ts ve apps/api/migrations/0148_control_plane_fks_to_object_tables.sql üzerinden kontrol edildi. Bağlı hesabın ve ilişkili iş/öğe kayıtlarının kaldırılması, başarılı bağlantı kesmenin son durumu olarak açıklandı. Mevcut tam makale inceleme tarihi ve görüntüler özgün kapsamını korur. Canlı işlem yapılmadı.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "Google Drive bağlantısını kesme",
    "OneDrive bağlantısını kesme",
    "Dropbox bağlantısını kesme",
    "bulut hesabını kaldırma",
    "içe aktarma erişimini geçersiz kılma",
    "bağlı hesaplar",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
**Bağlantıyı kes**, onay penceresi açmadan tek bağlı sağlayıcı kimliğini hemen kaldırır. İçe aktarma işleri bu hesaba bağlı olup onunla birlikte silindiği için önce etkin işi bitirin veya iptal edin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Bağlantı kesme için dört adım: E-postaya bağlı etkin aktarımı kontrol edin. İşi bitirin veya iptal edip son bildirimini bekleyin. Bağlantıyı kes’i bir kez seçin; denetim kapalıyken bekleyin. Başarı bildirimini ve hesap satırının kaybolduğunu doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, “Hesap e-postasına bağlı etkin aktarımı kontrol edin.” adımıyla başlar. “Hesabın bağlantısı kesildi bildirimini ve hesap satırının kaybolduğunu doğrulayın.” adımıyla biter. <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Dosyalar** ile sağlayıcı sayfasında kaldıracağınız e-postaya ait etkin içe aktarma kartı var mı kontrol edin.
2. İşin bitmesini bekleyin veya ilerleme kartından **İptal** seçeneğini belirleyip **İçe aktarma iptal edildi** bildirimini bekleyin.
3. **Ayarlar → Entegrasyonlar** bölümünü açın. Google Drive, OneDrive veya Dropbox grubunu bulup tam e-postayı doğrulayın.
4. Satırdaki **Bağlantıyı kes** seçeneğine bir kez basın. İstek sürerken denetim yükleme simgesi gösterir ve devre dışı kalır.
5. **Hesabın bağlantısı kesildi** ile **Hesap kaldırıldı.** başarı bildirimini ve satırın kaybolduğunu doğrulayın.
6. Önceden içe aktarılmış dosyayı açın. Sağlayıcıdaki dosya.dev uygulama iznini de kaldırmak istiyorsanız ayrıca onun güvenlik ayarlarına gidin.

Silme yapılamazsa dosya.dev **Bağlantı kesilemedi** ile API mesajını veya **Hesabın bağlantısı kesilemedi.** mesajını gösterir. Eski veya başkasına ait kimlikte sunucu **Account not found** döndürür. Bağlantı başarıyla kesildikten sonra tamamlanmış dosyalar olağan dosya.dev nesneleri olarak kalır. Bağlı hesap, ona ait içe aktarma iş satırları ve bitmemiş öğe kayıtları kaldırılır.

## Beklenen sonuç

Seçili sağlayıcı e-postası Ayarlar’dan ve sağlayıcı sayfasından çıkar. Mevcut kopyalar okunabilir kalır. Sonraki içe aktarma denemesinde hesap yeniden bağlanmalıdır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [İçe aktarmayı izleyin](/integrations/import-progress)
- [Google Drive’dan içe aktarın](/integrations/google-drive)
- [Etkin dosya.dev oturumlarını inceleyin](/account/sessions)
