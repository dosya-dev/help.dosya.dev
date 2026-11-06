---
{
  "articleId": "hc-unavailable-link",
  "locale": "tr",
  "revision": 1,
  "title": "Kullanılamayan paylaşım bağlantısında sorun giderin",
  "summary": "Herkese açık paylaşım iletisini süre, iptal, silme, kilit, alıcı kontrolü, parola, indirme kontrolü, bölge kuralı veya aktarım sınırıyla eşleştirin.",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde src/components/share/ShareShell.astro, src/lib/share-viewers/util.ts, apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/lib/share/access.ts, apps/api/src/lib/share/lock-gate.ts, apps/api/src/lib/share/egress.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/unlock.ts, apps/api/src/pages/api/files/[id]/lock.ts kaynakları yerel olarak incelendi. Herkese açık hata metinleri, kontrol sırası, 30 dakikalık parola/alıcı erişimi, yanlış parola sınırlaması, yalnızca yapılandırılmış tam kilit kaldırılınca/değişince hedefin açılması, üyeye özel bir saatlik kilit açmanın genel paylaşıma etkisizliği, iptal/süresi dolmuş ayrıntı işlemleri, geri alınamaz iptal, indirme sınırı metni, salt görüntüleme reddi, Ücretsiz planın UTC günü başına 10 GB sınırı ve klasör arşivi üst sınırları doğrulandı. Süresi dolmuş ve iptal edilmiş görüntüler incelendi; doğru kaldıkları görüldü.",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım bağlantısı kullanılamıyor",
    "paylaşım bağlantısının süresi doldu",
    "paylaşım bağlantısı iptal edildi",
    "dosya paylaşımı parola hatası",
    "özel alıcı doğrulaması",
    "indirme sınırına ulaşıldı",
    "salt görüntüleme paylaşım bağlantısı"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
Tam URL’yi gizli tarayıcı penceresinde açın. Çözümü sayfa başlığına veya indirme hatasına göre seçin. Sayfa açıkken indirme bilinçli olarak engellenebilir. “Bağlantı açılmıyor” ile “öğe indirilemiyor” durumlarını ayırın.

## Adımlar

### Alıcının ilk kontrolleri

1. Tam URL’yi yeniden kopyalayın. Uzun adres e-posta veya sohbette satırlara bölünebilir.
2. Eski parola/alıcı çerezi mevcut kontrolü gizlemesin diye gizli pencerede açın.
3. Tam başlık, ileti ve saati kaydedin. Özel URL’yi herkese açık paylaşmayın.
4. Göndereni ve istenen dosyayı güvenilir kanaldan doğrulayın.

### İletiyi nedeniyle eşleştirin

| Görünen | Anlamı | Sonraki işlem |
| --- | --- | --- |
| **Link expired** | Geçerlilik süresi doldu | Sahip hedefi **Dosyalar** bölümünde açıp **Paylaş** ile yeni bağlantı oluşturur |
| **Link revoked** | Sahip o belirteci kalıcı olarak bitirdi | Yeni paylaşım URL’si isteyin |
| **File deleted** | Hedef artık etkin dosya değil | Sahip öğeyi geri yüklemeli veya yeniden paylaşmalı |
| **Region restricted** | Alanın ülke ilkesi istek konumunu reddetti | Sahip izin/engel listesini incelemeli |
| **This file was shared privately** | Yalnızca adı belirtilen alıcı adresleri kabul edilir | Tam davetli adresi girip tek kullanımlık e-posta kodunu doğrulayın |
| **This file is password protected** | Ayrı paylaşım bağlantısı parolası gerekir | Gönderenin verdiği parolayı girin |
| **This content has been locked by its owner** | Paylaşımdan sonra hedefe/üst klasöre tam kilit kondu | Yetkili sahip yapılandırılmış **Tam kilit** ayarını kaldırmalı/değiştirmeli |
| **Link unavailable** | Belirteç, gizli hedef veya korunan durum hakkında ayrıntı verilemez | Sahipten **Paylaşıldı → Paylaştıklarım** üzerinden bağlantı ve öğeyi incelemesini isteyin |

Hem alıcı kısıtlı hem parolalı bağlantı önce alıcı e-postasını, sonra parolayı doğrulatır. Her başarılı erişim izni o tarayıcıda 30 dakika sürer. Başka tarayıcıda veya izin dolunca URL’yi açmak ilgili kontrolü tekrarlar.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="Sahibin paylaşım URL’sini iptal ettiğini belirten Link revoked başlıklı herkese açık dosya.dev sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong> o URL için kesindir. Erişim yeniden sağlanacaksa gönderen başka bağlantı oluşturup dağıtmalıdır. <a href="/screenshots/share-link-revoked-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


### Paylaşıldı bölümünde sahibin kontrolleri

1. **Paylaşıldı** bölümünde **Paylaştıklarım** seçeneğini seçin. Biten satırlar görünsün diye filtreyi **Tümü** yapın.
2. Öğeyi bulup bağlantı ayrıntısını açın. Gösterilen URL’yi alıcının kullandığı adresle karşılaştırın.
3. **Durum**, **Sona erme**, **Erişim**, **Parola** ve **İndirmeler** bilgilerini okuyun. Birden çok bağımsız bağlantı aynı dosya/klasörü hedefleyebilir.
4. Hedefi **Dosyalar** bölümünde açın. Etkin olduğunu, oluşturana göründüğünü ve tam kilidin altında olmadığını doğrulayın.
5. Kısıtlı bağlantıda davetli listesini inceleyin. Alıcı listedeki adresi kullanmalıdır. URL’yi iletmek listeye eklemez.
6. **Bağlantıyı kopyala** yalnızca etkin satırda kullanılır. İptal edilen bağlantının ayrıntıları **Yeni bağlantı oluştur** seçeneğini sunar. Süresi dolmuş ayrıntıda süre düzenleyici veya yeni bağlantı düğmesi yoktur. Hedefi **Dosyalar** bölümünde bulup **Paylaş** seçeneğini kullanın. Yeni URL’yi göndermeden gizli pencerede deneyin.

Hedefte veya üst klasörde yapılandırılmış **Tam kilit** kaldırılınca/değişince ya da hedefin gizliliği kaldırılınca, erişim her istekte kontrol edildiği için hâlâ etkin bağlantı yeniden çalışabilir. Üyenin parolayla açması o üyeye bir saatlik izin verir; yapılandırılmış kilidi değiştirmez veya anonim paylaşımı açmaz. İptal geri alınamaz. İptal edilen bağlantının ayrıntıları **Yeni bağlantı oluştur** seçeneğini sunar. Süresi dolmuş ayrıntıda yenisi **Dosyalar** içindeki hedeften oluşturulur.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Paylaşım URL’sinin artık kullanılamadığını belirten Link expired başlıklı herkese açık dosya.dev sayfası." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Süresi dolmuş URL yeni isteklere yanıt vermez. Sahip ayrıca silmedikçe çalışma alanı dosyası saklanır. <a href="/screenshots/share-link-expired-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>


## Sayfa açılıyor ama indirme başarısızsa

**`This file is view-only. Downloads are not allowed.`** Gönderen salt görüntülemeyi açmıştır. Desteklenen içerik tarayıcıda açılabilir ama asıl ek dosya verilmez. Yerel kopya gerekiyorsa indirmeye açık bağlantı isteyin.

**`This folder is view-only. Downloads are not allowed.`** Klasör sayfasına göz atılabilir ama gönderenin bağlantı kontrolü arşiv işlemini kapatmıştır.

**`This link has reached the number of downloads its sender allowed.`** İndirme üst sınırı tükenmiştir. Sayı atomik uygulanır. Sahip erişimi oluşturmalı/değiştirmelidir; alıcıdan tekrar tekrar denemesini istememelidir.

**`This link's owner has reached their free plan's daily share-transfer allowance.`** Ücretsiz plan sahipleri tüm herkese açık paylaşım bağlantıları için UTC günü başına 10 GB dışa aktarım sınırını paylaşır. Alıcı sıfırlanmadan sonra deneyebilir veya sahip günlük aktarım kotası olmayan paylaşım için yükseltebilir.

**`Too many files to archive at once (max 10000)` veya `Archive too large (max 5 GiB)`.** Klasöre erişilebilir ama genişletilmiş ağaç tek ZIP’e sığmaz. Sahibinden daha küçük klasör paylaşmasını veya paketlemesini isteyin.

Başarılı görüntüleme indirmeyi garanti etmez. Parola, alıcı ve etkin bağlantı kontrolleri sayfayı yetkilendirir. Baytların indirilip indirilemeyeceğini salt görüntüleme, bağlantı sınırı ve günlük aktarım hakkı belirler.

## Parola ve alıcı erişimini kurtarma

- Yanlış bağlantı parolası **Incorrect password** döndürür. Kilit açma yolu belirteç/IP başına 15 dakikada beş denemeye izin verir. Bağlantıda ayrıca ardışık hata kilidi vardır. Tahmini bırakıp güncel parolayı gönderene sorun.
- E-posta ve parola erişimi bağımsızdır. Birini tamamlamak diğerinin yerine geçmez.
- Adres davetli alıcıyla eşleşmelidir. Tek kullanımlık kod gelen kutusu denetimini kanıtlar; dosya.dev hesabı zorunluluğu oluşturmaz.
- Alıcı veya parola izni 30 dakika sonra dolar. Uzun oturumda yeniden sorulması bağlantının iptal edildiği anlamına gelmez.

## Beklenen sonuç

Alıcı etkin ve denenmiş URL ile istenen erişimi geri kazanır veya yalnızca sahibin düzeltebileceği tam nedeni alır. Sahip asıl URL’nin yeniden çalışıp çalışamayacağını ya da yeni bağlantı dağıtması gerektiğini bilir.

## Kurtarmanın geri alamayacakları

Sürenin dolması veya iptal kaynak öğeyi silmez. Bir bağlantıyı bitirmek aynı hedefe diğer etkin bağlantıyı bitirmez. Bu kontroller indirilmiş, dışa aktarılmış veya görüntüsü alınmış kopyayı da geri alamaz. Beklenmeyen erişimi bağlantı etkinliği ve özel destek ayrıntılarıyla inceleyin. URL hedef kitle dışına çıktıysa erişim bilgilerini gecikmeden yenileyin veya iptal edin.

## İlgili rehberler

- [Güvenli paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Bağlantı süresi belirleyin](/sharing/link-expiry)
- [Paylaşım URL’sini iptal edin](/sharing/revoke-link)
- [Belirli alıcılarla paylaşın](/sharing/named-recipients)
- [Bağlantıda indirmeyi kapatın](/sharing/share-disable-downloads)
- [Bağlantı etkinliğini inceleyin](/sharing/link-activity)
- [Paylaşım bağlantısı parolasını değiştirin](/sharing/share-change-password)
