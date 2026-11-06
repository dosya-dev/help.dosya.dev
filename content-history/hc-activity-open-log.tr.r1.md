---
{
  "articleId": "hc-activity-open-log",
  "locale": "tr",
  "revision": 1,
  "title": "Çalışma alanının etkinlik günlüğünü açın",
  "summary": "Tarayıcıda etkinlik günlüğünü açın. Erişimi ve sıralamayı doğrulayın. Sayıyı, sayfa denetimlerini, satır ayrıntılarını ve gizlilik sınırlarını okuyun.",
  "category": "workspaces",
  "articleSlug": "activity-open-log",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts ve apps/api/src/pages/api/activity.*.unit.test.ts içindeki yerel tarayıcı gezinmesi, etkinlik gösterimi, API yanıt düzenleme, sayfalama, izin denetimleri ve görünürlük testleri incelendi. Canlı ortamda doğrulama yapılmadı.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "çalışma alanı denetim günlüğünü açma",
    "dosya.dev etkinlik geçmişi",
    "çalışma alanı olay zaman çizelgesi",
    "denetim günlüğü izinleri"
  ],
  "sourceRevision": 5,
  "sourceHash": "c8dc379e5f3039ceb79a56e809c043593bd24ed89b8e2a359a9e443df0d9b7bb"
}
---
Tarayıcıdaki **Etkinlik günlüğü**, tüm çalışma alanının denetim akışıdır. Desteklenen işlemi kimin yaptığını, hangi işlemin kaydedildiğini, hangi erişilebilir kaynağı ilgilendirdiğini ve ne zaman olduğunu gösterir. Sayfayı açmak veya filtrelemek asıl olayı veya kaynağı değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-open-log-help-workflow-2026-10-14.webp" alt="dosya.dev tarayıcı Etkinlik günlüğünü açma, olay sayısını doğrulama ve izin verilen en yeni kayıtları okuma için dört aşamalı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Etkin çalışma alanından, toplamı ve sayfa konumu doğrulanmış, en yeni olayın önce geldiği etkinlik akışına erişim yolu. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Erişim ve platform kuralları

- Seçili çalışma alanı rolü **Etkinlik günlüğünü görüntüle** izni vermelidir. Yerleşik sahip ve yönetici rollerinde bu izin vardır. Özel rolde yapılandırılmış izin anahtarları belirleyicidir.
- Klasörle sınırlı üyelik tam günlüğü kullanamaz. Uç noktanın tüm çalışma alanı denetim izini güvenle tek alt ağaca daraltma yolu yoktur.
- Etkinlik erişiminde abonelik planı kontrol edilmez. Kullanılabilirliği üyelik, klasör kapsamı ve rol izinleri belirler.
- Tarayıcıda sayfa başına 30 olay gösterilir. Masaüstü Etkinlik ekranında 50 olay ve farklı, filtresiz arayüz vardır. Mobilin kendi Etkinlik ekranı ve filtre paneli bulunur.
- Ayrı **Ekip üyelerini görüntüle** izni, Üye filtresi için güncel üye listesinin tarayıcıya verilip verilmeyeceğini belirler. Olay akışının kendisini denetlemez.

## Adımlar

1. Tarayıcı uygulamasında oturum açıp geçmişine bakacağınız çalışma alanını seçin.
2. **Genel bakış** sayfasında **Etkinlik** kartını bulup **Tümü** seçeneğini seçin. Kart görünmüyorsa **Dosyalarda, ayarlarda, entegrasyonlarda ve yardımda arayın** alanına odaklanın, `Activity` yazıp eşleşen **Etkinlik** sonucunu seçin.
3. Sayfa başlığının **Etkinlik günlüğü** olduğunu doğrulayın. Altında tek olay için `N activity`, diğer toplamlar için `N activities` görünür.
4. **Yükleniyor…** yerine etkinlik toplamı görünmesini bekleyin. Hizmet olayları kaydedilen zamana göre azalan sırada döndürdüğünden ilk satır en yenidir.
5. Başlıktaki sayı 30'u aşıyorsa ok denetimlerini kullanın. Ortadaki etiket **Page X of Y** şeklindedir. Önceki sayfa oku 1. sayfada, sonraki sayfa oku son sayfada devre dışıdır.
6. Etkinlik satırını seçerek **Zaman** ve diğer ayrıntıları genişletin. Klavye odağı satırdayken Enter veya Boşluk da aynı açma/kapatma işlemini yapar.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Olay sayısı, üç filtre menüsü, denetim satırları ve önceki/sonraki sayfa denetimleriyle dosya.dev tarayıcı Etkinlik günlüğü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Yüklenen çalışma alanı denetim sayfasında işlemi yapan kişi, işlem, görünürse kaynak, göreli zaman, durum rozetleri ve sayfalama bulunur. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Satırda neler gösterilebilir?

Kapalı satırda işlemi yapanın adı, okunabilir işlem açıklaması, erişilebilir kaynak adı ve göreli zaman bulunur. Olaya göre **failure** veya **denied** rozeti, adına işlem yapılan kişi, web dışı kaynak, eski ve yeni ad, e-posta, çoklu dosya sayısı veya `via` değeri eklenebilir.

Genişletilen ayrıntılarda şunlar görünebilir:

- **Zaman**: yerel tarih/saat ve üzerinden geçen süre;
- **Nerede**: kaydedilmişse kaynak IP ve yaklaşık şehir veya ülke;
- **Cihaz**: kullanıcı aracısından belirlenen tarayıcı ve işletim sistemi;
- **Kaynak**, **Sonuç** ve varsa neden;
- **Kaynak**: görüntüleyen kişinin açabildiği sayfaya isteğe bağlı bağlantı;
- **Oturum**: olayda oturum kimliği varsa.

Yanıt sayfaya ulaşmadan önce gizlilik kuralları uygulanır. Sahipler ve yöneticiler görünür her satırın adli inceleme alanlarını alabilir. Ayrıcalıksız özel veya yerleşik rol, bu alanları kendi işlemlerinde alabilir. Başka üyenin IP, cihaz, konum, oturum ve istek kimliği ise kaldırılır. Görüntüleyenin açamadığı dosya veya klasör adları da çıkarılır. Olayın kendisi kalır.

Güncel tarayıcı paneli, izinli istemciye verilse bile **Request ID** alanını göstermez. Olayı bildirmeniz gerekiyorsa görebildiğiniz alanları saklayın.

Yeni olaylar açık olan listeye anlık eklenmez. Yakın zamandaki işlemin kaydedilmediğine karar vermeden önce tarayıcı sayfasını yeniden yükleyin, filtre değiştirin veya sayfalar arasında geçerek akışı yeniden isteyin.

## Beklenen sonuç

Mevcut çalışma alanında izin verilen denetim olayları en yeni önce gelecek şekilde görünür. Toplam tüm eşleşen satırları kapsar. Sayfa konumu gösterilen 30 satırlık bölümü belirtir. Olayı genişletmek yalnızca oturum açmış üye ve kaynak için izin verilen ayrıntıları ekler.

## Erişilemeyen günlüğü düzeltin

**Sayfada “Bu sayfaya erişiminiz yok.” görünüyor.** İstemci izin haritasını çözümlemiş ve **Etkinlik günlüğünü görüntüle** izni bulamamıştır. Çalışma alanı sahibinden veya yöneticisinden rolü güncellemesini isteyin.

**Hata kartında “Etkinlik günlüğü yüklenemedi” yazıyor.** Ayrıntıyı okuyun. Erişim/ağ sorununu düzeltip **Yeniden dene** ile tekrar deneyin. API yanıtında **You don't have permission to view the activity log** veya **Not a member** bulunabilir.

**Başarılı sayfada “Etkinlik bulunamadı” yazıyor.** Çalışma alanında eşleşen olay yoktur. Etkin filtre varsa **Filtreleri değiştirmeyi deneyin** de görünür. Günlüğü boş kabul etmeden önce **Filtreleri temizle** seçeneğini seçin.

**Kaynak adı veya adli inceleme alanı yok.** Bu, eksik denetim verisi yerine amaçlanan erişim sınırı olabilir. Görebildiğiniz işlem ve zamanı kullanın. Kısıtlı bilgileri incelemek için izinli sahip veya yöneticiden yardım isteyin.

## İlgili rehberler

- [Genişletilmiş etkinlik kanıtlarını okuma](/workspaces/activity)
- [Etkinlik günlüğünü görüntüle iznini kontrol etme](/workspaces/roles)
- [Etkinlik kategorilerini seçme](/workspaces/activity-filter-category)
- [İşlemleri çalışma alanı üyelerine göre izleme](/workspaces/activity-filter-member)
