---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "tr",
  "revision": 1,
  "title": "Bekleyen plan düşürmeyi anlayın",
  "summary": "İptal ediliyor durumunu yorumlayın. Ödenen dönem sonunu ve 14 günlük depolama ek süresini doğrulayın. Hesaba ücretsiz sınırların ne zaman uygulanacağını öğrenin.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts ve apps/api/src/pages/api/billing/status.ts üzerinden incelendi. Stripe oturumu, üretim aboneliği veya harici istek oluşturulmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "bekleyen plan düşürme",
    "dosya.dev abonelik iptal ediliyor",
    "ücretsiz plan depolama sınırı",
    "bulut depolama faturalandırma"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
dosya.dev Faturalandırma sayfasında bekleyen plan düşürme, mevcut ödenen dönemin sonunda bitecek aboneliktir. Sayfa aboneliği **İptal ediliyor** olarak etiketler ve **Bitiş: [date]** gösterir. Planınız ve tüm abonelik ek alanları o tarihe kadar etkindir. Bu, planı hemen küçültmez.

Ödenen dönem bitince dosya.dev eski depolama sınırını **14 günlük ek süre** boyunca korur. Bu süre bitince ücretsiz planın **5 GB** sınırı uygulanır. Dosyalar otomatik silinmez. Toplam kullanım mevcut sınırı aşarsa depolama azaltılana veya ücretli kapasite geri gelene kadar yeni yüklemeler engellenir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Ücretli plan sonundan 14 günlük depolama ek süresine ve ücretsiz plan sınırına uzanan Faturalandırma iptal zaman çizgisi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce <strong>Bitiş:</strong> tarihini okuyun. Ardından ücretsiz sınır uygulanmadan önceki ayrı 14 günlük depolama ek süresini planlayın. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Aboneliğin sahibi hesapta oturum açıp **Faturalandırma** açın. Faturalandırma hesap düzeyindedir. Etkin çalışma alanını değiştirmek başka faturalandırma müşterisini seçmez.
2. Kehribar durum panelini bulun. **Bitiş: [date]** yazdığını ve abonelik rozetinin **İptal ediliyor** olduğunu doğrulayın.
3. Bitiş tarihinin altındaki mevcut depolama değerini okuyun. **Depolama alanı dökümü → Toplam sınır** ve kullanılan miktarla karşılaştırın.
4. Ödenen dönemin sonunu not edin. O zamana kadar mevcut plan, ek alanlar ve depolama hakkı etkindir.
5. Depolama ek süresi için bu tarihe 14 gün ekleyin. Dönem ve yenileme tarihi hesaba göre değiştiğinden gösterilen tarihi başlangıç olarak esas alın.
6. Aboneliği korumak için bitiş tarihinden önce **Aboneliği sürdür** seçin. Faturalandırma **Etkin** durumuna dönmeli ve yenileme tarihini göstermelidir.
7. Ücretsiz planla devam edecekseniz ek süre dolmadan kullanımı 5 GB düzeyine indirin. Gerektiğinde çöp kutusunu boşaltın.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Gelecekteki 5 GB hakkını mevcut hesap kullanımıyla karşılaştırmak için ücretsiz plan depolama örneği." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Gelecekteki ücretsiz kapasite <strong>5 GB</strong> olur. Zamanlanmış abonelik sonundan önce hesap genelindeki mevcut kullanımla karşılaştırın. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Korunanlar ve değişenler

Zamanlanmış iptal planı, abonelik ek alanlarını ve aynı abonelikteki özel paketleri kapsar. Saklanan dosyaları silmez. Kullanılmış harici paketler ve diğer kapasite kaynakları depolama dökümünde ayrı gösterilir. Kendi durumlarına göre devam edebilir.

Sayfa **Sonraki fatura** bilgisini yalnız yaklaşan fatura varsa ve iptal zamanlanmadıysa gösterebilir. **İptal ediliyor** durumunda görünmemesi normaldir.

## Sorun giderme

**Aboneliği sürdür** sonuçlanmazsa sayfa dönen faturalandırma hatasını gösterir. Yerel durumun sağlayıcı kaydıyla eşleşmesi için yeniden denemeden önce Faturalandırma sayfasını yenileyin. Hesap **Abonelik yok** diyorsa sürdürülecek dönem sonu iptali yoktur.

Kullanım sonraki sınırı aşarsa yalnız dosya indirmek bulutta alan açmaz. Gereksiz bulut öğelerini silip çöp kutusunu boşaltın veya yeni yüklemeden önce ücretli depolamayı geri getirin.

## Beklenen sonuç

Son ücretli plan gününü, ardından gelen 14 günlük depolama ek süresini, gelecekteki 5 GB hakkını ve aboneliği sürdürmenin hâlâ mümkün olup olmadığını belirleyebilirsiniz.

## İlgili kılavuzlar

- [Faturaları ve ödemeleri inceleyin](/account/invoices-and-payment)
- [Plan seçin veya değiştirin](/account/choose-plan)