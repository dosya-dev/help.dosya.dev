---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "tr",
  "revision": 1,
  "title": "Üye yüklemesi kotaya ulaştığında yapılacaklar",
  "summary": "Üyenin depolama reddini alan ve hesap kapasitesiyle karşılaştırın. Yeniden denemeden önce doğru sınırda yer açın veya sınırı yükseltin.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts ve apps/api/src/lib/files/purge.ts ile yerel kaynak incelemesi yapıldı. Üretimde yükleme yeniden denenmedi.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "çalışma alanı depolama üye kotası",
    "Çalışma alanı depolama kontrolleri",
    "dosya.dev yardım",
    "ekip bulut depolaması"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Üye başına depolama alanı**, tek yükleyiciye yazılan baytları ölçer. Alan boş kapasite gösterirken bile o kişiyi engelleyebilir. Toplam çalışma alanı sınırından bağımsızdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Üye kuralı, çöp kutusuyla etkin kullanımın hemen azalması, genel kalıcı silme hesabı ve tek yeniden denemeyi gösteren dört adım." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Çöp kutusuna taşıma, yükleyicinin etkin toplamını hemen azaltır. Alan ve hesap depolamasında ise geri alınamaz kalıcı silmeye kadar sayılır. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Dosya boyutunu, etkin çalışma alanını, yükleyen hesabı ve tam hata mesajını kaydedin.
- Ayarları düzenleyende **Ayarlara erişim** ve **Üye başına depolama alanını değiştir** izinleri olmalıdır.
- Dosyayı çöp kutusuna taşımak, o dosyayı üyenin etkin dosya toplamından çıkarır. Alan ve hesap depolamasında ise kalıcı silmeye kadar sayılır. Kalıcı silme geri alınamaz.

## Adımlar

1. Yükleme hatasının alan veya hesap mesajı yerine **You’ve reached your _N_ GB per-member storage limit** olduğunu doğrulayın.
2. **Çalışma alanı ayarları → Üst sınırlar** bölümünü açıp **Üye başına depolama alanı** ve **Toplam depolama alanı sınırı** değerlerini okuyun.
3. Üyeye yazılan baytlarla gelen dosyanın toplam boyutunu üye başına sınırla karşılaştırın. 1 GB = 1.073.741.824 bayt kullanın.
4. Üye toplamını düşürmek için o yükleyiciye ait gereksiz dosyaları çöp kutusuna taşıyın veya izin verilen daha yüksek üye başına değer kaydedin.
5. Etkin satırlar veya kayıtlı sınır güncellenince yeniden deneyin. Yalnızca alan veya hesap sınırında da yer gerektiğinde çöp kutusunu kalıcı olarak boşaltın.
6. Tek başarısız yüklemeyi yeniden deneyip alan sahibinin kalan depolama hakkını aşmadan tamamlandığını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Üye yüklemesi kotaya ulaştığında: dosya.dev çalışma alanının dolu ve kullanılabilir depolama kapasitesi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Üye yüklemesi kotaya ulaştığında yapılacaklar: dosya.dev çalışma alanının dolu ve kullanılabilir kapasitesini gösteren döküm. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sınırların etkileşimi

Üye başına değer yükseltilirken sahibin plan depolama sınırı aşılamaz, toplam alan sınırı atlanamaz. Yükleme; erişim bilgisi, rol, dosya, üye, çalışma alanı ve hesap kontrollerinin tümünü karşılamalıdır.

Son ölçülen bayt rezervasyonu atomiktir. İki eşzamanlı yazma, aynı kalan alan kapasitesini birlikte alamaz. Başarılı yeniden deneme, kaydedilen baytlar kadar alan kullanımını artırır.

## Beklenen sonuç

Üyenin etkin kullanımı ve yeni dosyanın toplamı üye kuralına ve iki genel depolama sınırına sığdığında deneme başarılı olur. Çöp kutusu üye kuralını çözebilir, ancak genel sınırlar kalıcı silmeye kadar değişmez.

## Sorun giderme

**Aynı üye mesajı sürüyor.** Çöp kutusundaki dosyaların o üye tarafından yüklendiğini ve artık etkin olmadığını doğrulayın. Başkasının yüklediği dosyalar bu üyenin toplamını azaltmaz.

**Hata, alan veya hesap sınırı olarak değişti.** Üye sınırı çözülmüştür, ancak çöp kutusu genel toplamlarda sayılmaktadır. Gereksiz içeriği kalıcı olarak silin veya sınırlayıcı üst sınırı yükseltin.

**Yalnızca bir istemcide hata var.** O yüzeyde erişim bilgisine özgü dosya boyutu ve rol kullanım sınırlarını inceleyin.

## İlgili kılavuzlar

- [Depolama dağılımını inceleme](/workspaces/storage-allocation)
- [Depolama kullanımını anlama](/uploading/storage-usage)
