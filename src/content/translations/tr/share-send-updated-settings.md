---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "tr",
  "revision": 1,
  "title": "Ayarları değiştirdikten sonra paylaşım bağlantısını gönderin",
  "summary": "Mobilde etkin bağlantıyı düzenleyip URL’yi koruyun. Yeni erişim kurallarını sınayın; mevcut alıcılara artık nelerin geçerli olduğunu bildirin.",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışıyla yerelde incelendi; üretim dağıtımı doğrulanmadı. Kaynaklar: apps/mobile/src/share/EditShareSheet.tsx, apps/mobile/src/share/api.ts, apps/mobile/src/share/payload.ts, apps/api/src/pages/api/shares/[id].ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/access.ts, apps/api/src/lib/auth.ts, apps/web/src/pages/shared.tsx.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "güncel paylaşım ayarlarını gönderme",
    "paylaşım bağlantısı gönderim süreci",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
Güncel mobil uygulama etkin paylaşımı yerinde düzenler; web Paylaşıldı sayfası düzenleyemez. Kaydetmek seçilen ayarları değiştirirken aynı URL’yi korur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Dört adım: Bağlantıyı düzenle açın, mobil denetimleri değiştirin. Alıcı listesinin temizlenmesini anlayıp aynı URL’yi yeni oturumda deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenen değişiklikleri mevcut belirteçte kaydedin. Mobil alıcı listesi sınırlarını ve 30 dakikalık izinleri hesaba katıp kuralları temiz tarayıcıda deneyin. <a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Mobilde **Paylaşımlar** → **Paylaştıklarım** bölümünü açın. Etkin bağlantıyı seçip **Düzenle** ve **Bağlantıyı düzenle** kullanın. Sayfa **Adres aynı kalır. Değişiklikler kaydettiğiniz anda uygulanır.** açıklamasını gösterir.
2. Yalnızca istenen denetimleri değiştirin: **Sona erme**, **Parola**, **Salt görüntüleme, indirme yok**, **Kimler açabilir?** veya **İndirme sınırı**. Düzenleyici davetli adres ekleyemez veya çıkaramaz.
3. Yeni parola en az 8 karakter olmalıdır. Mevcut parolayı tutmak için alanı boş bırakın. Çalışma alanı zorunlu tutuyorsa veya tam kilit sürüyorsa parolayı kapatmak reddedilir.
4. Erişimi kısıtlarken mevcut listede en az bir adres olmalıdır. Kısıtlı bağlantıyı genele çevirmek listeyi temizler; mobil yeniden kısıtlayamaz. Gerekiyorsa e-postayla doğrulama gerektiren yeni bir bağlantı oluşturun. İndirme sınırı önceden alınan sayıdan az, 10.000’den fazla olamaz.
5. **Değişiklikleri kaydet** seçin. Aynı belirteç etkin kalır. Parola değişimi hata sınırını sıfırlar; genele geçmek önceki alıcı listesini temizler.
6. Mevcut URL’yi yeni gizli pencerede açıp yeni denetimleri ve indirmeyi deneyin. Sonra değişimi alıcılara bildirin. Belirteç değişmediği için eski alıcı/parola izni tutan tarayıcı en fazla 30 dakika erişebilir. Güncel kuralları temiz oturumda deneyin.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Etkin ayarları sonra mobilde düzenlenince aynı kalan URL’yi gösteren paylaşım oluşturma onayı." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>**Değişiklikleri kaydet** sonrasında aynı oluşturulmuş URL’yi kullanın. Yalnızca uygulanan erişim ayarları değişir. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Mevcut URL, yeni oturumlara kayıtlı ayarları uygular; analizini korur. Önceden izinli tarayıcı belirtece bağlı alıcı veya parola erişimini en fazla 30 dakika sürdürebilir.

**Güncel web, kopyalama, analiz ve geçersiz kılma sunar; paylaşım ayarı düzenleyicisi sunmaz.**
**Geçersiz kılma sondur; düzenleyerek yeniden etkinleştirilemez.**

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Gönderimi denetleyin](/sharing/audit-delivery)
