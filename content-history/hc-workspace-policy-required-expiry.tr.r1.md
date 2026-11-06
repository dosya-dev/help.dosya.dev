---
{
  "articleId": "hc-workspace-policy-required-expiry",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı paylaşım bağlantılarında geçerlilik süresini zorunlu kılın",
  "summary": "Paylaşım bağlantılarının en uzun geçerlilik süresini ayarlayın; daha uzun veya Hiçbir zaman seçimlerinin sessizce kısaltılmasını sınayın, varsayılanı ayırt edin.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-required-expiry",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/settings.tsx, components/share-modal.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, lib/share/expiry.ts, create.ts, update.ts ve ilgili testlerdeki paylaşım bağlantısı, geçerlilik süresi ve güncelleme davranışı doğrulandı. Yalnızca kod deposu incelendi; canlı ilke değiştirilmedi.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "çalışma alanı zorunlu geçerlilik süresi ilkesi",
    "çalışma alanı ilkesi uygulama",
    "paylaşım bağlantısı geçerlilik ilkesi",
    "ekip bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "403893c8b2768d366aa93ba1054e21e20b74387475fa97943ed0d61075fef702"
}
---
dosya.dev, zorunlu geçerlilik süresini **En uzun bağlantı süresi** üzerinden uygular. Bu alan pozitif bir süreye ayarlandığında yeni bağlantı kalıcı olamaz: daha ileri bir tarih veya **Hiçbir zaman** sessizce çalışma alanı sınırına kısaltılır.

Bu sınır **Varsayılan bağlantı süresi** ayarından farklıdır. Varsayılan yalnızca bir değeri önceden seçer ve paylaşım yapan kişi bunu değiştirebilir; en uzun süre sunucu tarafındaki kesin üst sınırdır.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp" alt="Çalışma alanının en uzun paylaşım süresini belirleme ve Hiçbir zaman bağlantısının bu sınıra kısaltıldığını doğrulama akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Pozitif bir **En uzun bağlantı süresi** seçip kaydedin, ardından geçici bağlantının döndürdüğü gerçek sona erme süresini inceleyin. <a href="/screenshots/workspace-policy-required-expiry-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kullanılabilir denetimler

Ayarlar arayüzünde şu üst sınırlar sunulur: **Sınır yok**, **1 gün**, **7 gün**, **30 gün**, **90 gün** ve **1 yıl**. **Sınır yok** çalışma alanı sınırını temizler; bağlantıları kalıcı yapmaz, çünkü paylaşım penceresi yine varsayılan değerle başlar.

**Varsayılan bağlantı süresi** şu seçenekleri sunar: **7 gün (normal)**, **1 gün**, **7 gün**, **30 gün**, **90 gün** ve **1 yıl**. Çalışma alanı varsayılanı yoksa web paylaşım penceresi 7 günle başlar. Kaydedilen varsayılan 1 ile 3.650 gün arasında tam sayı olmalı ve çalışma alanının üst sınırını aşmamalıdır.

Yerleşik Sahip ve Yönetici rolleri iki alanı da düzenleyebilir. Özel rol için **Ayarlara erişim** ve **Ayarları yönet** gerekir. Üst sınır, ortak paylaşım hizmeti üzerinden dosya, klasör, dosya grubu ve e-postayla oluşturulan paylaşım bağlantılarına uygulanır.

## Adımlar

1. İstenen çalışma alanını etkinleştirin ve **Ayarlar → Güvenlik** sayfasını açın.
2. Açıklaması **Paylaşım bağlantıları için en uzun geçerlilik süresini belirler.** olan **En uzun bağlantı süresi** satırını bulun.
3. Kurum ilkesinin izin verdiği en uzun süreyi seçin ve yanındaki Kaydet denetimine basın.
4. **Varsayılan bağlantı süresi** değerini bu sınırı aşmayacak biçimde ayarlayın. Varsayılanı olağan paylaşımın başlangıç tercihi olarak kullanın; uygulama sınırı olarak görmeyin.
5. Gizli olmayan bir dosya seçip geçici bağlantı oluşturun. **Bağlantı süresi** içinde bilerek **Hiçbir zaman** veya üst sınırdan daha ileri bir tarih seçin.
6. Bağlantıyı oluşturun ve gerçek sona erme süresini Paylaşılanlar veya bağlantı analizlerinde inceleyin. Sunucunun döndürdüğü zaman damgası `creation time + maximum days` tarihinden ileri olmamalıdır.
7. Geçici bağlantıyı düzenleyip yeniden sınır üstü geçerlilik süresi deneyin. Süre değişikliği, bağlantı belirtecini korurken aynı çalışma alanı kuralınca kısaltılır.
8. Sonucu kaydettikten sonra test bağlantısında **Geçersiz kıl** seçin. İptal edilen bağlantı yeniden düzenlenemez.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Paylaşım bağlantısı için en uzun süre ile varsayılan süre satırlarını ayrı gösteren çalışma alanı Güvenlik ayarları." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>En uzun süre üst sınırı uygular; yanındaki varsayılan yalnızca paylaşım penceresinin başlangıç seçimini belirler. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Zamanlama ve mevcut bağlantılar

En uzun süre, bağlantının oluşturulduğu veya sona erme süresinin düzenlendiği andan itibaren hesaplanır. 7 günlük üst sınır, geçerli Unix zamanına 7 × 86.400 saniye eklenmesidir. Tarihli sona erme en az 60 saniye sonrasına ve en fazla 3.650 gün ilerisine ayarlanabilir.

Yeni çalışma alanı üst sınırını kaydetmek, dokunulmamış eski bağlantıları geriye dönük değiştirmez. Önceden kalıcı veya uzun süreli bir bağlantının zaman damgası; süresi düzenlenene, bağlantı iptal edilene ya da kendi süresi dolana kadar aynı kalır. İlkeyi sıkılaştırırken mevcut bağlantıları ayrıca denetleyin.

Ücretsiz plan kullanıcısının oluşturduğu bağlantı, çalışma alanının üst sınırı **Sınır yok** olsa bile adil kullanım gereği en fazla yedi gün geçerlidir. Ücretsiz plan ve çalışma alanı sınırlarından daha kısa olan süre uygulanır.

Alıcılar, oluşturan kişinin istediği daha uzun süreye kadar değil, bağlantıda saklanan nihai sona erme tarihine kadar erişebilir. Sürenin sessizce kısaltılması nedeniyle başarılı oluşturma yanıtını inceleyin; başarı tek başına istenen tarihin korunduğunu göstermez.

## Sorun giderme

**You don't have permission: manage settings.** Ayarlar sayfası erişimini ve **Ayarları yönet** iznini birlikte alın veya sınırı uygulaması için Sahip/Yönetici rolündeki birinden yardım isteyin.

**default share expiry cannot be longer than this workspace's share link cap of … days.** Varsayılan süreyi sınıra eşit veya daha düşük yapın ya da önce en uzun süreyi yükseltin.

**default share expiry days must be a whole number between 1 and 3650, or empty for no default.** Arayüzdeki hazır seçeneklerden birini kullanın veya varsayılanı temizleyin. Çalışma alanının en uzun süresi bundan bağımsızdır.

**Expiry must be at least a minute in the future.** Daha ileri bir özel tarih seçin; istemci ve sunucu saat farkları çok yakın bir tarihi geçersiz kılabilir.

**Expiry cannot be more than 3650 days from now.** Daha yakın bir tarih seçin. **En uzun bağlantı süresi** değeri **Sınır yok** dese bile bu mutlak 10 yıllık sınır geçerlidir.

**Eski paylaşım bağlantısında hâlâ Hiçbir zaman yazıyor.** Üst sınır geriye dönük değildir. Süreyi ilkeye göre düzenleyin ya da bağlantıyı sonlandırıp yeniden oluşturun.

## Beklenen sonuç

Çalışma alanında oluşturulan her yeni bağlantının sona erme süresi, **Hiçbir zaman** seçme girişimleri de dahil olmak üzere ayarlanan üst sınırı aşmaz. Varsayılan değer görünür bir başlangıç tercihi olarak kalır; eski bağlantıların değiştiği varsayılmadan ayrıca ele alınır.

## İlgili kılavuzlar

- [Çalışma alanı ilkelerini ayarlayın](/workspaces/policies)
- [Rolleri seçin](/workspaces/roles)