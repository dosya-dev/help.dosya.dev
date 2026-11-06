---
{
  "articleId": "hc-extension-permissions",
  "locale": "tr",
  "revision": 1,
  "title": "Save to dosya tarayıcı izinlerini anlayın",
  "summary": "Erişime karar vermeden önce uzantının hesap erişimini, yerleşik tarayıcı izinlerini ve siteye özgü görsel istemini inceleyin.",
  "category": "extension",
  "articleSlug": "extension-permissions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/extension/wxt.config.ts, src/lib/manifest-hooks.ts, permissions.ts, popup/components/PermissionBanner.tsx ve apps/web/src/pages/connect/extension.tsx üzerinden kurulum izinleri, isteğe bağlı kaynak erişimi ve onay sınırları doğrulandı. Yalnızca yerel kaynak kodu kanıtı kullanıldı. Üretim isteği yapılmadı. 2026-10-23 dar kaynak kontrolü: apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, gösterilen patterns dizisinin tamamını apps/extension/src/lib/permissions.ts requestOrigins işlevine iletir. Allow görünen tüm kaynakları birlikte ister. Not now kayıtlı listenin tamamını kaldırır. Üretimde izin isteği yapılmadı. 2026-10-23 dar görsel kontrolü: mevcut extension-permissions-workflow-map-2026-10-14.webp incelendi. Yalnızca alternatif metni ve açıklaması gerçek dört panele uyarlandı: uzantı yöneticisi, site erişimi, özellik eşleşmesi ve kayıtlı sonuç. Görsel değiştirilmedi.",
  "related": [
    "hc-extension-connect",
    "hc-extension-page-permission-denied",
    "hc-sessions"
  ],
  "keywords": [
    "Save to dosya izinleri",
    "tarayıcı uzantısı site erişimi",
    "activeTab izni",
    "isteğe bağlı sunucu izni",
    "uzantı gizliliği"
  ],
  "sourceRevision": 8,
  "sourceHash": "18ccde29c00dbf690f52f6256c3d91d535108e3e7677211d49c60ae3de5329fb"
}
---
Save to dosya üç ayrı erişim kullanır: uzantının gerektirdiği tarayıcı yetenekleri, dosya.dev hesap onayı ve site kaydetmeyi engelleyince görsel sunucusuna isteğe bağlı erişim. Bunları ayrı inceleyin. Bir onay diğer ikisini sessizce vermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" alt="Dört panel: uzantı yöneticisini açma, etkinleştirmeden site erişimi ve izinleri inceleme, izinleri yakalama özellikleriyle eşleştirme, kayıtlı ayarları yeniden açıp doğrulama." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tarayıcı uzantı yöneticisini açın. Etkinleştirmeden önce site erişimi ve istenen izinleri inceleyin. İzinleri kullanacağınız yakalama özellikleriyle eşleştirin. Kayıtlı sonucu doğrulamak için görünümü yeniden açın. <a class="workflow-map-full" href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-permissions-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Yayımlanan uzantının tarayıcı yetenekleri

Uzantı bildirimi belirli ürün işlevleri için şu yetenekleri ister:

| Tarayıcı izni | Save to dosya kullanım amacı |
| --- | --- |
| **activeTab** ve **scripting** | Etkin sekmede uzantıyı çağırdıktan sonra seçili bölümü okumak veya görünür alanı yakalamak. |
| **contextMenus** | Görsel, seçili metin veya görünür ekran görüntüsü kaydetme komutları eklemek. |
| **storage** ve **unlimitedStorage** | Yetkilendirmeyi, hedef tercihlerini, yakalanan baytları ve yeniden deneme kuyruğunu tarayıcıda tutmak. |
| **identity** | Tarayıcı API destekliyorsa güvenli dosya.dev yetkilendirme dönüşünü tamamlamak. |
| **notifications** | Uzantı bildirimleri sunan platformlarda tamamlanan kayıtları ve hataları bildirmek. |
| **alarms** | Kuyruktaki yüklemeleri dakikada bir kontrol etmek ve saatlik temizlik yapmak. |
| **offscreen** | Chromium yüklemelerinin pencere dışında sürmesini sağlamak. Firefox doğrudan arka planda, Safari desteklediği yedek yolla yükler. |

Gerekli ağ kaynakları `https://api.dosya.dev/*` ve `https://app.dosya.dev/*` adresleridir. Mağaza paketi kurulum sunucu izinlerinden tüm sitelere erişimi kaldırır. Diğer `http` veya `https` kaynaklarına erişim isteğe bağlıdır. Görsel başka türlü alınamadığında yalnızca etkilenen sunucu için istenir.

Firefox derlemeleri Firefox 140 veya üstünü gerektirir. Mağaza açıklaması kimlik doğrulama bilgisi ve web içeriğini belirtir. Çünkü uzantı oturum belirtecini tutar ve yalnızca kaydetmek için seçtiğiniz sayfa içeriğini yükler.

## Hesap onayı neye izin verir?

**Sign in with dosya**, **Save to dosya uzantısını bağla:** ve tarayıcı adını içeren hesap sayfasını açar. **İzin ver** düğmesi şu yetkilere sahip tarayıcı uzantısı oturumu oluşturur:

- erişebildiğiniz klasörlere dosya kaydetmek;
- çalışma alanı rolünüz izin veriyorsa klasör oluşturmak;
- uzantının kaydettiği dosyaya paylaşım bağlantısı oluşturmak.

Kısıtlı bağlantı dosya silemez, yeniden adlandıramaz veya taşıyamaz. Hesap ayarlarını, ekip üyeliğini veya faturalandırmayı yönetemez. Kurulum artık bağlanmamalıysa **Profil → Oturumlar** üzerinden tarayıcı oturumunu sonlandırın.

## Siteye özgü istem ne zaman görünür?

Seçili metin ve görünür ekran görüntüsü, tıklama veya kısayolunuzun oluşturduğu etkin sekme iznine dayanır. Her siteye sürekli erişim gerektirmez.

Görsel, onu gösteren sayfadan farklı kaynakta olabilir. Hem arka plan isteği hem güncel sayfa yedek yolu engellenirse başarısız satır tutulur. Pencere, kayıtlı tüm engellenen görsel sunucularını virgülle ayırarak şu mesajda listeler:

İstem:

> A site blocked saving an image. Allow dosya to read images from [hosts]?

**Allow** seçeneğini seçmeden önce görünen her sunucuyu inceleyin. İşlem, gösterilen tüm HTTP(S) kaynak kalıplarını tek tarayıcı izin isteğiyle birlikte ister. Ardından görsel kaynağı onaylı listeyle eşleşen engellenmiş satırları otomatik yeniden dener. **Not now** tüm kayıtlı listeyi kapatır. Satırları bilerek yeniden denemek için başarısız bırakır. Gösterilen kaynaklara erişim ilgisiz alan adlarına izin vermez.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ekran görüntüsü ve seçim düğmeleri etkin sekme erişimini kullanır. Bağlı uzantı penceresinde görsel kaydetme sağ tık ipucuyla başlar." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>İki pencere işlemi bilerek etkinleştirdiğiniz sekmede çalışır. Görsel komutu ayrıdır ve dar kapsamlı sunucu isteği tetikleyebilir. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar: güncel erişimi inceleyin

1. Tarayıcının uzantı yönetim sayfasında **Save to dosya** seçeneğini seçin.
2. İzinler veya site erişimini inceleyin. Tarayıcı metinleri farklıdır. Ancak elle izin verilen her site tanıdığınız görsel sunucusuna karşılık gelmelidir.
3. İki gerekli dosya.dev hizmet kaynağını isteğe bağlı site kaynaklarıyla karşılaştırın.
4. dosya.dev içinde **Profil → Oturumlar** bölümünü açın. Uzantı oturumunun bu tarayıcı kurulumuna ait olduğunu doğrulayın.

Artık gerekmiyorsa isteğe bağlı sitenin erişimini kaldırın. O sunucudan sonraki görsel yine başarısız olup yeni **Allow** seçimi sunabilir. İki dosya.dev hizmet kaynağını kaldırmak oturum açmayı ve yüklemeleri engeller. Tarayıcı yeniden izin verene kadar bağlantı kurulamaz.

## Beklenen sonuç

Tarayıcı dosya.dev uygulama ve API kaynaklarına erişimi tutar. Diğer izinli kaynakların bilinen görsel kaydetme amacı vardır. Hesap oturumu kaydetme, klasör oluşturma ve tek dosya paylaşımıyla sınırlı kalır.

## İzin hatalarını giderme

**Pencerede dosya needs permission to reach api.dosya.dev to save files yazıyor.** İki resmî dosya.dev kaynağı için tarayıcı istemini kabul edin. Ardından tekrar **Sign in with dosya** seçeneğini seçin.

**Yakalama This page cannot be captured bildiriyor.** Normal web sekmesi kullanın. Tarayıcı ayarları, uzantı mağazası sayfaları, dahili URL adresleri ve bazı kilitli belgeler uzantı betiği veya görünür sekme yakalamasına izin vermez.

**Allow sonrası görsel bildirimi dönüyor.** Adlandırılan sunucunun görseli hâlâ sunduğunu ve tarayıcının site iznini kaydettiğini doğrulayın. Görsel farklı CDN sunucusundan gelebilir. Değişen kaynak ayrı karar gerektirebilir.

**Dosya ulaşıyor ama klasör oluşturulamıyor.** Tarayıcı erişimi çalışıyor. Çalışma alanı rolünde **Klasör oluştur** eksiktir. Yöneticiden klasörü oluşturmasını veya rolü ayarlamasını isteyin.

## İlgili kılavuzlar

- [Save to dosya kurma ve bağlama](/extension/install-and-connect)
- [Reddedilen sayfa iznini çözme](/extension/extension-page-permission-denied)
- [Etkin oturumları inceleme](/account/sessions)
