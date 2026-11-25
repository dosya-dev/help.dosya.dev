---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "tr",
  "revision": 3,
  "title": "Alıcının ilk erişimini doğrulayın",
  "summary": "Paylaşım analizini kullanarak bağlantının ilk kez açıldığını doğrulayın. IP adresi özetiyle gösterilen ziyaretçiyi, alıcı doğrulamasını veya indirme kaydını belirli bir kişinin erişim kanıtı saymayın.",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde mevcut kaynak davranışıyla yerelde incelendi. Üretim dağıtımı doğrulanmadı. Kaynaklar: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/verify-code.ts.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "paylaşım ilk erişimi doğrulama",
    "Paylaşım bağlantısı teslim yaşam döngüsü",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
Analiz ilk açılmayı, indirmeyi ve alıcı doğrulamasını ayırır. Doğru sinyali kullanın: tek olay satırı hiçbir zaman davetli adresine atfedilemez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="Paylaşan tarafında analizi açma, aralık seçme, kısıtlı alıcı doğrulamasını kontrol etme ve anonim olayları kişiye atfetmemenin dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Davetli adresinin doğrulamasını anonim açılma ve indirme satırlarından ayrı tutarak, dosya.dev’in sunduğu kanıtla erişimi doğrulayın. <a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Paylaşıldı** → **Paylaştıklarım** bölümünü açıp bağlantıyı seçin. Analiz paylaşan tarafındadır; alıcılar çalışma alanının genel sayaçlarını almaz.
2. **Zamana göre erişim** altında **7 gün**, **30 gün** veya **90 gün** seçin. Genel bağlantının ilk açılması bir dakika içinde görünmelidir. Aynı özetlenmiş IP’den dönüş yeni ilk açılma sayılmaz.
3. Genel bağlantıda en yeni **Açıldı** satırını, zamanını, içeriği anlaşılamayan sekiz karakterlik ziyaretçi tanıtıcısını, biliniyorsa ülkesini ve cihazını inceleyin. Hiçbiri kişinin kimliğini belirlemez.
4. Kısıtlı bağlantıda **Davet edilenler** bölümünde **Doğrulandı** durumunu kontrol edin. Zaman damgası, davetli adresinin tek kullanımlık kodla doğrulandığını kanıtlar. Her açılmanın zamanı değildir.
5. Belirli **Açıldı** veya **İndirildi** olayını davetli adresine atamayın. Olay tablosunda alıcı alanı yoktur. Alıcı erişim izni çerezi de hangi adresin doğrulandığını belirtmez.
6. Beklenen zamanı ve kanalı alıcıyla ayrı görüşmede karşılaştırın. Açıklanamayan etkinlik varsa görünen satırları saklayıp bağlantıyı geçersiz kılın.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Hedef alıcıya iletilen tam URL’yi kopyalamak için kullanılan paylaşım oluşturma onayı." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Oluşturulan URL’yi teslim kaydıyla saklayın. Sonra o bağlantının paylaşan tarafındaki analizini alıcının onayıyla karşılaştırın. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Eşleşen ilk açılma veya doğrulama sinyali görünür. Belirli alıcıya ait kanıt, anonim erişim olayları ve indirme sayılarından ayrı tutulur.

Arayüz en yeni 25 olay satırını yükler. **Gösterilen olaylar: N/total**, eski satırların mevcut tablo dışında kaldığını belirtir.
Ülke yalnızca yüklenen olaylara dayanır; **Bilinmiyor** olabilir.

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Teslimi denetleyin](/sharing/audit-delivery)
