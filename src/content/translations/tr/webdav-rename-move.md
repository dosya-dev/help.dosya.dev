---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "tr",
  "revision": 1,
  "title": "WebDAV ile dosyaları yeniden adlandırın ve taşıyın",
  "summary": "WebDAV’da tam erişim anahtarıyla dosyayı yeniden adlandırın veya taşıyın. Rol izinlerini doğrulayıp yanlışlıkla hedefin üzerine yazmayı önleyin.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts ve apps/api/src/pages/webdav/[...path].ts yerel kaynakları incelendi. Üretim kaynağı yeniden adlandırılmadı veya taşınmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/lib/webdav/methods/move.ts ve move.repo.unit.test.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/workspace-do/repo/files.ts ile apps/api/src/pages/api/files/[id]/index.ts geri yükleme yolu doğrulandı. MOVE üzerine yazması eski hedef dosyayı çöp kutusuna taşır, paylaşımları geçersiz kılar. Normal erişim ve canlı ad çakışması çözüldükten sonra kayıt kalıcı silmeden önce geri yüklenebilir. Bu, eski paylaşım bağlantılarını etkinleştirmez. Genel geri alınamaz konum iddiası bu ayrımla değiştirildi. İlk tam inceleme tarihi korundu; üretime yazılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV yeniden adlandırma ve taşıma",
    "WebDAV bağlı sürücü işlemleri",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV, ad veya klasör değişiminde ya da ikisinde tek MOVE kullanır. **Tam erişim** API anahtarı gerekir. Ad değişince çalışma alanı rolünün yeniden adlandırma, üst klasör değişince yükleme, mevcut hedefin üzerine yazılınca silme izni olmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Tam erişim kontrolü, boş hedef seçme, tek WebDAV MOVE ve kaynak/hedef klasörlerini doğrulama haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam erişimi doğrulayın, boş hedef seçin, tek WebDAV MOVE yapıp kaynak ve hedef klasörleri kontrol edin. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**All** veya sınırlı kökün gerçek ağacında işlem yapın. Normal bağlantının **Documents**, **Videos**, **Images**, **Shared**, **Deleted** görünümleri salt okunurdur; MOVE kaynağı/hedefi olamaz.

## Adımlar

1. Anahtarda **Tam erişim**, WebDAV ve doğru alan erişimini doğrulayın. Ad değişimine yeniden adlandırma, başka klasöre taşımaya yükleme izni gerekir.
2. Dosyalar’da kaynağı inceleyip kullanacağınız adın bulunmadığı bir hedef seçin. Önce kaynak/hedef klasörünü, adı, boyutu ve güncel sürümü kaydedin.
3. Hedef ve iki ağaçta dosya, üst klasör, Vault veya WordPress yedek kilidine bakın. Kilitli kaynak/kapalı hedef 423 verir; dosya.dev’den açılmalıdır.
4. İstemcide bir kez adlandırın veya sürükleyin; MOVE sonucunu bekleyin. Hedef aynı dosya.dev WebDAV kökeninde ve aynı çalışma alanı/kök içinde kalmalıdır.
5. Eski/yeni klasörleri yenileyin. Eski yol bulunmasın; hedefte doğru ad/boyutta tam bir öğe bulunsun.
6. Dosyalar’da hedefi doğrulayın. 409/412 gelirse yeniden taşımadan eşzamanlı durumu yenileyip uzlaştırın.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Bağlı sürücü ve işlemlerin başladığı göz atma aşamasını gösteren WebDAV sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Bağlı sürücü ve işlemlerin başladığı göz atma aşamasını gösteren WebDAV sayfası. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İstemci `Overwrite: F` göndermedikçe MOVE üzerine yazmaya izin verir. Mevcut hedef değiştirilirse dosya.dev onu çöp kutusuna taşır, paylaşım bağlantılarını geçersiz kılar ve 204 döndürür. Hedef dosyayı yükleyene göre rolün kendi dosyasını veya her dosyayı silme izni gerekir. Yeni hedef 201 verir. Eski hedef normal geri yükleme izinleriyle kalıcı silinene kadar kurtarılabilir. Önce asıl konumundaki canlı ad çakışmasını çözün. Geri yükleme eski paylaşım bağlantılarını oluşturmaz. Başka dosyayı yerinden edip paylaşımlarını iptal etmemek için boş ad seçin.

Farklı kaynak türleri birbirinin üzerine yazamaz. Geçersiz/eksik hedef 400/409, gizli kaynak 404 verir. Eşzamanlı çakışmada **Conflict: resource was modified concurrently, retry the move** döner.

## Beklenen sonuç

Tek MOVE dosyayı doğru ad/klasöre koyar; eski yol kaybolur. WebDAV ve Dosyalar eşleşir. Çöp kutusu/paylaşım bağlantısı etkileri açıkça amaçlanmadıkça mevcut hedef değiştirilmez.

## İlgili kılavuzlar

- [WebDAV ile bağlanın](/integrations/webdav)
- [dosya.dev’yi Cyberduck’a bağlayın](/integrations/webdav-cyberduck)
