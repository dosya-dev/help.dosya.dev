---
{
  "articleId": "hc-workspace-delete-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanını silmenin etkisini önizleyin",
  "summary": "Geri alınamaz bir silmeyi yanlışlıkla başlatmadan, 15 dakikalık e-posta kodunu istemeden önce kesin silme sayılarını ve engelleri inceleyin.",
  "category": "workspaces",
  "articleSlug": "workspace-delete-preview",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/delete-workspace-dialog.tsx, apps/api/src/pages/api/workspaces/[id]/delete-preview.ts, delete-request.ts, index.ts, workspace-operations/service.ts ve silme testleriyle yerel olarak doğrulandı. Üretimde hiçbir şey silinmedi.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "çalışma alanını silme önizlemesi",
    "çalışma alanı genel bakışı ve üyeler",
    "bulut depolama çalışma alanını silme",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "f69cf57662db5f5e6987f22d611a3e4b1d0b6675a553d05e36e5305c8d339226"
}
---
Silme önizlemesi, dosya.dev çalışma alanı silme akışındaki üç aşamalı kontrolün verileri değiştirmeyen ilk adımıdır. Onay kodu gönderilmeden önce risk altındaki verileri sayar ve engelleri belirtir.

Bu akışı yalnızca çalışma alanı sahibi açabilir. Yönetici veya özel rol, ayar izinleri olsa bile alanı silemez. Önizleme ve iptal hiçbir şeyi değiştirmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" alt="Çalışma alanı silme akışında etkilenen öğe sayıları, engeller, e-posta kodu ve tam adla onay adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İnceleme adımında durup dosya, depolama alanı, klasör ve kişi sayılarını karşılaştırın. **İptal**, kod oluşturmadan ve içerik silmeden pencereyi kapatır. <a class="workflow-map-full" href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-delete-preview-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Önizlemede sayılanlar

- **Kalıcı olarak silinen dosyalar**, etkin dosyaları ve çöp kutusunda hâlâ bulunan dosyaları kapsar.
- **Kazanılan depolama alanı**, bu dosyaların okunabilir birimde gösterilen toplam bayt miktarıdır.
- **Silinen klasörler**, silme işleminin bağlı verilerle birlikte kaldıracağı çalışma alanı klasör ağacını kapsar.
- **Erişimi sona erecek ekip üyeleri**, pencereyi açan sahip hariç diğer üyeleri sayar.
- Çalışma alanına bağlı paylaşım bağlantıları, dosya istekleri, yorumlar ve sürüm geçmişi de silinir.

Başka bir üye kaldığında veya bu, sahibin son çalışma alanı olduğunda silme engellenir. Önizleme, **has_members** için üyeleri kaldırma veya sahipliği devretme mesajı, **last_workspace** için önce başka bir alan oluşturma gerekliliği gösterir.

## Adımlar

1. İncelemek istediğiniz çalışma alanına geçip **Ayarlar → Kritik işlemler** bölümünü açın.
2. **Çalışma alanını sil** yanındaki **Sil** seçeneğini seçin. Yerine **Çalışma alanından ayrıl** veya **Sahipliği devret** kullanmayın. Etkileri farklıdır.
3. **Silinecekler sayılıyor…** işleminin bitmesini bekleyin. Önizleme yüklenemezse belleğinize dayanarak ilerlemek yerine gösterilen hatayı kullanıp yeniden yükleyin.
4. Çalışma alanı adını, dosya sayısını, toplam baytı, klasör sayısını ve diğer üye sayısını kendi envanterinizle karşılaştırın. Çöp kutusu bu toplamlara dahildir.
5. Her kırmızı engeli okuyun. Önizleme yüklenene ve engel listesi boşalana kadar **Devam et** devre dışı kalır.
6. Yalnızca etkiyi incelemek istiyorsanız **İptal** seçeneğini seçin. E-posta kodu oluşturulmaz, çalışma alanı kullanılabilir kalır.
7. Silmek istiyorsanız önce korunması gereken her şeyi dışa aktarın veya kopyalayın. Hedefteki baytları doğrulayın. Diğer üyeleri kaldırın. Son alan buysa sahibi olduğunuz başka bir çalışma alanı oluşturun.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Sahibin çalışma alanını silmesini engelleyen diğer tüm üyeleri belirlemek için kullanılan Ekip sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Kritik işlemler bölümüne dönmeden önce **diğer üyeler** engelini Ekip sayfasında giderin. Sahiplik devredilince önceki sahip bu alanı artık silemez. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Önizlemeden sonra devam ederseniz

1. **Devam et**, sahibin hesap e-postasına altı haneli kod ister. Mesajda çalışma alanı adı ile dosya, boyut ve üye değerleri tekrar belirtilir.
2. **Kod süresi ve yeniden gönderme sınırları:** Kod 15 dakika sonra geçersiz olur. Yeni istek için 60 saniye beklenir. Saatte en fazla beş silme kodu isteği yapılabilir. Her yeni istek, kullanılmamış eski kodu geçersiz kılar.
3. Altı hane girilince ad kontrolüne geçilir. Sunucu kodu yalnızca **Kalıcı olarak sil** gönderildiğinde doğrular.
4. Çalışma alanının adını tam olarak yazın. Uyuşmazlık, **The workspace name you typed does not match.** ile reddedilir ve kod deneme sayısını tüketmez.
5. **Deneme sınırı:** Her altı haneli gönderim karşılaştırmadan önce bir deneme tüketir. Beşinci deneme belirteci tüketir. Beşinci değer doğru olsa bile reddedilir. Ardından yeni kod isteyin.
6. **Kalıcı olarak sil**, mantıksal kaldırmayı başlatır. Çalışma alanı hemen kullanılamaz olur. Nesne temizliği arka planda sürebilir. Bu durumda arayüz **Çalışma alanı silinmeye başlandı** bildirir.

İşlem geri alınamaz. Dosyalar, klasörler, çöp kutusu, sürümler, paylaşımlar, dosya istekleri, yorumlar ve üyelikler ne sahip ne de dosya.dev desteği tarafından geri yüklenebilir. Denetim kanıtları, inceleme bütünlüğü için ayrı tutulur.

## Engelleri ve hataları giderin

**Bu çalışma alanında başka üyeler var.** Sahip dışındaki her üyeyi kaldırın veya sahipliği devredip kararı yeni sahibe bırakın. Sunucu bu koşulu silmeden hemen önce yeniden kontrol eder.

**Bu, tek çalışma alanınız. Önce başka bir tane oluşturun.** Sahibi olduğunuz ayrı bir çalışma alanı oluşturun. Başkasının alanında üye olmak, sahip olma koşulunu karşılamaz.

**A code was just sent. Check your inbox, or wait a minute to request another.** En yeni mesajı kullanın veya 60 saniye bekleyin. Tekrar tekrar kod istemek önceki değerleri geçersiz kılar.

**Your confirmation code has expired. Request a new one.** Doğrulama adımına dönüp bekleme süresinden sonra yeni kod isteyin.

**Workspace ownership or membership changed. Review the workspace and try again.** Atomik silme kontrolü eşzamanlı bir değişiklik yakaladı. Pencereyi kapatın, önizlemeyi yeniden yükleyip sayıları tekrar karşılaştırın.

**Failed to delete workspace. Please try again.** Silme işlemleri tamamlanmadı. Hesabı yeniden yükleyin. Yeniden deneme, ikinci silmeyi başlatmak yerine mevcut bekleyen veya tamamlanmış işlem kaydını döndürür.

## Beklenen sonuç

Yalnızca önizleme incelendiyse pencereyi kapatmak çalışma alanını ve sayılan tüm kaynakları olduğu gibi bırakır. Sahip tüm kontrolleri tamamlarsa alan erişimden kalkar, verileri geri yüklenemez. Arka plan temizliği, istek kabul edildikten sonra bitebilir.

## İlgili kılavuzlar

- [Çalışma alanı rolleri](/workspaces/roles)
- [Ekip üyelerini davet etme](/workspaces/invite-team)
