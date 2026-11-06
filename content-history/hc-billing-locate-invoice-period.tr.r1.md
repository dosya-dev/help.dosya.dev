---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "tr",
  "revision": 1,
  "title": "Faturalandırma döneminin faturasını bulun",
  "summary": "dosya.dev tahsilatını Stripe dönemi, tutarı ve durumuyla eşleştirin. Ardından 12 kayıtlık fatura geçmişinden doğru PDF belgesini güvenle indirin.",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/billing.tsx ve apps/api/src/pages/api/billing/status.ts üzerinden yerel doğrulama yapıldı. 12 fatura sınırı, durum filtresi, PDF, yaklaşan fatura ve 10 saniye zaman aşımı yolları incelendi. Üretim Stripe kayıtları açılmadı.",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "faturalandırma fatura dönemini bulma",
    "Fatura ve ödeme ayrıntıları",
    "dosya.dev yardım",
    "güvenli bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
Faturalandırma üzerindeki **Faturalar** kartı Stripe dönemlerini başlangıç tarihi, **Bitiş:** bitiş tarihi şeklinde listeler. Ardından tutar, durum ve Stripe sağladıysa PDF işlemi gelir.


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="Dönem tarihlerini, tutarı, durumu ve kesinleşmiş Stripe kaydı için PDF indir işlemini gösteren Faturalar listesi." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Doğru kesinleşmiş faturada PDF indir seçmeden önce tahsilatı dönem ve tutarla eşleştirin. <a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. Abonelik sahibi hesapta **Faturalandırma** bölümünü açın. Çalışma alanı rolleri başka kişinin faturalandırma hesabına erişim vermez.
2. Eşleştireceğiniz tahsilat tarihini, tutarını, para birimini ve kart ekstresi başvurusunu not edin.
3. **Faturalar** içinde gösterilen dönemi ve tutarı karşılaştırın. API en fazla 12 fatura alıp taslak ve iptal edilmiş kayıtları çıkarır.
4. Geçmiş tahsilat için **upcoming** satırını seçmeyin. Tahmindir, PDF belgesi yoktur ve Stripe kesinleştirene kadar değişebilir.
5. Eşleşen kesinleşmiş satırdaki **PDF indir** işlemini açın. Stripe belgesinde fatura numarasını ve paid/open durumunu doğrulayın.

Liste tutarı Stripe `amount_paid` değeridir. Yoksa `amount_due` kullanılır. Bugünkü katalog fiyatından yeniden hesaplanmaz. İndirimler, eski fiyatlar, vergiler, alacaklar ve orantılı ücretlendirmeler için bu ayrım önemlidir.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Oturum açan hesapta uygun fatura satırı olmadığını anlamak için kullanılan ücretsiz plan Faturalandırma görünümü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Beklenen geçmiş yerine bu ücretsiz plan görünümü çıkıyorsa Faturalandırma bölümünü abonelik sahibi hesapta açtığınızı doğrulayın. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Kaydedilen PDF amaçlanan başlangıç/bitiş dönemini kapsar ve ilgili hesap tahsilatıyla eşleşir. Açmak veya indirmek salt okunur işlemdir.

Dönem görünür 12 kayıttan eskiyse **Stripe portalını aç** seçip Stripe sisteminin daha uzun müşteri geçmişini kullanın. **Henüz fatura yok**, API hizmetinin uygun kayıt döndürmediğini belirtir. Faturalandırma desteğine başvurmadan önce oturum açan hesabı doğrulayın.

## İlgili kılavuzlar

- [Faturadaki kimlik bilgilerini inceleyin](/account/billing-review-invoice-identity)
- [Faturayı planla karşılaştırın](/account/billing-reconcile-invoice-plan)