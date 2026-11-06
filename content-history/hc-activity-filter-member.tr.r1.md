---
{
  "articleId": "hc-activity-filter-member",
  "locale": "tr",
  "revision": 1,
  "title": "Etkinliği çalışma alanı üyesine göre filtreleyin",
  "summary": "Güncel çalışma alanı üyelerini seçip diğer filtrelerle birleştirin. Günlükte yalnızca seçilen kişilere atfedilen olayların göründüğünü doğrulayın.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts ve apps/api/src/pages/api/activity.confined.unit.test.ts içindeki yerel tarayıcı etkinlik denetimleri, API üye filtresi ve üye listesi denetimleri, yanıt gizliliği düzenlemesi, sayfalama kodu ve odaklı testler incelendi. Canlı ortamda doğrulama yapılmadı.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "denetim günlüğünü üyeye göre filtreleme",
    "çalışma alanı üye etkinliği",
    "denetim işlemini yapan filtresi",
    "çalışma alanı dosyasını kim değiştirdi"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
**Üye** filtresi, denetim akışını kayıtta işlemi yapan kişiye göre daraltır. Bir kişinin çalışma alanı işlemlerini inceleyin veya seçtiğiniz güncel üyeleri karşılaştırın. Rollerini, dosyalarını veya oturumlarını değiştirmez.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="dosya.dev Etkinlik'te çalışma alanı üyelerini seçme, filtreli toplamı kontrol etme ve satırın kime atfedildiğini doğrulama için dört aşamalı harita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Güncel üye listesinden yalnızca seçilen kişilerin eşleşen kayıtlarını içeren ilk sayfaya kadar üye filtresi yolu. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## İzinler ve seçilebilen üyeler

Ayrı denetim sayfasını açmak için **Etkinlik günlüğünü görüntüle** izni gerekir. **Üye** menüsünü doldurmak ayrıca **Ekip üyelerini görüntüle** izni ister. Bu menüde adlar ve e-posta adresleriyle çalışma alanı üye listesi bulunur. İlk izne sahip olup ikincisine sahip olmayan rol, izin verilen etkinlik satırlarını okuyabilir. **Üye** menüsü ise **Seçenek yok** ile açılır.

Üye seçicisi de günlük de abonelik düzeyini kontrol etmez. İki izin anahtarı ve klasör kısıtının bulunmaması bu akışın kullanılabilirliğini belirler.

Seçenekler, ada göre sıralanan güncel üyelerdir. dosya.dev üyenin adını, ad boşsa e-posta adresini gösterir. Ayrılan veya kaldırılan kişinin geçmiş olayları kalabilir. Ancak kişi artık seçilebilir üye listesinde değildir. Bu satırları zaman, kategori ve işlem üzerinden inceleyin.

Bir istek en fazla 50 seçili üye kimliği kabul eder. Büyük çalışma alanında 50'den fazla kişi incelenecekse incelemeyi daha küçük gruplara bölün. Böylece istediğiniz herkes sunucuya iletilir.

## Adımlar

1. Tarayıcı uygulamasında ilgili çalışma alanını seçin.
2. **Genel bakış** sayfasındaki **Etkinlik** kartında **Tümü** seçerek **Etkinlik günlüğü** sayfasını açın. Ya da üst çubukta `Activity` arayıp ilgili sayfa sonucunu açın.
3. **Üye** menüsünü seçin. Kısıt yoksa düğmede **Tüm üyeler** yazar.
4. İşlemlerini izlediğiniz kişiyi veya kişileri işaretleyin. Birden fazla kişi seçebilmeniz için menü açık kalır. Düğmede tek ad veya `N selected` görünür.
5. Sayfanın yenilenmesini bekleyin. Üye eklemek veya kaldırmak, Uygula adımı olmadan **Page 1** konumuna döndürür.
6. **Etkinlik günlüğü** altında her görünür satırda seçili kişilerden birinin adını doğrulayın. **Kategori** veya **İşlem** de etkinse satırın o koşulları da sağladığını kontrol edin.
7. **Etkinlik günlüğü** altındaki güncel toplamı okuyun. **(filtrelenmiş)**, üç menüden en az birinin sonuçları kısıtladığını belirtir.

**Üye** menüsünde seçtiğiniz kişilerden herhangi birine ait olaylar eşleşir. Menüler arasındaki koşullar ise birlikte sağlanmalıdır. İki üye ve **Paylaşım** seçimi, seçilen kişilerden birinin paylaşım kategorisi olaylarını gösterir. Tarayıcıda her sayfa en fazla 30 eşleşen satır içerir.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Kategori ve İşlem arasındaki Üye seçicisi ve olay satırlarında kişi adlarıyla dosya.dev tarayıcı çalışma alanı Etkinlik günlüğü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>**Üye** menüsü güncel üye bilgilerini kullanır. Sonuçtaki denetim satırları en yeni önce sırasını ve erişime göre düzenlenen ayrıntıları korur. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Sayı, seçilen güncel üyelerden birine atfedilen ve etkin **Kategori** ile **İşlem** koşullarını da sağlayan tüm denetim olaylarını kapsar. Görünür bölüm sayfa 1'den başlar. Satırlar zamana göre azalan sıralarını korur.

Kişiye göre filtrelemek, o kişi hakkında görebileceklerinizi genişletmez. Sahipler ve yöneticiler mevcut adli inceleme alanlarını görebilir. Günlük erişimi olan diğer rollere, başka üyenin olayı kaynak IP, cihaz, konum, oturum ve istek kimliği kaldırılarak verilir. Erişilemeyen dosya veya klasör adları da gizlenir.

## Eksik üyeleri veya olayları bulma

**Üye menüsü “Seçenek yok” ile açılıyor.** Rolde **Ekip üyelerini görüntüle** ve **Etkinlik günlüğünü görüntüle** izinlerinin ikisini de doğrulayın. Etkinlik satırları yine yüklenebilir.

**Eski üye yok.** Seçici mevcut çalışma alanı üyeliklerinden oluşturulur. **Üye** filtresini temizleyin. **İşlem** veya **Kategori** ile daraltıp dönen satırlardaki geçmiş kişiyi belirleyin.

**Listede “Etkinlik bulunamadı” yazıyor.** **Filtreleri temizle** seçeneğini seçin. Daha küçük kişi grubu seçip diğer koşulları birer birer ekleyin. Boş sonuç mesajı sorgunun başarılı olduğunu gösterir; istek hatası değildir.

**“Etkinlik günlüğü yüklenemedi” görünüyor.** Bağlantıyı kontrol edip **Yeniden dene** seçeneğini seçin. Klasörle sınırlı hesap, tüm çalışma alanı uç noktasında **Not a member** alır. Sayfayı kullanmak için kısıtlanmamış üyelik gerekir.

## İlgili rehberler

- [Görünen denetim üstverisini anlama](/workspaces/activity)
- [Çalışma alanı rol erişimini ayarlama](/workspaces/roles)
- [Çalışma alanının tam günlüğüne ulaşma](/workspaces/activity-open-log)
- [Sonuçları belirli işlemlerle sınırlama](/workspaces/activity-filter-action)
