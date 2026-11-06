---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "tr",
  "revision": 1,
  "title": "Ödeme makbuzunu indirin",
  "summary": "Tamamlanan ödemenin Stripe fatura PDF belgesini indirin. Kaydetmeden önce dönemini, tutarını ve durumunu ilgili dosya.dev satırıyla eşleştirin.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts ve apps/web/src/pages/checkout-success.tsx üzerinden yerelde incelendi ve karşılaştırıldı. Stripe sisteminden veya üretim hesabından fatura alınmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "ödeme makbuzu indirme",
    "Stripe fatura PDF",
    "dosya.dev faturalandırma fatura",
    "bulut depolama makbuzu"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
**Faturalar** kartı oturum açan hesabın son **12** Stripe faturasını alır. Sonra taslak ve iptal edilmiş kayıtları çıkarır. Kalan her satır dönemin başlangıç ve bitiş tarihini, tutarı ve durumu gösterir. Stripe fatura PDF adresi sağladıysa indirme simgesi de görünür.

**upcoming** satırı tahmindir ve PDF bağlantısı yoktur. Ödeme belgesi gerektiğinde tamamlanan, normalde **paid** işaretli satırı kullanın. İndirilen dosya sağlayıcının fatura PDF belgesidir. dosya.dev içeriğini üretmez veya yeniden yazmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Ödenmiş dönemi seçip mevcut Stripe PDF indirmesini açmaya yönelik Faturalar kartı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İndirme simgesi olan tamamlanmış fatura satırını seçin. <strong>upcoming</strong> tahmini makbuz PDF belgesi üretemez. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Ödemeyi yapan hesapta **Faturalandırma** bölümünü açın.
2. **Faturalar** bölümüne inip dönemi ve tutarı tahsilatla eşleşen satırı bulun.
3. Durumu denetleyin. **upcoming** satırını ödeme kanıtı olarak kullanmayın.
4. PDF adresi bulunan satırda araç ipucu **PDF indir** olan indirme simgesini seçin. Belge yeni tarayıcı sekmesinde açılır veya tarayıcının PDF indirme tercihine göre işlenir.
5. Faturalandırma bilgileri içeriyorsa PDF belgesini izin verilen konumda saklayın.
6. PDF belgesini dosya.dev satırıyla karşılaştırın. Dönem tarihleri, tahsil edilen tutar, belgedeki para birimi, fatura durumu ve fatura kesilen müşteri bilgileri amaçlanan ödemeye ait olmalıdır.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tamamlanan faturayı seçmeden önce hesabı ve aboneliği belirlemek için kullanılan dosya.dev faturalandırma planı örneği." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Tamamlanan faturayı eşleştirmeden önce Faturalandırma bölümünde aboneliği doğrulayın. Fatura erişimi çalışma alanı rolüne değil, oturum açan hesaba aittir. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## PDF simgesi eksikse

Stripe `invoice_pdf` adresi sağlamazsa dosya.dev simge yerini boş gösterir. Yapay **upcoming** tahmininde bu normaldir. Taslak veya iptal edilmiş fatura listede hiç gösterilmez.

Sağlayıcının fatura geçmişini incelemek için **Faturalar** başlığında **Stripe portalını aç** seçin. Ödeme tamamlanmışken dosya.dev satırında PDF bağlantısı yoksa da desteklenen alternatif portaldır.

Stripe bilgileri döndürürse satın alma başarı sayfası ödenen tutarı, para birimini, fatura numarasını, ödeme zamanını, faturalandırma e-postasını ve kart markasıyla son dört hanesini gösterebilir. Bunlar onay ayrıntılarıdır. Kalıcı indirilebilir belge yine Stripe üzerinden sunulan fatura PDF belgesi veya çevrimiçi faturadır.

## Sorun giderme

Faturalandırma **Faturalandırma bilgileri yüklenemedi.** diyorsa oturum açılan e-postayı doğrulayıp yeniden yükleyin. Fatura alma işlemi sağlayıcıya yapılan 10 saniyelik istekle sınırlıdır. Sağlayıcıdaki geçici sorun, aboneliği değiştirmeden listeyi boş bırakabilir.

Yanlış müşteri veya tutar görünüyorsa sağlayıcı verisini düzenlemek yerine durup dosya.dev uygulamasına dönün. Hangi dosya.dev hesabında oturum açıldığını tekrar denetleyin. Faturalandırma etkin çalışma alanıyla değişmez.

## Beklenen sonuç

Amaçlanan tamamlanmış ödemenin PDF belgesi elinizdedir. Dönemi, tutarı, durumu, para birimi ve müşteri bilgileri faturalandırma kaydıyla eşleşir.

## İlgili kılavuzlar

- [Faturaları ve ödemeleri inceleyin](/account/invoices-and-payment)
- [Plan seçin veya değiştirin](/account/choose-plan)