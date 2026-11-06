---
{
  "articleId": "hc-share-analytics-export",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım analizini güvenle kaydedin",
  "summary": "Bağlantı analizinin neden dışa aktarılamadığını, görünen 25 satırlık günlüğün neler içerdiğini ve hangi kanıtları güvenle kaydedebileceğinizi öğrenin.",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel analiz arayüzü, API, depo sözleşmesi ve hesap dışa aktarma oluşturucusuyla doğrulandı: apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts; apps/api/src/lib/account/export/report.ts. Üretimde dışa aktarma denenmedi. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/pages/share-analytics.tsx ve apps/api/src/pages/api/shares/[id]/analytics.ts. Bağlantı bazında dışa aktarma işlemi yoktur. Başlık, sınırlı görünen kanıtı elle kaydetmeyi anlatacak şekilde düzeltildi. Gövde talimatları ve ilk tam inceleme tarihi korundu. Üretimde dışa aktarma denenmedi.",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "analizi dışa aktarma",
    "CSV paylaşım raporu",
    "indirme etkinliği raporu",
    "dosya paylaşımı"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
dosya.dev şu anda tek bağlantının analizi için CSV, hesap tablosu veya indirme işlemi sunmaz. Tarayıcı sayfası inceleme içindir; erişim günlüğü yalnızca en yeni 25 olayı yükler. Ekran görüntüsünü veya kopyalanmış tabloyu tam dışa aktarma olarak sunmayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Paylaşılanlar, seçili bağlantı, aralık ve olay filtreleri, 25 satır sınırı ve kontrollü not almayı gösteren analiz kanıtı iş akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Seçili bağlantıyı tarayıcıda inceleyin. Yalnızca sayfanın sunduğu sınırlı kanıtı kaydedin; bağlantı bazında dışa aktarma denetimi yoktur. <a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web uygulamasında **Paylaşıldı → Paylaştıklarım** bölümünü açın. Dosya adı, bölge, geçerlilik süresi ve durumdan doğru satırı seçin. **Görüntülenme** hücresi tüm zamanların indirme sayısını da gösterir. Gerekiyorsa bu liste değerlerini şimdi kaydedin; analiz ayrıntısında iki sayaç da tekrarlanmaz.
2. Bir şey kaydetmeden URL şeridini ve başlığı kontrol edin. Dosya/klasör, paylaşan, oluşturulma zamanı ve **Etkin**, **Bitmek üzere**, **Süresi doldu** veya **İptal** durumu görünür. Dosya grubunda ilk dosyanın adı gösterilir. Benzer dosya grupları varsa bağlantı kimliğini saklayın.
3. **Zamana göre erişim** üzerinde **7 gün**, **30 gün** veya **90 gün** seçin. Yalnızca günlük **İlk açılmalar** ve **İndirmeler** grafiği değişir. Görünürlük başlığı, erişim, alıcı listesi ve erişim günlüğü toplamı bu aralığa daralmaz. Tüm zamanların görüntülenme ve indirme sayaçları **Paylaşıldı** satırında kalır.
4. **Erişim günlüğü** bölümünde **Tümü**, **Açılmalar** veya **İndirmeler** kullanın. Filtre, en yeni başta olmak üzere dönen 25 satırı tarayıcıda süzer; tüm eşleşen olayları istemez. Görünen satırları tüm zamanların toplamından ayırmak için **Gösterilen olaylar: X/Y** satırını okuyun.
5. Kanıt gerekiyorsa bağlantı kimliğini, durumu, grafik aralığını, açmadan kaydedilen tüm zamanların liste sayılarını, **Gösterilen olaylar: X/Y** satırını ve yalnızca gerekli görünen alanları kaydedin. Satırda **Zaman**, **Olay**, sekiz karakterlik kapalı **Ziyaretçi** değeri veya `unknown`, iki harfli ülke ya da eksik değer işareti ve çözümlenmiş **Cihaz** bilgisi bulunur.
6. `Y` 25’i aşıyorsa kaydı kısmi tarayıcı gözlemi diye işaretleyin. Ülke özetleri de yüklenen satırlardan gelir. Cihaz/tarayıcı erişimi ilk 5.000 tekil ziyaretçiye kadar kapsayabilir; sınır geçerliyse **İlk 5.000 ziyaretçi üzerinden sayıldı.** gösterilir.
7. **Kanıt notu:** Elle alınan analiz verilerini kuruluşun onayladığı özel sistemde saklayın. İnceleme dönemi bitince geçici kopyaları kaldırın. Ham IP adresleri gösterilmese de ziyaretçi tanımları, alıcı e-postaları ve zaman damgaları operasyonel veridir.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="İndirilebilir tam rapor yerine yalnızca tarayıcıda görülen kanıt kaynağı olarak açıklanmış paylaşım analizi özeti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Özet, belirli andaki incelemeyi destekler. Ancak en yeni 25 satırlık erişim tablosu tam olay geçmişini kanıtlayamaz. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Hesap dışa aktarması farklıdır

Hesap verisi arşivinde paylaşım bağlantısı ve dosya isteği kayıtları için `sharing.csv`, çalışma alanı denetim işlemleri için `activity.csv` bulunur. Analizdeki bağlantı bazlı `share_views` erişim günlüğü satırları dâhil değildir. Bu nedenle hesap arşivi oluşturmak, bağlantı analizi dışa aktarmasının yerini tutmaz.

Belirli alıcılara açık bağlantılar da her açılma veya indirme için alıcı kimliği vermez. Alıcı listesi, hangi adreslerin tek kullanımlık kodu kabul ettiğini kanıtlar. Kayıtlı görüntülenme satırında alıcı sütunu olmadığı için olay tablosu anonim kalır.

## Sayfa kullanılamıyorsa

**Bu paylaşım bağlantısı kullanılamıyor**; kaydın veya ilgili kaynağın silindiği, hedefin sizden gizlendiği, klasör kapsamınızın dışında kaldığı veya rolünüzün erişimi olmadığı anlamına gelebilir. Bağlantı sahibi **view_own_shares** kullanabilir. Ekip arkadaşının bağlantısı için **view_all_shares** gerekir. API retleri arasında **You don't have permission to view share links** ve **You don't have permission to view this share link** bulunur.

## Beklenen sonuç

İnceleyenin elinde, seçili bağlantıya ilişkin sınırları açıkça belirtilmiş bir gözlem kaydı bulunur. Yanlış bir “dışa aktarma” iddiası olmaz. Analiz sayfası dosya üretmez, alıcıyla iletişim kurmaz ve bağlantı ayarını değiştirmez.

## İlgili kılavuzlar

- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
- [Paylaşım erişim olayını inceleyin](/sharing/share-access-event)
- [İndirme olaylarını inceleyin](/sharing/share-review-download-events)
- [Çalışma alanı etkinliğini okuyun](/workspaces/activity)
