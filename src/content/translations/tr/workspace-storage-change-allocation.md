---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı depolama dağılımını güvenle değiştirin",
  "summary": "Sahibin depolama hakkı içinde alan sınırını tam GB olarak değiştirin. Sınır aşımı davranışını öğrenip dosya silmeden kayıtlı sınırı doğrulayın.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts ve packages/test-harness/tests/workspaces.int.test.ts ile yerel kaynak incelemesi yapıldı. Üretimde sınır değiştirilmedi.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "çalışma alanı depolama dağılımını değiştirme",
    "Çalışma alanı depolama kontrolleri",
    "dosya.dev yardım",
    "ekip bulut depolaması"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**Toplam depolama alanı sınırı**, yeni bayt ekleyen işlemlere üst sınır koyar. Güncel kullanımın altına indirmek yeni yüklemeleri engeller, ama mevcut içeriği silmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Üst sınırlar, ayrılabilir GB, Sınır güncellendi bildirimi ve yeni sınırda deneme yüklemesini gösteren dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sahibin ortak havuzu içinde tam GB sınırı veya boş değer kaydedin. Ardından kayıtlı ayarı ve yüklemeye etkisini doğrulayın. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- İşlemi yapan kişide **Ayarlara erişim** ve **Çalışma alanı toplam depolama sınırını değiştir** izinleri olmalıdır.
- Alan kullanımını, sahibin depolama hakkını ve sahibin tüm alanlarındaki açık sınırları inceleyin.
- Ayar alanını boş bırakmak yalnızca bu çalışma alanına özgü sınırı kaldırır. Hesap ve üye başına sınırlar kalır.

## Adımlar

1. **Çalışma alanı ayarları → Üst sınırlar** bölümünü açıp **Toplam depolama alanı sınırı** alanını bulun.
2. Güncel kullanımı, kayıtlı sınırı ve **Ayrılabilir alan** rozetini not edin.
3. En az 1 GB olan tam sayı seçin veya bu sınırı kaldırmak için alanı boş bırakın.
4. Satırın kaydet kontrolünü seçip **Sınır güncellendi — Üst sınırınız kaydedildi.** bildirimini bekleyin.
5. Ayarlar sayfasını yeniden yükleyip kayıtlı değeri ve kullanımın bunu aştığına dair varsa uyarıyı doğrulayın.
6. Kalan tüm depolamayı doldurmaya çalışmadan küçük, geçici bir yüklemeyle yeni sınırı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Dağılımı güvenle değiştirme: dosya.dev çalışma alanının dolu ve kullanılabilir kapasitesini gösteren depolama dökümü." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Çalışma alanı depolama dağılımını güvenle değiştirme: dosya.dev alanının dolu ve kullanılabilir kapasitesini gösteren döküm. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Dağılım kuralları ve etkileri

Sahibin alanlarındaki açık sınırların toplamı geçerli hesap depolama hakkını aşamaz. Sınır değiştirilirken yeni değer kontrol edilmeden önce alanın eski payı geri eklenir. Değerler tam GB olarak yuvarlanır ve planın sağladığı depolama havuzunu aşamaz.

Daha düşük sınır, artık sığmayan bekleyen geçici depolama payını iptal edebilir. İzinli yönetici değişikliği geri alabilir. Ancak sınır aşılırken reddedilen yüklemeler otomatik sürmez.

## Beklenen sonuç

Kaydedilen tam GB değeri yeniden yüklemeden sonra görünür. Mevcut dosyalara dokunulmaz. Bayt ekleyen yeni işlemlere, alan ve hesap kapasitesinden dar olanına göre izin verilir veya işlem reddedilir.

## Sorun giderme

**All … GB of your plan is already allocated to workspace limits.** Başka bir açık sınırı düşürün veya depolama hakkı ekleyin.

**You can allocate at most … GB more.** Gösterilen kalan miktardan fazlasını girmeyin.

**Kullanım sınırın altına düşene kadar yeni yüklemeler engellenir.** Yeterli çöp kutusu içeriğini kalıcı olarak boşaltın veya sınırı artırın. Öğeleri çöp kutusuna taşımak yetmez.

## İlgili kılavuzlar

- [Depolama dağılımını inceleme](/workspaces/storage-allocation)
- [Depolama kullanımını anlama](/uploading/storage-usage)
