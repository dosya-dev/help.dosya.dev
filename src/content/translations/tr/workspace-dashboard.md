---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanı genel bakışını okuyun",
  "summary": "Hesap düzeyindeki genel bakıştan toplam depolama alanını, kaynaklarını, sahibi olduğunuz alanların kullanımını ve paylaşılan üyelikleri doğru okuyun.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts ve lib/workspace-dashboard.ts dosyaları, anlık görüntü ve birim testleriyle incelendi. Dağıtım yapılmadı, üretim verilerine erişilmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "çalışma alanı genel bakışı",
    "çalışma alanı genel bakışı ve üyeler",
    "bulut depolama çalışma alanı kullanımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
Hesap düzeyindeki **Çalışma alanı genel bakışı** iki soruyu yanıtlar: Çalışma alanlarınızda toplam ne kadar depolama alanına sahipsiniz ve diğer sahipler sizinle hangi çalışma alanlarını paylaşıyor? Son etkinlikleri veya üye sayısını göstermez.

Bu sayfa için yalnızca oturum açmış olmanız gerekir. Bir satırı açtığınızda çalışma alanına özgü izinler yine geçerlidir. Paylaşılan bir çalışma alanında rolünüz **Sahip**, **Yönetici**, **Üye**, **Görüntüleyen** veya **Özel rol** olabilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Hesap genel bakışında toplam depolama alanı, kaynakları, sahip olunan alanlar ve diğer sahiplerin paylaştığı alanlar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**Depolama alanı** bölümünü kaynak dökümüyle birlikte okuyun. Sahibi olduğunuz alanların kullanımını, **Sizinle paylaşılanlar** altındaki yalnızca üyelik gösteren satırlardan ayırın. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Genel bakış bölümleri

| Bölüm | Gösterdiği bilgiler |
| --- | --- |
| **Depolama alanı** | Sahibi olduğunuz tüm çalışma alanlarının kullandığı baytlar, boş baytlar ve geçerli hesap sınırı. Boş alan hiçbir zaman sıfırın altında gösterilmez. |
| Bölümlü kullanım çubuğu | Sahibi olduğunuz her alanın kullanılan kısımdaki payı. Alan satırında yazan yüzde, o alanın kullanımının toplam depolama hakkına bölünüp tam yüzdeye yuvarlanmasıyla hesaplanır. |
| **Sahip olduğunuz çalışma alanları** | Alan adı, simgesi, kullanılan baytlar ve hesap sınırınızdaki yüzdesi. Bir satır seçildiğinde o çalışma alanı etkinleşir ve ana Genel bakış sayfası açılır. |
| **Depolama alanınızın kaynağı** | Temel plan ve uygun ek depolama, özel paket, etkin lisans ve davet kazancı satırları. Bayt değerlerinin toplamı **Depolama alanı** toplamına eşittir. |
| **Sizinle paylaşılanlar** | Başkasının sahibi olduğu alanlar, sahip adı ve sizin rolünüz. Dosya baytları o sahibin hesabına yazılır ve bilerek sizin toplamınıza dahil edilmez. |

Yanıt özeldir ve 60 saniyeye kadar önbellekte tutulabilir. Bu nedenle yeni tamamlanan yükleme, silme, plan uzlaştırması veya lisans değişikliğinin genel bakışa yansıması için bu süreden sonra yenileme gerekebilir.

## Adımlar

1. Kenar çubuğundaki çalışma alanı değiştiriciyi açıp **Çalışma alanı genel bakışı** seçeneğini seçin.
2. **Depolama alanı** bölümünde `used`, `free of` ve toplam değerlerini ve çubuğun altındaki yüzdeyi not edin.
3. **Depolama alanınızın kaynağı** altındaki satırları toplayın. Toplam, gösterilen toplama eşit olmalıdır. Sıfır baytlık isteğe bağlı kaynak gösterilmez.
4. **Sahip olduğunuz çalışma alanları** bölümünü inceleyin. Renkli bölümlerin üzerine gelerek veya okuyarak sahip olduğunuz alanların dolu çubuğa katkısını görebilirsiniz.
5. **Sizinle paylaşılanlar** bölümünü ayrı değerlendirin. Alt açıklama şöyledir: **Bu çalışma alanları sizin değil, sahiplerinin depolama alanını kullanır.** Sahip adı ve rol, görünen bir alanın havuzunuzda neden hiç bayt kullanmadığını açıklar.
6. Sahibi olduğunuz veya paylaşılan bir satırı yalnızca adını ve simgesini kontrol ettikten sonra seçin. Tıklamak etkin çalışma alanını değiştirir ve o alanın Genel bakış sayfasını açar.
7. Sınırı belirleyen, sahip düzeyindeki toplam ise **Daha fazla depolama alanı al** seçeneğini kullanın. Faturalandırma açılır. Yazmayı engelleyen açık bir çalışma alanı sınırıysa o alanın **Ayarlar → Üst sınırlar** bölümünü kullanın.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Genel bakıştan sonra seçili çalışma alanını ve üye rollerini doğrulamak için kullanılan Ekip görünümü." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Genel bakış, üyeliği ve sahip bilgilerini listeler. Tek tek üye ayrıntıları gerektiğinde seçili çalışma alanında Ekip sayfasını açın. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Uyuşmayan değerleri açıklayın

**Paylaşılan çalışma alanı kullanımda görünmüyor.** Bu beklenen durumdur. Alan, sahibinin havuzunu kullanır. Sahip ve rolünüzün gösterildiği **Sizinle paylaşılanlar** bölümüne bakın.

**Sahibi olduğum alanın yüzdesi, kullanılan baytlardaki payından küçük görünüyor.** Satırdaki yüzde, payda olarak toplam depolama hakkını kullanır. Her renkli bölüm ise çubuğun zaten kullanılan kısmının bir payını doldurur.

**Süre dolunca bir kaynak satırı kayboldu.** Ücretsiz veya plan süresi dolmuş hesapların kaynak dökümünden ücretli ek depolama ve özel paket satırları çıkar. Kullanılmış etkin lisansların baytları ve uygun davet kazancı depolama alanı ayrı hesaplanır.

**Değerler hemen değişmedi.** Özel yanıtın 60 saniyelik önbellek süresinin geçmesini bekleyin, ardından bir kez yeniden yükleyin. Değer hâlâ eskiyse aktarımı yeniden denemeden önce çalışma alanını açıp depolama görünümüyle karşılaştırın.

**Çalışma alanının genel bakışı yüklenemedi** Oturumun hâlâ geçerli olduğunu doğrulayın ve sayfayı açmayı yeniden deneyin. Kapasite kararlarında eksik veya boş bir görünüme dayanmayın.

## Beklenen sonuç

Depolama hakkı kaynaklarının toplamı toplam sınıra, sahibi olduğunuz alanların baytları kullanılan değere eşittir. Paylaşılan üyelikler, istekte bulunan hesabın depolama hesabına katılmaz. Bir satır açıldığında adını ve sahibini kontrol ettiğiniz çalışma alanı etkinleşir.

## İlgili kılavuzlar

- [Çalışma alanı rolleri](/workspaces/roles)
- [Ekip üyelerini davet etme](/workspaces/invite-team)
