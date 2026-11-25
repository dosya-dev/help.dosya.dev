---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "tr",
  "revision": 3,
  "title": "Kullanılan ve kullanılabilir çalışma alanı depolamasını karşılaştırın",
  "summary": "Çalışma alanına özel bir sınır varsa, kullanılan alanı bu sınırdan çıkarın. Sonucu hesap sahibinin ortak kotasında kalan alanla karşılaştırın. Daha küçük değerin planlanan aktarıma yetip yetmediğini kontrol edin.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts ve apps/api/src/lib/upload/measured-quota.ts ile yerel kaynak incelemesi yapıldı. Üretim depolaması değiştirilmedi.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "çalışma alanı boş depolama hesaplama",
    "Çalışma alanı depolama kontrolleri",
    "dosya.dev yardım",
    "ekip bulut depolaması"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
Kullanılabilir depolama alanı hem etkin alanla hem de sahibinin hesabıyla sınırlıdır. Belirlenen çalışma alanı sınırı bir üst sınırdır, kapasite ayırmaz. Aynı sahibin diğer alanları ortak hesap havuzunu tüketebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Hesap toplamlarını, çalışma alanı kullanımını ve sınırını, hesap sahibinin toplam kullanımının kotadan çıkarılmasını ve geçici depolama payları hesaba katıldığında elde edilen daha küçük sonucu gösteren dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Genel bakış ekranındaki depolama bilgileri çalışma alanına özeldir. Hesap toplamları hesap menüsündedir. Geçici paylar nedeniyle görünen boş alan, yükleme kontrolünün izin verdiğini aşabilir. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Depolama hakkını okuduğunuz hesabın çalışma alanına sahip olduğunu doğrulayın. Paylaşılan alanlar sahiplerinin havuzunu tüketir.
- Eklenecek her dosya dahil, planlanan aktarımın kesin bayt miktarını not edin.
- Çöp kutusundaki içerik, kalıcı silme tamamlanana kadar sayılır.

## Adımlar

1. Hesap menüsünü açıp sahip genelindeki kullanılan ve toplam depolamayı not edin. Genel bakış değerleri yalnızca etkin alanı gösterir.
2. Hedef çalışma alanına geçip **Çalışma alanı ayarları → Üst sınırlar** bölümünü açın.
3. Güncel alan kullanımını ve **Toplam depolama alanı sınırı** değerini not edin. Boş sınır, alana özgü üst sınır olmadığını gösterir.
4. Gösterilen hesaptaki boş alanı `owner entitlement − usage across owned workspaces` ile hesaplayın.
5. Alan sınırı varsa gösterilen çalışma alanı sınırına göre kalan alanı `cap bytes − workspace used bytes` ile hesaplayın. Her GB için 1.073.741.824 bayt kullanın.
6. Negatif olmayan kalan değerlerden küçüğünü planlanan aktarımla karşılaştırın. Eşzamanlı yüklemeler için pay bırakın.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Kullanılan ve kullanılabilir alanı karşılaştırma: dosya.dev çalışma alanının dolu ve boş kapasite dökümü." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Kullanılan ve kullanılabilir çalışma alanı depolamasını karşılaştırma: dosya.dev alanının dolu ve boş kapasitesini gösteren döküm. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Kontrol edilecek diğer sınırlar

Kullanımın sınıra eşit olmasına izin verilir, ancak eşzamanlı bir kayıt sizinki bitmeden alan tüketebilir. Boş alan varken bile **Üye başına depolama alanı** sınırlayıcı olabilir. Dosya boyutu, uzantı kuralları, rol ve erişim bilgisi sınırları ayrıdır.

Görünen değerler yuvarlanır ve süren yazmaların ayırdığı geçici depolama paylarını içermez. Yükleme kontrolü hem alanın geçici payını hem de sahip genelindeki payların toplamını çıkarır. Bu yüzden görünen boş alan, kayıt anındaki kapasiteyi aşabilir. Sunucu, kaydederken ölçülen baytlara göre atomik karar verir. Bu hesap bir planlama verisidir, yer ayırmaz.

## Beklenen sonuç

Muhtemel hesap veya alan sınırını belirleyebilir, görünmeyen geçici paylar, eşzamanlı yazmalar ve diğer ilkeler için marj bırakarak planlanan baytların sığıp sığmayacağını tahmin edebilirsiniz.

## Sorun giderme

**Boş alan, sınır hesabından az.** Sahibi olduğunuz başka bir alan ortak hesap depolama hakkını tüketiyordur.

**Toplam boşluk olmasına rağmen yükleyici reddediliyor.** **Üye başına depolama alanı**, dosya boyutu ilkesi, rol sınırları ve kesin kota hatasını inceleyin.

**Hesaplama sırasında değerler değişti.** İki görünümü de yenileyip yeniden hesaplayın. Kapasiteyi okumak yer ayırmaz.

**Kontrol, arayüzün boş gösterdiğinden daha az baytı kabul ediyor.** Süren işlem, görünür kullanım toplamlarında olmayan alan veya sahip düzeyinde geçici pay tutuyor olabilir. Sonuçlanmasını bekleyip yeniden hesaplayın.

## İlgili kılavuzlar

- [Depolama dağılımını inceleme](/workspaces/storage-allocation)
- [Depolama kullanımını anlama](/uploading/storage-usage)
