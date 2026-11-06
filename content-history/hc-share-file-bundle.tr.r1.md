---
{
  "articleId": "hc-share-file-bundle",
  "locale": "tr",
  "revision": 1,
  "title": "Birden fazla dosyayı tek bağlantıyla paylaşın",
  "summary": "Aynı çalışma alanından en fazla 100 dosya seçip web’de tek dosya grubu URL’si oluşturun. Alıcı sayfasının tam olarak istenen dosyaları gösterdiğini doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts ve apps/api/src/lib/share/access.bundle-lock.unit.test.ts üzerinden kaynak kodu yerelde doğrulandı. Üretim durumu: dosya grubu oluşturulmadı.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "dosya grubunu paylaşma",
    "tek bağlantıyla birden fazla dosya",
    "bulutta dosya grubu",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Dosya grubu, seçili dosyaları tek URL ve erişim ilkesi altında toplar. Ayrı bağlantıları yönetmek zorsa web Dosyalar sayfasından oluşturun. Mobil oluşturma sayfası şu anda tek dosya veya klasör işler. Çoklu dosya grubu oluşturmak web’de yapılır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Çoklu dosya seçimi, tek Paylaş penceresi ve seçili dosyaları içeren alıcı sayfasıyla web dosya grubu akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bu dosyaları birlikte açacak tek adresi oluşturmadan tüm seçimi inceleyin. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Dosya grubu kuralları

Dosya grubu, aynı çalışma alanından 1–100 benzersiz, mevcut dosya içerir. Dosya ve klasörleri bir arada içeremez; üyenin atanmış alt ağacı dışındaki dosyayı içeremez. Dosyalar çubuğu karma seçimi önler. API ayrıca çalışma alanları karıştığında **All files must be in the same workspace**, eksik, yinelenen, silinmiş veya gizli seçimde **Some files were not found** döndürür.

Gönderende **Paylaşım bağlantısı oluştur** izni olmalıdır. Çalışma alanı ilkeleri bağlantı oluşturmayı kapatabilir, sekiz karakterli parola gerektirebilir veya süreyi kısaltabilir. Ücretsiz plan kullanıcısı beş etkin bağlantı tutabilir; seçici daha uzun istese de en fazla yedi gün alır.

## Adımlar

1. Web’de tüm öğelerin bulunduğu çalışma alanında **Dosyalar** bölümünü açın.
2. Yalnızca bu gönderimin dosyalarını seçin. Seçili tüm klasörleri çıkarın; klasör kendi bağlantısını kullanmalıdır.
3. Toplu **Paylaş** seçeneğini kullanın. Pencere hedefi **N dosya · tümü için tek bağlantı** olarak belirtmelidir.
4. URL’yi kendiniz göndermek için **Bağlantıyla**, en fazla 50 alıcı girmek için **E-postayla** seçin.
5. **Bağlantı süresi** ve isteğe bağlı parolayı ayarlayın. Belirli alıcı erişimi için e-posta sekmesinde **Yalnızca bu kişiler açabilir.** ayarını açın.
6. Göndermeden seçili sayıyı yeniden kontrol edin. **Bağlantı oluştur** veya **Gönder** seçin.
7. Yalnızca bağlantılı grupta adresi **Paylaşım bağlantısı oluşturuldu** sonucundan kopyalayın. E-postada **N alıcı ile paylaşıldı.** veya kısmi gönderim bildirimini bekleyin.
8. Dosya grubu URL’sini oturum açılmamış tarayıcıda açın. Görünen her dosya adını 2. adımdaki seçimle karşılaştırın.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Birden fazla dosyanın bağlantısı için toplam açılma, indirme ve dosya grubu erişim olaylarını gösteren paylaşım etkinliği ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya grubu tek paylaşım kaydı olarak izlenir. Bağlantı etkinliği birleşik gönderime erişimi kapsar. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Oluşturma sonrası neler değişir?

Grup üyeliği URL oluşturulurken kaydedilir; sonradan başka dosya seçmek eklemez. Kayıt, ilk üyeyi eski `file_id` alanında da tutar. İlk dosya tam kilitlenirse hedef denetimi tüm grubu **This content has been locked by its owner** ile reddeder. Sonraki üye tam kilitlenirse alıcı listesinden tek başına çıkar; doğrudan isteği **File not found or has been deleted** döndürür. İkisinde de adres değişmez. Alıcı e-postası ve bildirimler özgün gönderimi toplam dosya sayısıyla anlatmaya devam eder.

İsteğe dosya ulaşmazsa **file_ids array is required** döner. 101 veya fazlasında **Maximum 100 files per share link** görünür. Bu retlerde dosya grubu oluşturulmaz. Oluşturma sonrası tüm e-postalar hata verirse API **Could not send email** bildirir. Bağlantı zaten oluşmuş olabilir; yeniden denemeden **Paylaşıldı** bölümünü kontrol edin.

## Beklenen sonuç

Tek etkin URL, seçilen süre, parola ve alıcı ilkesi altında incelenen dosya grubunu açar. Paylaşıldı bölümü gönderimi dosya başına ayrı değil, tek grup bağlantısı olarak kaydeder.

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
