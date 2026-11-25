---
{
  "articleId": "hc-revoke-link",
  "locale": "tr",
  "revision": 2,
  "title": "Paylaşım bağlantısını geçersiz kılın",
  "summary": "Paylaşıldı bölümünde bağlantıyı bulun, geçersiz kılın ve eski URL’nin alıcılara kapandığını kontrol edin.",
  "category": "sharing",
  "articleSlug": "revoke-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-10 tarihinde gerçek web uygulamasında yalıtılmış yerel API ile bağlantıyı geçersiz kılma doğrulandı. Onay tamamlandı ve Paylaşıldı bağlantıyı Geçersiz kılındı gösterdi. Görseller onay ve sonuç durumunu gösterir. Erişim ve izin kuralları güncel ürün davranışıyla kontrol edildi. Üretim akışı denenmedi.",
  "related": [
    "hc-create-link",
    "hc-folder-link",
    "hc-password-link"
  ],
  "keywords": [
    "geçersiz kılma",
    "paylaşım",
    "bağlantı",
    "paylaşımı durdurma",
    "erişimi kaldırma",
    "paylaşılanlar"
  ],
  "sourceRevision": 1,
  "sourceHash": "0d793c3ddda2615806f5ca62d4c5ca749d74ae6ebe7e327cc866a513493059a5"
}
---
**Paylaşıldı** açıp **Paylaştıklarım** altında bağlantıyı bulun. **Paylaşım bağlantısını geçersiz kıl** kontrolünü seçip **Geçersiz kıl** ile onaylayın. Bağlantı geçersiz olur. Alıcılar bu URL’yle yeni erişim sağlayamaz.

## Başlamadan önce

- [dosya.dev uygulamasında](https://app.dosya.dev) oturum açıp bağlantının ait olduğu çalışma alanını seçin.
- Bağlantıyı yönetme izniniz olmalı. Yalnızca kendi paylaşımlarını görebilen rol, oluşturduğu bağlantıları geçersiz kılabilir. Tüm paylaşımları görebilen rol, klasör erişimi sınırları içinde diğer bağlantıları da yönetebilir.
- Durduracağınız bağlantıyı tam olarak belirleyin. Dosya veya klasörün birden fazla bağlantısı olabilir. Birini geçersiz kılmak diğerlerini etkilemez.
- İşlem geri alınamaz. Öğeyi tekrar paylaşmak için yeni bağlantı oluşturup yeni URL’yi alıcılara göndermelisiniz.

## Adımlar

1. Ana gezinmeden **Paylaşıldı** açın veya [Paylaşıldı](https://app.dosya.dev/shared) sayfasına gidin. Bu, bağlantı yönetim sayfasıdır. Dosyalar içindeki **Paylaşılanlar** filtresi farklı bir dosya görünümüdür.
2. **Paylaştıklarım** seçin. **Benimle paylaşılanlar**, başkalarından aldığınız paylaşımları listeler. Gönderenin Geçersiz kıl işlemini sunmaz.
3. **Etkin** veya **Süresi dolmak üzere** ile listeyi daraltın. Öğeyi bulmak için **Ada veya kişiye göre filtreleyin…** de kullanabilirsiniz. Durumdan emin değilseniz **Tümü** seçin.
4. Dosya veya klasör adını, bağlantı durumunu ve geçerlilik süresini kontrol edin. Aynı öğeye birden fazla bağlantı gidiyorsa gönderdiğiniz URL’ye uyanı bulun. Etkin satırdaki **Paylaşım bağlantısını kopyala** kontrolüyle geçersiz kılmadan önce URL’yi karşılaştırın.
5. Satırın üzerine gelin veya klavyeyle işlem kontrollerine odaklanın. Sağdaki, erişilebilir adı **Paylaşım bağlantısını geçersiz kıl** olan X düğmesini seçin. Öğenin adına tıklamak paylaşım ayrıntılarını açar.
6. **Paylaşım bağlantısı geçersiz kılınsın mı?** iletişim kutusunda gösterilen adı kontrol edin. Onaylamak için **Geçersiz kıl**, bağlantıyı açık bırakmak için **İptal** seçin.
7. **Bağlantı geçersiz kılındı** mesajını bekleyin. **Geçersiz kılındı** filtresiyle satırı bulup durumunu doğrulayın.
8. Eski URL’yi yeni bir gizli tarayıcı penceresinde açıp kullanılamadığını doğrulayın. Paylaşımı bütünüyle durdurmak istiyorsanız öğenin diğer etkin bağlantılarını da inceleyip geçersiz kılın.

<figure class="help-screenshot">
  <a href="/screenshots/revoke-confirm-2026-10-10.webp">
    <img src="/screenshots/revoke-confirm-2026-10-10.webp" alt="project-notes.txt paylaşım bağlantısı onayı. 1, İptal yanındaki Geçersiz kıl düğmesini gösterir." width="439" height="222" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Öğe adını kontrol edin. Bağlantıyı durdurmak için Geçersiz kıl seçin. <a href="/screenshots/revoke-confirm-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/revoked-links-2026-10-10.webp">
    <img src="/screenshots/revoked-links-2026-10-10.webp" alt="İşlem sonrası Paylaşıldı sayfası. 1 Geçersiz kılındı filtresini, 2 project-notes.txt dosyasının Geçersiz kılındı durumunu gösterir." width="1160" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Geçersiz kılındı filtresini seçin. <strong>2.</strong> Bağlantının Geçersiz kılındı durumunda olduğunu kontrol edin. <a href="/screenshots/revoked-links-2026-10-10.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption>
</figure>

## Beklenen sonuç

Seçili bağlantı **Geçersiz kılındı** olarak işaretlenir ve eski URL’yle yeni erişim vermez. Asıl dosya veya klasör çalışma alanında kalır. Rolünüz ve çalışma alanı ilkesi izin veriyorsa başka bağlantı oluşturabilirsiniz.

Geçersiz kılma yalnızca o bağlantıyla erişimi etkiler. Çalışma alanı üyeliğini kaldırmaz. Alıcının önceden indirdiği, kaydettiği veya görüntüsünü aldığı kopyaları geri çekmez.

## Sınırlamalar

- Geçersiz bağlantıyı geri alma veya yeniden etkinleştirme yoktur. Ayarları değiştirmek ya da eski URL’yi yeniden göndermek onu geri getirmez.
- Satırdaki Geçersiz kıl kontrolü etkin ve süresi dolmak üzere olan bağlantılarda görünür. Süresi dolmuş veya geçersiz bağlantılar zaten kullanılamazdır, burada kontrol gösterilmez.
- Alıcı, **Benimle paylaşılanlar** bölümünden başkasının bağlantısını geçersiz kılamaz. Erişimi değiştirmek için sahibine başvurun.
- İşlem, süren indirmeyi kesmeyi veya alıcının cihazındaki sayfa ya da kopyayı kaldırmayı garanti etmez. Sonucu yeni bir istekle doğrulayın.

## Sorun giderme

**Bağlantıyı bulamıyorum.** Çalışma alanını kontrol edin. **Paylaştıklarım** seçip aramayı temizleyin ve **Tümü** kullanın. Rolünüz yalnızca kendi bağlantılarınızı gösteriyor olabilir. Paylaşımı yalnızca aldıysanız gönderene başvurun.

**Geçersiz kıl düğmesi yok.** Satırın üzerine gelin veya kontrollerine odaklanın. İşlemler sağda görünür. Durumu kontrol edin. Süresi dolmuş ve geçersiz bağlantılarda bu işlem yoktur. İzinleriniz veya klasör erişiminiz değiştiyse çalışma alanı sahibine sorun.

**Uygulama Geçersiz kılınamadı gösteriyor.** Yeniden denemeden Paylaşıldı’yı yenileyip durumu kontrol edin. Başka izinli kişi işlemi yapmış veya asıl kaynak artık kullanılamıyor olabilir. Etkin bağlantıda hata sürerse çalışma alanı adı, zaman ve hatayla [özel destek kanalına](https://app.dosya.dev/support) başvurun. Gizli URL’leri gerektiğinde yalnızca özel destekle paylaşın.

## Sık sorulan sorular

### Bağlantıyı geçersiz kılmak asıl dosyayı siler mi?

Hayır. O bağlantının erişimi değişir. Dosya veya klasör çalışma alanında kalır.

### Aynı URL’yi tekrar kullanabilir miyim?

Hayır. İstediğiniz ayarlarla [yeni paylaşım bağlantısı](/sharing/create-link) oluşturup yeni URL’yi gönderin.

### Bağlantı geçersizken biri dosyaya neden hâlâ erişebiliyor?

İndirilmiş kopyası, başka etkin paylaşım bağlantısı veya doğrudan çalışma alanı erişimi olabilir. Eski URL’yi yeni gizli pencerede doğrulayın. Ardından o kişi için diğer erişim yollarını inceleyin.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturma](/sharing/create-link)
- [Klasörü bağlantıyla paylaşma](/sharing/folder-link)
- [Paylaşım bağlantısına parola ekleme](/sharing/password-link)
- [Geçersiz kılmayı da içeren mevcut klasör paylaşma eğitimini izleyin](https://dosya.dev/tutorials/share-a-folder-with-a-link/)
