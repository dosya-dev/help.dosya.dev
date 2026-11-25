---
{
  "articleId": "hc-remote-download-start",
  "locale": "tr",
  "revision": 3,
  "title": "Doğrudan URL ile uzaktan indirme başlatın",
  "summary": "Doğrudan HTTPS dosya URL adresiyle sunucu tarafı indirme başlatın. dosya.dev klasörünü seçin, izin, boyut, kota veya URL engelini çözün.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts ve apps/api/src/lib/ingest/register.ts kaynakları yerel olarak incelendi. Dış URL veya üretim alanından indirme yapılmadı.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "uzaktan indirme doğrudan URL",
    "sunucu tarafı dosya yükleme",
    "bulut depolama URL indirme",
    "dosya.dev uzaktan indirme sınırları"
  ],
  "sourceRevision": 5,
  "sourceHash": "bce11860e4f1f91270eb0ad8138e853e1c874c3a86abe57f0aef4ddc7ccff2bc"
}
---
Uzaktan indirme herkese açık HTTPS adresindeki dosyayı dosya.dev sunucularında indirip seçilen çalışma alanı klasörüne kaydeder. Aktarımda tarayıcı bağlantınız kullanılmaz. İş başladıktan sonra sayfayı kapatabilirsiniz.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Doğrudan HTTPS URL, Ana klasör veya seçili hedef, Dosyayı getir düğmesi ve kuyruk satırıyla uzaktan indirme başlangıcı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Doğrudan indirilebilir HTTPS nesnesini amaçlanan klasöre gönderin. dosya.dev'in sunucuda kuyruk işi oluşturduğunu doğrulayın. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Gereksinimler ve sınırlar

Rolünüz hedefe dosya eklemeye izin vermelidir. Klasörle sınırlı üyeler yalnızca izinli alt ağaca indirebilir. Alanın depolama kotası, dosya üst sınırı, izinli/engelli uzantılar ve kilitli yedek kuralları başlangıçta veya bitişte uygulanır.

Kaynak, genel adrese çözülen `https` URL olmalı, dosya baytlarını ve pozitif boyutu döndürmelidir. Google Drive veya Dropbox paylaşım sayfaları HTML olduğu için reddedilir. Doğrudan indirme adresi alın. dosya.dev en fazla **5 yönlendirme** izler, her hedefi özel adres denetiminden geçirir.

Bir alanda en fazla **3** uzak iş aynı anda çalışabilir. Alan kayan **24 saatlik** sürede **20** iş başlatabilir. Eski satırı gizlemek günlük kontenjanı boşaltmaz. Güçlü ETag ve aralık destekli kaynak **1 TB** kadar olabilir. Sürdürülemeyen kaynak **10 GiB** ile sınırlıdır. Daha düşük alan politikası ikisini de reddedebilir.

## Adımlar

1. Hedef alana geçip **Entegrasyonlar → Uzaktan indirme** açın.
2. Doğrudan URL adresini `https://example.com/big-file.zip` gösteren alana yapıştırın.
3. Alan kökü için klasör düğmesi **Ana klasör** kalsın veya **Klasöre indir** açmak için seçin. Mevcut klasörü seçip **Seç** düğmesine basın.
4. **Dosyayı getir** seçin. dosya.dev önce URL, bildirilen boyut, içerik türü, aralık desteği, kota ve alan politikasını sınar.
5. **İndirme başlatıldı** mesajını bekleyin. Mesajda **dosya.dev dosyayı sizin için indiriyor. Bu sayfayı kapatabilirsiniz.** yazar. **Queued** durumunda yeni satır oluşur.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="URL alanı, Ana klasör hedefi, Dosyayı getir denetimi ve iş tablosuyla dosya.dev Uzaktan indirme sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Başlangıç sayfası URL gönderimi, hedef seçimi ve ilk kuyruk durumunu alana özel tek görünümde birleştirir. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlangıç reddini çözün

- **İndirme başlatılamadı – You don't have permission to add files** mesajı, rolün veya hedefin değiştirilmesi gerektiğini belirtir.
- **That looks like a web page, not a file – paste a direct link to the file itself** mesajı, kaynağın HTML döndürdüğü anlamına gelir.
- **The server didn't report a file size, so this link can't be fetched** mesajı, dosya.dev'in gereken pozitif boyutu belirleyemediği anlamına gelir.
- **This address isn't allowed** mesajı, özel, geri döngü veya diğer yasak ağ hedeflerinin engellendiğini belirtir.
- **This file is too large to fetch** mesajı, aktarım stratejisinin devam edilebilir aktarımda 1 TB veya akışta 10 GiB sınırını aştığını gösterir.
- **Only 3 downloads can run at once - wait for one to finish** mesajı eşzamanlılık sınırını belirtir. **Daily limit of 20 remote downloads reached** uyarısı, ancak önceki başlatmalar son bir günlük zaman aralığının dışında kaldığında kalkar.
- **Folder not found in this workspace** mesajı, seçilen hedefin güncelliğini yitirdiğini, çöp kutusuna taşındığını veya başka bir çalışma alanında olduğunu belirtir.

Kayıtlı ad varsa `Content-Disposition`, yoksa son URL üzerinden gelir. En fazla 200 karakterlik tek yol parçasına temizlenir. Ad çakışırsa yeni dosyanın adına `report (2).pdf` gibi ek getirilerek mevcut dosya korunur. Var olan dosyanın üzerine yazılmaz.

## Beklenen sonuç

Başlangıç mesajı görünür. En yeni satır adı temizlenmiş dosyayı `queued` durumunda, sıfır aktarılmış bayt ve kayıtlı hedef alanla gösterir. İş **Tamamlandı** durumuna geçip sunucu tamamlanan nesneyi kaydetmeden Dosyalar içinde dosya görünmez.

## İlgili rehberler

- [Uzak URL adresinden indirin](/integrations/remote-download)
- [Depolama alanı sınırlarını anlayın](/uploading/storage-usage)
