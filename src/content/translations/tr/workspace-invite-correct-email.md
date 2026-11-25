---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "tr",
  "revision": 3,
  "title": "Yanlış e-posta adresine gönderilen çalışma alanı davetini düzeltin",
  "summary": "Yanlış bekleyen daveti geçersiz kılın, eski bağlantısının kullanılamadığını doğrulayın. Doğru adres ve rolle yeni davet oluşturun. Kişi katıldıktan sonra klasör erişimini ayrıca ayarlayın.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Mevcut web Ekip sayfası, bekleyen davet denetimleri, davet geçersiz kılma API’si, davet oluşturma akışı ve izin kontrolleri 2026-10-14 tarihinde yerel ürün kodu ve ilgili testlerle incelendi. Mevcut arayüz bekleyen alıcı adresini yerinde düzenlemez. Ekran görüntüleri yalıtılmış çalışma alanı verileridir.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "yanlış çalışma alanı daveti e-postası",
    "ekip daveti adresini düzeltme",
    "dosya.dev davetini geçersiz kılma",
    "güvenli çalışma alanı daveti",
    "doğru üyeyi davet etme"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
Bekleyen dosya.dev davetinin alıcı adresi yerinde düzenlenemez. Yanlış e-postaya gönderildiyse önce daveti geçersiz kılın, ardından doğrulanmış adrese yeni davet oluşturun. Böylece iki adreste birden geçerli erişim bağlantısı bulunmaz.

## Başlamadan önce

- Kenar çubuğunun üstünde etkin çalışma alanını doğrulayın.
- Doğru adresi alıcıyla güvenilir bir görüşmeden edinin.
- Kişiye verilecek rolü ve varsa klasör sınırını kaydedin.
- Kopyalanan davet URL’lerini süreleri dolana, kabul edilene veya geçersiz kılınana kadar erişim bilgisi olarak değerlendirin.

## Adımlar: Yanlış daveti geçersiz kılma

1. İlgili çalışma alanında **Ekip** bölümünü açın.
2. **Bekleyen davetler** altında yanlış e-postayı bulun. Benzer adlı bir daveti geçersiz kılmamak için davet edeni, rolü ve geçerlilik süresini karşılaştırın.
3. O satırda **Geçersiz kıl** seçin.
4. **Daveti geçersiz kıl** içinde gösterilen adresi okuyup işlemi onaylayın.
5. **Davet geçersiz kılındı** onayını bekleyin; satırın Bekleyen davetlerden kaybolduğunu doğrulayın.
6. Eski bağlantı kopyalandıysa veya başka yere gönderildiyse gizli pencerede açın. Daveti kabul etmeye artık izin vermemelidir.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="dosya.dev Ekip sayfasının Pending invites listesinde alıcı e-postası, rol ve davet denetimleri." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geçersiz kılmadan önce <strong>Bekleyen davetler</strong> içindeki yanlış adresi ve rolü eşleştirin. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Düzeltilmiş daveti oluşturma

1. **Çalışma alanına davet et** seçin.
2. Doğrulanmış e-posta adresini aynen girin.
3. İstenen rolü seçin. Klasör erişimini kişi çalışma alanına katıldıktan sonra ayrıca ayarlayın.
4. Daveti gönderip doğru adres için tek yeni satır oluştuğunu doğrulayın.
5. Alıcıdan kabul etmeden önce çalışma alanı adını ve rolü doğrulamasını isteyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="dosya.dev çalışma alanı davet iletişim kutusunda e-posta ve rol denetimleri." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Yeni daveti göndermeden önce yeni e-posta adresini ve rolü yeniden kontrol edin. <a href="/screenshots/workspace-invite-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yanlış davet geçersiz kılınır; eski URL’den kabul edilemez. Bekleyen davetlerde doğru adres için doğru rolü içeren tek yeni davet bulunur. Klasör erişimi, kişi çalışma alanına katıldıktan sonra ayrıca ayarlanır.

## Sınırlar ve önemli ayrıntılar

- Daveti geçersiz kılmak, onu önceden kabul etmiş hesabı kaldırmaz. **Üyeler** bölümünü ayrı inceleyin.
- Özel rolü olan kişiler, yalnızca bu rol `invite_members` iznine sahipse davet edebilir veya daveti geçersiz kılabilir.
- Yanlış adres mevcut dosya.dev hesabına aitse bu kişiye uygulama içi geçersiz kılma bildirimi gidebilir.
- Davetin süresinin dolması adresi düzeltmez. Yanlış kişinin posta kutusuna erişebildiği durumda daveti gecikmeden geçersiz kılın.

## Sorun giderme

**Yanlış adres zaten üye.** Üye satırını, klasör erişimini ve etkinliği inceleyin. Erişim istenmiyorsa üye kaldırma akışını izleyin.

**Geçersiz kılma yok veya reddediliyor.** Çalışma alanını ve davet izninizi doğrulayın. Sahibinden veya izni olan yöneticiden daveti geçersiz kılmasını isteyin.

**Yeni davet de yanlış görünüyor.** Kabul edilmeden geçersiz kılın. Adresi dosya.dev dışında doğrulayın.

## İlgili rehberler

- [Bekleyen davetleri inceleme](/workspaces/workspace-pending-invites)
- [Davet bağlantıları oluşturma ve denetleme](/workspaces/invite-links)
- [Üye klasör erişimini belirleme](/workspaces/folder-access)
