---
{
  "articleId": "hc-account-inactivity-ended-plan",
  "locale": "tr",
  "revision": 2,
  "title": "Kullanılmayan hesaba veya sona eren plana ne olur",
  "summary": "Oturum açmamak hesabınızı silmez. Ücretli plan sona erdiğinde veya ödeme alınamadığında ne olduğunu ve dosyalarınızın kopyasını nasıl saklayacağınızı öğrenin.",
  "category": "account",
  "articleSlug": "inactive-account-ended-plan",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27 tarihinde src/pages/terms-of-service.astro (5.2, 5.3, 5.4 ve 16.4. bölümler), src/pages/privacy-policy.astro (6. bölüm), src/lib/faq-data.ts, src/pages/lifetime.astro, apps/api/src/lib/plans.ts (getEffectivePlan), apps/api/src/pages/api/billing/webhook.ts, apps/api/src/pages/api/billing/cron.ts ve apps/api/src/lib/account/preview.ts kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Bu rehber için gerçek iptal, başarısız ödeme, para iadesi veya alt plana geçiş denenmedi. App Store veya Google Play planlarının sona ermesi kontrol edilmedi.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-account-data-export",
    "hc-account-deletion"
  ],
  "keywords": [
    "kullanılmayan hesap",
    "oturum açmazsam hesabım silinir mi",
    "ödemeyi bırakma",
    "plan sona erdi",
    "başarısız ödeme",
    "ömür boyu plan",
    "veri saklama"
  ],
  "sourceRevision": 2,
  "sourceHash": "d07b3850a7a62a97c09fcfbf2d511ec8c5c54a25511062b31fb0ef04d9d07869"
}
---
Oturum açmayı bıraktınız diye hesabınızın süresi dolmaz. Ücretli plan sona ererse hesap Ücretsiz plan sınırlarına döner ve dosyalarınız olduğu yerde kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" alt="Dört panel: kullanılmamanın hesabı silmediğini, sona eren planın Ücretsiz plana döndüğünü, sınır aşılınca yüklemelerin durduğunu ve verilerin nasıl dışa aktarılacağını gösterir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Plan sona erdiğinde hiçbir şey silinmez. İstediğiniz zaman <strong>Gizlilik</strong> bölümünden kopya dışa aktarın. <a class="workflow-map-full" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Uzun süre oturum açmazsanız

Uzun süre oturum açılmadı diye hesapları veya dosyaları silmeyiz. Bu, Ücretsiz ve ücretli hesaplar için aynıdır. Bunu bir gün değiştirirsek koşullarımız gereği size en az 30 gün önceden e-postayla haber veririz.

Ücretsiz planın sona erme tarihi yoktur. 5 GB alanınız, hesabınızı tuttuğunuz sürece sizde kalır.

## Ücretli planı iptal ettiğinizde

1. **Faturalandırma** sayfasını açıp **Aboneliği iptal et** düğmesine basın ve onaylayın.
2. Planınız ve depolama alanınız, **Faturalandırma** sayfasında görünen sona erme tarihine kadar geçerli kalır.
3. Bu tarihten sonra eski depolama sınırınız 14 gün daha korunur.
4. Bu 14 gün bitince hesap Ücretsiz plan sınırlarına geçer.

Fikriniz mi değişti? Bitiş tarihinden önce **Aboneliği sürdür** düğmesine basarsanız hiçbir şey değişmez.

Para iadesinde durum farklıdır. Bir ödemeyi iade ettiğimizde o ödemenin karşıladığı plan hemen sona erer ve hesap Ücretsiz plan sınırlarına geçer. Dosyalarınız yine saklanır.

## Ödeme alınamadığında

Yenileme ödemesi alınamazsa **Faturalandırma** sayfası aboneliği vadesi geçmiş olarak gösterir. **Ödeme yöntemini yönet** düğmesine basıp geçerli bir kart ekleyin. Planı yeniden satın almaya çalışmayın. Ödenmemiş fatura varken ödeme sayfası engellenir.

Ödeme hiç yapılmazsa aboneliğiniz sona erer. Ardından eski sınırınız yine 14 gün korunur, sonra Ücretsiz plan sınırları geçerli olur.

Bir istisna var: ücretsiz denemeden sonraki ilk ödeme alınamazsa plan hemen sona erer. Hiç ödeme alınmadığı için 14 günlük ek süre tanınmaz.

## Ücretsiz plan sınırını aşan dosyalar

Kullanımınız Ücretsiz planın izin verdiğini aşarsa hiçbir şey silinmez. Tüm dosyaları açıp indirebilirsiniz. Yalnızca yükleme durur: sahibi olduğunuz her çalışma alanında yeni yükleme yapılamaz ve **Faturalandırma** sayfasında **Sınır aşıldı** görünür.

Yer açtığınızda veya depolama alanı eklediğinizde yüklemeler yeniden başlar. İki yolu da [sınırı aşan hesap rehberi](/account/plan-prepare-over-quota) anlatır.

## Dosyalar ne zaman silinebilir

Dosyalar yalnızca şu durumlarda kaldırılır:

- **Siz silersiniz.** Önce çöp kutusunda kalırlar: Ücretsiz planda 7 gün, ücretli planlarda 30 gün. Sonra kalıcı olarak silinirler. [Çöp kutusu saklama süresi](/files/trash-retention) rehberine bakın.
- **Hesabınızı silersiniz.** Hesabın dosyalarını 30 gün içinde kaldırırız. Bu bekleme sırasında silmeyi iptal edebilirsiniz. [Hesabınızı silin](/account/delete-account) rehberine bakın.
- **Koşullarımızı ihlal eden hesabı kapatırız.** Önce verileri 14 gün saklarız. Bu sürede e-postayla kopya isteyebilir veya itiraz edebilirsiniz.

Dosyaların eski sürümleri, planınızın sürüm geçmişi süresi boyunca saklanır. Dosyaların güncel sürümleri bundan etkilenmez.

## Adımlar: kendi kopyanızı saklayın

Risk olmasa bile kendi diskinizde bir kopya tutmak iyi bir alışkanlıktır.

1. Yalnızca birkaç dosya gerekiyorsa onları web uygulamasından indirin. [Dosya indirme](/uploading/download-files) rehberine bakın.
2. Tüm verileriniz için **Profil** sayfasını açıp **Gizlilik** bölümüne gidin.
3. **Verilerinizin bir kopyasını alın** altında **İste** düğmesine basın.
4. E-postayla gönderdiğimiz kodu girin. Ardından bir rapor ve dosyalarınızın ZIP arşivlerini hazırlarız.
5. Her parçayı indirin. Bağlantılar 7 gün geçerlidir. Ayrıntılar [veri dışa aktarma rehberinde](/account/account-data-export).

## Beklenen sonuç

Oturum açsanız da açmasanız da hesabınız açık kalır. Plan sona ererse tüm dosyalarınız kalır ve onları indirebilirsiniz. Ücretsiz plan sınırını aştığınız sürece yalnızca yüklemeler durur.

## Ömür boyu plan var mı?

Şu an yok. Planlarımız aylık veya yıllık ödenir. Karar vermeden önce tek seferlik ödemeli bir plana ilgi olup olmadığını ölçüyoruz. Böyle bir plan almak isterseniz [dosya.dev/lifetime](https://dosya.dev/lifetime/) adresine adınızı ekleyin. Bu ücretsizdir, hesap gerektirmez ve bir satın alma işlemi değildir.

## İlgili rehberler

- [İptal edin veya alt plana geçin](/account/cancel-or-downgrade)
- [Hesap verilerinizin dışa aktarılmasını isteyin](/account/account-data-export)
- [dosya.dev hesabınızı silin](/account/delete-account)