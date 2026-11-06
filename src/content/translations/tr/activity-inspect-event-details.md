---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "tr",
  "revision": 1,
  "title": "Etkinlik olayının ayrıntılarını inceleyin",
  "summary": "Çalışma alanındaki etkinlik satırını genişletin. Gizli adları açığa çıkarmadan zamanı, kaynağı, sonucu, cihazı ve mevcut kimlikleri okuyun.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts ve packages/test-harness/tests/activity.int.test.ts üzerinden yerel inceleme yapıldı. Canlı ortam davranışı değiştirilmedi.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "etkinlik olayı ayrıntılarını inceleme",
    "Çalışma alanı etkinlik günlüğü",
    "dosya.dev yardım",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Genişletilen etkinlik satırı, inceleme için ayrıntı sağlar. API ise görüntüleyenin almaya izni olmayan alanları ve kaynak adlarını gizler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Filtre izinleri, genişletilmiş zaman bilgisi, dönen adli inceleme alanları ve güncel kaynakla karşılaştırmayı gösteren dört adımlı etkinlik haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Olay listesini filtreleyip seçili satırı genişletin. Yalnızca dosya.dev'in döndürdüğü alanları kaydedin. Geçmişteki sonucu değiştirmeden kaynağın güncel durumunu karşılaştırın. Ekran görüntüsü İngilizce arayüzü gösterir. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Doğru çalışma alanını seçip **Etkinlik günlüğü** sayfasını açın.
- Rolünüzde **Etkinlik günlüğünü görüntüle** izni gerekir. Klasörle sınırlı üyelik tüm çalışma alanını kapsayan sayfayı açamaz.
- Yaklaşık zamanı, işlemi yapanı, işlemi veya kaynak adını hazır tutun. Sayfada 30 satır yüklenir.

## Adımlar

1. Olay listesini daraltmak için **Kategori**, **Üye** ve **İşlem** filtrelerini kullanın. Filtre değişince görünüm sayfa 1'e döner.
2. İşlemi yapan kişi, göreli zaman, işlem açıklaması ve görünen kaynak adı eşleşen satırı seçin.
3. Satırı genişletip **Zaman** alanını okuyun. Yerel saatle tam zaman ve üzerinden geçen süre görünür.
4. **Nerede**, **Cihaz**, **Kaynak** ve **Sonuç** alanlarını yalnızca göründüklerinde kaydedin. İstemci eksik bilgileri yeniden oluşturmaz.
5. Gerçekten görünen **Kaynak** veya **Oturum** değerini kopyalayın. IP ve oturum değerlerini gizli tutun.
6. Varsa bağlantılı kaynağı açın. Sonuca varmadan önce bugünkü durumunu kaydedilen sonuçla karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="“Etkinlik olayının ayrıntılarını inceleyin” için örnek: kategori, üye ve işlem filtreleriyle dosya.dev çalışma alanı Etkinlik günlüğü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>“Etkinlik olayının ayrıntılarını inceleyin” için örnek: kategori, üye ve işlem filtreleriyle dosya.dev çalışma alanı **Etkinlik günlüğü**. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Genişletilen satır neleri gösterebilir?

**Nerede**, kaydedilen kaynak IP'yi varsa yaklaşık şehir ve ülkeyle birleştirir. **Cihaz**, kullanıcı aracısı metninden çözümlenir. **Sonuç** neden içerebilir. Başarısızlık ve ret durumları ayrıca rozetle gösterilir. Her olayda her alan bulunmaz.

Başka üyenin olayında, görüntüleyenin gerekli etkinlik erişimi yoksa sunucu hassas adli inceleme alanlarını kaldırır. Gizli veya kilitli kaynakların adları kaldırılabilir, olayın kendisi kalır. Denetim satırı bir istek sonucunu kaydeder. Dosya anlık görüntüsü, paket izi veya kurtarma aracı değildir.

## Beklenen sonuç

Seçilen olay; işlemi yapan, işlem, kesin zaman ve izin verilen bağlamla belirlenir. Kısıtlı adlar veya adli inceleme değerleri gösterilmez. Kaynağın güncel durumu ayrıca kontrol edilir.

## Sorun giderme

**Etkinlik günlüğü yüklenemedi.** **Etkinlik günlüğünü görüntüle** iznini doğrulayın. İzinli yöneticiden klasör sınırını kaldırmasını isteyin. **Yeniden dene** ile deneyin.

**Etkinlik bulunamadı.** **Filtreleri temizle** ile eski sayfalardaki sonuçlara bakın.

**Kaynak adı boş.** Mevcut veya çöp kutusundaki hedef gizli ya da kilitli klasör arkasında olabilir. Kalıcı olarak silinmiş dosya ve klasör olaylarında kaydedilen adlar korunur. Çözümlenemeyen bağlantı veya grup hedefleri koruma amacıyla çıkarılır.

## İlgili rehberler

- [Çalışma alanı etkinliğini okuma](/workspaces/activity)
- [Çalışma alanı rollerini anlama](/workspaces/roles)
