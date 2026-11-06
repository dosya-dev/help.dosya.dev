---
{
  "articleId": "hc-batch-add-group",
  "locale": "tr",
  "revision": 1,
  "title": "Gruba birden fazla dosya ekleyin",
  "summary": "Tek öğelik işlemleri tekrarlayarak dosyaları bir dosya.dev grubuna ekleyin. Yinelenen kayıt, erişim, klasör kısıtlaması ve toplu işlem sınırlarını öğrenin.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts ve apps/api/src/pages/api/groups/index.ts üzerinden yerel doğrulama yapıldı. Üretim ortamında grup güncelleme yeniden denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "toplu gruba ekleme",
    "toplu dosya işlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
dosya.dev içinde şu anda toplu **Gruba ekle** komutu yoktur. Web ve mobil akışlar her istekte tek `file_id` veya tek `folder_id` gönderir. Bu nedenle birden fazla dosya tek tek atanmalıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Gruba atama akışı: tek öğenin Gruba ekle penceresini açın, grubu seçin, başarıyı bekleyin, her öğe için tekrarlayıp üyelikleri kenar çubuğunda doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gruba atama akışı: tek öğenin Gruba ekle penceresini açın, grubu seçin, başarıyı bekleyin, her öğe için tekrarlayıp üyelikleri kenar çubuğunda doğrulayın. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Başlamadan önce

- Hedef grubu aynı çalışma alanında oluşturun. Grup adları en fazla 100 karakter olabilir.
- Çalışma alanının üyesi olmalı, hedefi görebilmeli ve kişiye özel grubun sahibi olmalısınız. Klasöre kısıtlı üyelikte hedefler atanan alt ağaçla sınırlıdır.
- Öğe eklemek, düzenleme amacıyla üstveriyi değiştirir. Buluttaki nesneyi taşımaz, kopyalamaz, yeniden adlandırmaz, paylaşmaz veya silmez.

## Adımlar

1. Web **Dosyalar** bölümünde ilk öğenin bağlam menüsünü açıp **Gruba ekle** seçin. Toplu grup işlemi bekleyerek birden fazla satır seçmeyin.
2. **Gruba ekle** penceresinde **Grup seçin:** satırındaki adı denetleyin. Ardından istediğiniz grubu seçin.
3. **Gruba eklendi** mesajını ve **dosya gruba eklendi. Grup: grup-adı.** ayrıntısını bekleyin.
4. İncelediğiniz her ek dosyada bu işlemleri tekrarlayın. Her istek bağımsız sonuçlandığından kontrol listesi tutun.
5. Grubu kenar çubuğundan açıp öğelerini kontrol listesiyle karşılaştırın. Belirsiz sonucu yeniden denemeden önce yenileyin.
6. Mobilde tek öğenin panelini açın. **ad öğesini gruba ekle** seçeneğini kullanıp mevcut grubu veya **Yeni grup** seçin. Hedef yine tek öğedir.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Gruplar kenar çubuğunu ve iki öğeli Q4 Launch grubunu gösteren Acme Studio dosya.dev Dosyalar listesi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Tek öğelik atamaları tekrarladıktan sonra görünür **Q4 Launch** grubunda ve kenar çubuğundaki iki öğesinde doğrulayın. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

### Hatalar ve kısmi sonuçlar

Hiç grup yoksa web uygulaması **Grup yok** ve **Henüz grup yok. Kenar çubuğundan bir grup oluşturun.** gösterir. Liste yüklenemezse **Hata oluştu. Yeniden deneyin.** ve **Gruplarınız yüklenemedi.** görünür. Atama yapılamazsa **Gruba eklenemedi: dosya.** gösterilir. Yinelenen kayıt için API 409 ile `File already in this group` döndürür. Web uygulaması ise genel bildirim gösterebilir.

Her dosya ayrı istek olduğundan kesinti işlemlerin bir kısmını tamamlanmamış bırakabilir. Başarılı eklemeler korunur. Grubu doğrulayıp yalnız eksik öğelerle devam edin. Sonradan üyelik kaldırmak saklanan dosyayı değil, grup listesini değiştirir.

## Beklenen sonuç

Seçilen grup, ayrı bir istekle başarıyla eklenen her dosyayı yinelenen üyelik olmadan içerir. Kaynak öğelerin tümü özgün klasörlerinde kalır. Baytları ve izinleri değişmez.

## İlgili kılavuzlar

- [Dosyaları düzenleyin](/files/organize-files)
- [Birden fazla dosya seçin](/files/select-multiple-files)