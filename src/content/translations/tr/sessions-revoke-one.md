---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "tr",
  "revision": 1,
  "title": "Tanımadığınız bir dosya.dev oturumunu sonlandırın",
  "summary": "dosya.dev mobil uygulamasında Oturumlar ekranından tanımadığınız tek cihazın oturumunu sonlandırın. Mevcut ve diğer tüm oturumlar açık kalır.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts ve packages/test-harness/tests/me-sessions.int.test.ts kaynaklarıyla yerel inceleme ve doğrulama yapıldı. Canlı hesaba veya hizmete istek gönderilmedi.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "tek dosya.dev oturumunu sonlandırma",
    "tanınmayan cihazdan çıkış",
    "mobil oturum güvenliği",
    "güvenli bulut depolama hesabı"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Yalnızca bir kaydı tanımıyorsanız ve oturum açmış diğer cihazlara güveniyorsanız tek cihazın oturumunu sonlandırın. dosya.dev mobil uygulamasında işlem mevcut cihaz dışındaki her satırda sunulur. Web'deki **Etkin oturumlar** sayfasında şu anda yalnızca **Diğer tüm oturumları sonlandır** vardır. Tek oturum için mobil uygulamadaki **Oturumlar** ekranını kullanın.

Listede tarayıcı oturumları ve mobil uygulama belirteçleri bulunur. Mobil uygulama kendi satırını **Bu cihaz** olarak gösterir ve bu satırda çıkış simgesini gizler. Böylece oturum sonlandırma işlemiyle mevcut cihazdan dolaylı olarak çıkış yapılamaz.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Mevcut cihazın oturumunu sonlandırmadan tanınmayan cihaz satırını bulup çıkış simgesini kullanmaya yönelik mobil Oturumlar akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Etiket ve etkinlik ayrıntılarıyla tanımadığınız cihazı belirleyin, ardından yalnızca o satırın çıkış simgesini kullanın. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar

1. dosya.dev mobil uygulamasında **Profil → Oturumlar** yolunu açın.
2. Önce **Bu cihaz** satırını bulun. Diğer oturumları bu satırla karşılaştırın.
3. Diğer satırlardaki cihaz adlarını ve üstveriyi karşılaştırın. Tarayıcı kayıtlarında tarayıcı, kayıtlı konum veya IP ve son etkinlik bulunabilir. Uygulama kayıtlarında **dosya.dev app** görünür.
4. Tanımadığınız tek satırdaki çıkış simgesini seçin. Erişilebilirlik etiketi **Sign out [device]** şeklindedir.
5. **Oturum kapatıldı** onay bildirimini bekleyin.
6. Listeyi yenileyin. Seçilen satır kaybolmalı, **Bu cihaz** ve diğer güvenilir satırlar kalmalıdır.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Tanımadığınız cihazı mevcut güvenilir dosya.dev oturumunuzdan ayırt etmenizi sağlayan etkin oturum ayrıntıları." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cihaz bilgilerini ve son etkinlik zamanını dikkate alın. Yalnızca benzer cihaz adlarına bakmayın. Aynı ad birden fazla tarayıcı profiline ait olabilir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/sessions-review-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Seçilen cihazda ne olur?

Tarayıcı oturumu sonlandırıldığında o oturum silinir ve kimlik doğrulama önbelleği temizlenir. Telefon belirteci sonlandırıldığında, belirteç ailesi ve bu ailenin oluşturduğu bağlı oturumlar da sonlandırılır. Files uzantısı erişimi buna dahildir. Seçilen cihazın korunan dosyalara veya hesap verilerine erişmek için yeniden oturum açması gerekir.

Sunucu mevcut tarayıcı veya mobil kimlik bilgisi için **Cannot revoke your current session. Use logout instead.** hatası verir. Eksik veya sonlanmış satırda **Session not found** döner. Başka hesaba ait oturum kimliği için de oturumun bulunamadığı bildirilir.

Oturumu sonlandırmak cihazda zaten bulunan yerel indirmeleri silmez. Satır kayıp veya çalıntı bir cihaza aitse hesap parolasını da değiştirin. Herkese açık bağlantıları, API anahtarlarını ve bağlı uygulamaları inceleyin.

## Sorun giderme

Uygulamada **Oturumlar yüklenemedi.** yazıyorsa **Tekrar** seçeneğini seçin. Web uygulamasında tek oturumu sonlandırma yoksa satırın korunduğunu varsaymayın. Mobil uygulamayı kullanın veya diğer tüm oturumları sonlandıran daha kapsamlı web işlemini seçin.

Oturumu sonlandırdıktan sonra satır geri gelirse kişi veya cihaz yeniden oturum açmıştır. Tanımadığınız oturum tekrar açılıyorsa bunu şüpheli etkinlik olarak ele alın. Kimlik doğrulama yönteminizi hemen güvenli hâle getirin.

## Beklenen sonuç

Seçtiğiniz cihaz **Oturumlar** listesinden çıkar ve yeniden kimlik doğrulaması gerekir. Mevcut cihaz ve seçmediğiniz diğer tüm oturumlar açık kalır.

## İlgili rehberler

- [Oturumları inceleme](/account/sessions)
- [Şüpheli etkinliğe müdahale](/account/suspicious-activity)
