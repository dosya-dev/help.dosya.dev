---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "tr",
  "revision": 1,
  "title": "Hassas paylaşımı belirli alıcılarla sınırlayın",
  "summary": "Belirli e-postalara özel dosya paylaşımı oluşturun. Tek kullanımlık kod doğrulamasını uygulayıp iletilmiş URL’nin tek başına erişim vermediğini doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx ve apps/api/src/lib/share/recipients.ts üzerinden kaynak kodu yerelde doğrulandı. Üretim durumu: özel paylaşım gönderilmedi.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "belirli alıcılara özel paylaşım",
    "kısıtlı dosya bağlantısı",
    "alıcı e-posta doğrulaması",
    "güvenli dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
Kısıtlı dosya.dev bağlantısı hem URL hem davetli posta kutusunun kontrolünü gerektirir. Adres iletildiğinde başka kişiye erişim verilmemesi gerekiyorsa kullanın. Alıcının dosya.dev hesabı gerekmez; ama dosya baytları sunulmadan e-postayla gelen kodla doğrulamayı tamamlamalıdır.

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="Alıcı adresi girişinden yalnızca bu kişiler denetimine ve alıcının e-posta koduna özel paylaşım kurulumu." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tek paylaşım URL’sini davetli adres listesine bağlayın. Her açandan posta kutusu kontrolünü kanıtlamasını isteyin. <a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Alıcı kuralları

Oturum açmış gönderen, hedefin çalışma alanı kapsamında **Paylaşım bağlantısı oluştur** izni taşımalıdır. Bağlantı en fazla 50 benzersiz alıcı kabul eder. dosya.dev boşlukları siler, küçük harfe çevirir, yinelenenleri çıkarır ve bozuk adresleri reddeder. Dış kullanıcılar dosya.dev’in yönettiği `dosya.dev` posta kutularına gönderemez. **You can't send to dosya.dev email addresses** döner. Kendi doğrulanmış hesabı bu alan adını kullanan çalışanlar, iç gönderimde muaftır.

Kısıtlı seçenek e-posta yolundadır. Web’de **E-postayla** ve **Yalnızca bu kişiler açabilir.** kutusu, mobilde **E-postayla gönder** ve **Yalnızca bu kişiler açabilir** kullanılır. Düz bağlantı sekmesinden oluşturulan bağlantı herkese açıktır; davetli listesi yoktur.

## Adımlar

1. **Dosyalar** içinden tek dosya veya klasör için **Paylaş** penceresini açın. Web’de çoklu seçim de tek kısıtlı dosya grubu oluşturabilir.
2. Web’de **E-postayla**, mobilde **E-postayla gönder** seçin.
3. İstenen her adresi **Alıcılar** veya **Kime** altına ekleyin. Web, virgüllü yapıştırmayı ve Enter’ı; mobil virgül, noktalı virgül veya boşluğu kabul eder.
4. **Yalnızca bu kişiler açabilir.** ayarını açın. Açıklamanın tek kullanımlık kodla doğrulama ve iletilen bağlantının çalışmamasını belirttiğini doğrulayın.
5. Gereken süre, parola veya indirme ilkesini seçin. Parola eklenirse alıcı hem adres hem parola denetimini geçmelidir.
6. Web’de **Gönder**, mobilde **N kişiye gönder** seçin.
7. Listedeki test alıcısından e-postayı açıp aynı adresi göndermesini ve güncel altı haneli kodu girmesini isteyin.
8. Ayrı gizli pencerede listelenmemiş adres deneyin. İstek genel yanıt verir; adresin davetli olup olmadığını açıklamaz. Dosyayı açmamalıdır.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Kısıtlı bağlantı kişi simgesi ve davetli sayısıyla Paylaşıldı genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Paylaşıldı’da kişi simgesi ve sayı, belirli alıcılara açık bağlantıyı yalnızca URL’yi taşımanın yeterli olduğu bağlantıdan ayırır. <a href="/screenshots/share-links-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sonucu anlayın

Listedeki herkes aynı adresi alır ama bağımsız doğrulanır. **A private link needs at least one recipient email**, açabilecek kimsesi olmayan kilitli URL’yi önler. 50’den fazlada **A share link can have at most 50 recipients** döner. Web kısmi gönderimi **N alıcıdan X alıcıya gönderildi. Ulaşılamayanlar: ...** ile bildirir. E-postası gidenler erişimi korur; hata veren adresler yine bağlantının davetli listesinde kalır.

Doğrulanmış dosya.dev hesabı olan davetli kaydı **Paylaşıldı → Benimle paylaşılanlar** altında da görebilir. Listeye yalnızca hesap e-postası doğrulandıktan sonra erişilir. Paylaşım sayfasının kod denetiminin yerine geçmez.

## Beklenen sonuç

Listedeki alıcılar e-posta koduyla doğrulamayı geçip korunan öğeyi açabilir. Yalnızca iletilmiş URL’yi alan kişi, listede olmayan adresle denetimi geçemez.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Parola ekleyin](/sharing/password-link)
