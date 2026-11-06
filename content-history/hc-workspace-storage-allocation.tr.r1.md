---
{
  "articleId": "hc-workspace-storage-allocation",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı depolama dağılımını inceleyin",
  "summary": "Bir sonraki yüklemeyi hangi sınırın engelleyeceğini anlamak için hesap depolama hakkını, sahibi olduğunuz alanların kullanımını ve açık alan sınırlarını karşılaştırın.",
  "category": "workspaces",
  "articleSlug": "storage-allocation",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/lib/quota.ts, plans.ts, pages/api/workspaces/[id]/index.ts, settings.ts, apps/web/src/pages/settings.tsx ve create-workspace.tsx ile yerel olarak doğrulandı. Üretimde işlem yapılmadı.",
  "related": [
    "hc-workspace-policies",
    "hc-storage-usage",
    "hc-plan-upgrade-storage"
  ],
  "keywords": [
    "çalışma alanı depolaması",
    "depolama alanı dağılımı",
    "çalışma alanı sınırı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "347bbc368829ced0c1d53638a0a227ebbb8692964b6285d2a3bf39171ac1af17"
}
---
dosya.dev, bayt ekleyen işlemlerde iki depolama sınırı uygular: çalışma alanı sahibinin hesap depolama hakkı ve etkin alanın isteğe bağlı **Toplam depolama alanı sınırı** değeri. Yükleme ikisine de sığmalıdır.

Açık bir çalışma alanı sınırı, yüklemeyi sınırlar. Kapasite ayırmaz. Aynı sahibin sınırsız başka bir alanı, sahibin ortak hesap havuzunu yine tüketebilir. Tüm açık çalışma alanı sınırlarının toplamı, sahibin geçerli depolama hakkını aşamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" alt="Hesap genelindeki depolama hakkı ve kullanım ile bir alanın isteğe bağlı toplam depolama sınırını karşılaştırma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sınır değiştirmeden veya büyük aktarım planlamadan önce hesap havuzunda mı, çalışma alanı sınırında mı daha az boşluk kaldığını belirleyin. <a class="workflow-map-full" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Karşılaştırılacak değerler

| Görünen değer | Anlamı |
| --- | --- |
| Çalışma alanı genel bakışındaki **Depolama alanı** | Hesap genelindeki sınır, sahibi olduğunuz tüm alanlardaki kullanılan baytlar ve kalan depolama hakkı. Paylaşılan alanlar sizin havuzunuzu tüketmez. |
| **Depolama alanınızın kaynağı** | Güncel temel plan, uygun paketler, özel depolama, etkin lisans hakları ve davet kazancı depolaması. Toplamları uygulanan hesap sınırına eşittir. |
| Çalışma alanındaki **dolu** | Çöp kutusunda kalan içerik dahil, bu alana yazılan baytlar. |
| **Toplam depolama alanı sınırı** | Bu alan için isteğe bağlı üst sınır. Boş olması alana özgü sınır bulunmadığını gösterir. Hesap sınırı yine geçerlidir. |
| **Ayrılabilir alan** | Açık çalışma alanı sınırları arasında hâlâ dağıtılabilecek tam GB kapasitesi. Yüklenebilir boş alanla aynı değildir. |
| **Üye başına depolama alanı** | Tek yükleyiciye yazılan baytlara ek sınır. Toplam alan sınırından bağımsızdır. |

Ayarlar arayüzü bu değerleri **GB** olarak adlandırır. Uygulanan ölçü 1 GB = 1.073.741.824 bayttır. Sınırlar tam GB olarak saklanır. Yeni yüklemenin baytları sınırı aşacaksa yükleme reddedilir. Sınıra eşit olmaya izin verilir.

## Adımlar

1. Çalışma alanı değiştiriciyi açıp **Çalışma alanı genel bakışı** seçeneğini seçin.
2. **dolu**, **Boş alan** ve **Depolama alanınızın kaynağı** altındaki kaynak satırlarını not edin. Bu görünüm yalnızca sahibi olduğunuz alanları ölçer. **Sizinle paylaşılanlar** bölümündekiler kendi sahiplerinin depolamasını kullanır.
3. Sahibi olduğunuz hedef alanı seçip **Ayarlar → Üst sınırlar** bölümünü açın.
4. **Toplam depolama alanı sınırı**, **Üye başına depolama alanı** ve **Ayrılabilir alan** rozetini okuyun. Boş sınırlarla sıfır değerlerini birbirinden ayırın.
5. Alan sınırındaki boşluğu `cap bytes − workspace used bytes` ile, hesapta kalan alanı `account limit − usage across owned workspaces` ile hesaplayın.
6. Negatif olmayan sonuçların küçüğünü bu alanın kullanılabilir kapasitesi kabul edin. Başka bir yerdeki eşzamanlı yükleme, sonraki aktarımınızdan önce hesapta kalan alanı azaltabilir.
7. Sınır değişecekse tam sayı GB girip ilgili Kaydet düğmesini seçin. Yerleşik Sahip ve Yönetici rollerinde gerekli izin vardır. Özel rol için **Ayarlara erişim** ve **Toplam depolama alanı sınırını değiştir** gerekir.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Toplam depolama, üye başına depolama ve ayrılabilir GB değerlerinin incelendiği Üst sınırlar bölümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Etkin alanın üst sınır satırları, Çalışma alanı genel bakışında gösterilen sahip düzeyindeki depolama hakkından ayrıdır. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sınır değişince ne olur?

- Daha düşük sınırı kaydetmek, ayar önbelleği geçersiz kılındıktan sonra yeni bayt ekleyen işlemleri etkiler. Mevcut dosyalar silinmez.
- Güncel kullanım yeni sınırı zaten aşıyorsa Ayarlar uyarır: **Bu çalışma alanı … kullanıyor ve … GB sınırını aşıyor. Kullanım sınırın altına düşene kadar yeni yüklemeler engellenir. Çöp kutusunu boşaltmak alan açar.**
- Sınırı düşürmek, artık sığmayan bekleyen geçici depolama payını iptal edebilir. İptal, sınır değişikliğiyle birlikte kaydedilir.
- **Toplam depolama alanı sınırı** alanını temizlemek yalnızca alana özgü sınırı kaldırır. Sahibin planını büyütmez ve üye başına sınırı aşmaz.
- Diğer çalışma alanı yöneticilerine, yinelenenleri ayıklanmış ayar değişikliği bildirimi gider. İşlem çalışma alanı etkinliğine de kaydedilir.

## Dağılım hatalarını giderin

**All … GB of your plan is already allocated to workspace limits. Lower another workspace's limit or upgrade your plan.** Açık sınırlar tüm depolama hakkını kullanıyordur. Sahibi olduğunuz başka bir alandaki sınırı azaltın veya depolama ekleyin.

**You can allocate at most … GB more (… of … GB already allocated to workspace limits).** Kalan miktarı veya daha azını girin. Mevcut sınır değiştirilirken, yeni değer kontrol edilmeden önce eski sınır kullanılabilir kapasite hesabına geri eklenir.

**This workspace has a … GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** Yeterli çöp kutusu içeriğini kalıcı olarak silin, gelen aktarımı küçültün veya sınırı yükseltin.

**You've used … of … across all your workspaces.** Önce hesap depolama hakkı sınırlıyordur. Etkin alandan içerik kaldırmak ancak kalıcı olarak silmeden sonra yarar sağlar. Sahibi olduğunuz başka bir alana taşımak hesap kullanımını azaltmaz.

## Beklenen sonuç

Sonraki yüklemeden önce sınırlayıcı değeri belirleyebilirsiniz: sahibin depolama hakkı, alanın toplam sınırı veya üye başına sınır. Kaydedilen sınır yenilemeden sonra görünür. Küçük bir deneme yüklemesi, iki depolama sınırını da aşmadan doğru alandaki kullanımı artırır.

## İlgili kılavuzlar

- [Çalışma alanı ilkelerini ayarlama](/workspaces/policies)
- [Depolama kullanımını anlama](/uploading/storage-usage)
- [Depolama alanı ekleme](/account/upgrade-storage)
