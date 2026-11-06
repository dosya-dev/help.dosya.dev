---
{
  "articleId": "hc-share-review-download-events",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşımın dosya indirme olaylarını inceleyin",
  "summary": "En yeni 25 erişim satırını indirmeler için süzün. Seçilen aralık grafiğini Paylaşıldı listesinin sayılarıyla karşılaştırıp anonim kanıtları doğru yorumlayın.",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel analiz filtreleri, uç nokta sınırları, indirme sayımı, dosya grubu adlandırması ve kaynak kodu testleri üzerinden doğrulandı: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Üretim indirmeleri incelenmedi.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım indirme olaylarını inceleme",
    "paylaşım indirme günlüğü",
    "indirme etkinliği",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
**İndirmeler** olay filtresi tek bağlantının en yeni 25 erişim satırındaki indirmeleri gösterir. Dosya veya alıcıya göre süzemez. Satır indiren kişinin adını içermez.

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="Paylaşıldı satırının tüm zamanlar sayısını, aralık grafiğini, en yeni 25 olay filtresini ve anonim olay alanlarını birleştiren indirme inceleme akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Analizi açmadan önce liste satırının sayısını kaydedin. Grafikle yüklenen indirme satırlarını kendi kapsamlarında yorumlayın. <a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web uygulamasında **Paylaşıldı → Paylaştıklarım** bölümünü açıp doğru bağlantıyı bulun. **Görüntülenme** hücresinde tüm zamanların görüntülemesi, altında indirme sayısı görünür. Analizi açmadan indirme sayısını kaydedin. Dosya grubunda görünen ad ilk dosyadan alınır. İnceleme notunda bağlantı URL’sini veya kimliğini tutun.
2. **Bağlantı denetimleri → İndirmeler** ayarını kontrol edin. **İzinli**, alıcıların bağlantının güncel ilkesine göre indirebildiğini belirtir. **Salt görüntüleme**, alıcı arayüzünün bu işlemi sunmadığını belirtir. Geçmiş ilke İzinli dese bile süresi dolmuş veya geçersiz kılınmış URL yeni indirme sunamaz.
3. Analiz ayrıntısı tüm zamanların indirme sayısını, en fazla indirme ayarını veya `downloads_left` değerini göstermez. Tüm zamanların sayısını yeniden kontrol etmek için seçili **Paylaşıldı** satırına dönün.
4. **Zamana göre erişim** altında **7 gün**, **30 gün** veya **90 gün** seçin. **İndirmeler** çubukları o aralığın indirme olaylarını gösterir. İlk açılmalardan farklı olarak indirmeler ziyaretçiye göre tekilleştirilmez. Eski olaylar varsa liste satırının tüm zamanlar sayısından farklı olabilir.
5. **Erişim günlüğü** bölümüne gidip **İndirmeler** seçin. Tarayıcı yalnızca sayfa için alınmış en yeni 25 satırı süzer. “Tüm indirmeler” için sunucu isteği veya sonraki sayfa düğmesi yoktur. **Gösterilen olaylar: X/Y**, ilgili eski indirmelerin ekranda olmadığını gösterebilir.
6. Görünen her satırı **Zaman**, **Olay**, **Ziyaretçi**, **Ülke** ve **Cihaz** sütunlarını inceleyin. Olay **İndirildi** olmalıdır. Ziyaretçi, geri döndürülemeyen IP adresi özetinin sekiz karakterlik başı veya `unknown` değeridir. Ülke varsa uç sunucunun kodudur. Cihaz kullanıcı aracısı verisinden çıkarılır.
7. Olayı davet edilmiş e-postaya atamayın. Sınırlı paylaşımlarda **Davet edilenler → Doğrulandı**, hangi adreslerin tek kullanımlık kodu doğruladığını belirtir. Erişim günlüğü kaydı olayla adresi birleştirmez. Desteklenen alıcı filtresi veya alıcı başına indirme raporu yoktur.
8. **İndirmeler** seçilince satır kalmazsa “yüklenen 25 satırda yok” ile “hiç olmadı” ayrımını yapın. Seçili zaman çizelgesini ve **Paylaşıldı** listesindeki indirme sayısını karşılaştırın. Eski indirme satırları geçerli erişim günlüğü sayfasının dışında kalmış olabilir.
9. Beklenmeyen indirmede zamanı ve yaklaşık cihaz/ülke bağlamını bağlantının geçerlilik süresi, parolası, kitle modu ve **İzinli** veya **Salt görüntüleme** ilkesiyle karşılaştırın. Bundan sonraki erişim durdurulacaksa bağlantıyı geçersiz kılın. Bu işlem önceden indirilmiş kopyayı silemez.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Seçilen aralığın indirme çubuklarını, İzinli veya Salt görüntüleme ilkesini ve süzülmüş anonim satırları ayıran bağlantıya özel etkinlik özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Analiz grafiği yakın indirmelerin zamanını, yan panel ilkeyi, tablo ise yalnızca yüklenmiş olayların ayrıntılarını gösterir. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Erişim ve hatalar

Çalışma alanı rolünüzde oluşturduğunuz bağlantı için **view_own_shares**, başka kişinin bağlantısı için **view_all_shares** gerekir. Klasörle sınırlı üyeler yalnızca kendi alt ağaçlarındaki hedefleri inceleyebilir. Gizli hedefler, bilinmeyen bağlantıyla aynı bulunamadı yanıtını verir.

Analiz yüklenemezse sayfa **Bu paylaşım bağlantısı kullanılamıyor** der. **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** veya **You don't have permission to view this share link** görünebilir. Görünen bir satırı yeniden seçmek için **Paylaşılanlara dön** kullanın.

## Beklenen sonuç

Seçili paylaşımın görünen indirme satırlarını belirleyip seçilen aralık çubuklarından ve **Paylaşıldı** listesindeki tüm zamanlar sayısından farkını açıklayabilirsiniz. İnceleme anonim kalır. Toplam olay 25’i aşınca eksik olabilir.

## İlgili kılavuzlar

- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
- [Paylaşım erişim olayını inceleyin](/sharing/share-access-event)
- [Ziyaretçi sayılarını okuyun](/sharing/share-read-visitors)
- [Hassas içerik teslimini denetleyin](/sharing/audit-delivery)
