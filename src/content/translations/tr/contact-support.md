---
{
  "articleId": "hc-contact-support",
  "locale": "tr",
  "revision": 1,
  "title": "Yararlı bilgilerle destekle iletişime geçin",
  "summary": "Hesap sırlarını paylaşmadan inceleme yapılabilmesi için yeniden üretme adımları, güvenli tanılama bilgileri ve özel bilgileri gizlenmiş ekran görüntüleriyle destek talebi açın.",
  "category": "troubleshooting",
  "articleSlug": "contact-support",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-12 tarihinde mevcut İngilizce Get help sayfası, ayrı örnek hesap ve çalışma alanıyla yerel olarak doğrulandı. Görüntüde New ticket işlemi, teknik kategori, konu ve açıklama alanları, görsel eki denetimi, Open ve Closed sekmeleri doğrulandı. Web ve API kaynaklarında konu ve mesaj uzunlukları, mesaj başına en fazla üç PNG, JPEG, WebP veya GIF görseli ve her biri için en fazla 5 MiB (5.242.880 bayt) sınırı ile ayrı Report a bug tanılaması doğrulandı. Bilerek talep gönderilmedi, üretimde destek kaydı oluşturulmadı. Görsel ve tekrarlanan metinler rehberin mevcut görev adımları ve ekran görüntüsü konusu üzerinden incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı veya görseller değişmedi. Kesin ek sınırı MAX_BYTES = 5 * 1024 * 1024 (5.242.880 bayt), form hata metni ise “under 5 MB” şeklindedir.",
  "related": [
    "hc-failed-upload",
    "hc-sessions",
    "hc-navigate-web-app",
    "hc-two-factor"
  ],
  "keywords": [
    "destekle iletişime geçme",
    "destek talebi",
    "hata bildirimi",
    "tanılama bilgileri",
    "ekran görüntüsü ekleme",
    "teknik sorun",
    "güvenli destek bilgileri"
  ],
  "sourceRevision": 3,
  "sourceHash": "e45b8cd978121b701aaadc84f0af2775828f54c1d7094eb8fb3a7ff20c9e6fb2"
}
---
Özel hesap, fatura veya teknik sorular için dosya.dev uygulamasında oturum açıp **Yardım al** sayfasını kullanın. Yararlı talep, işi, beklenen sonucu, bunun yerine ne olduğunu ve ne zaman gerçekleştiğini açıklar. Sorunu yeniden oluşturmak için yeterli bağlamı verin. Parolaları, doğrulama kodlarını, anahtarları ve özel bağlantıları mesaja eklemeyin.

Birden fazla sayfa aynı anda çalışmıyorsa önce [status.dosya.dev](https://status.dosya.dev/) sayfasını kontrol edin. Bilinen bir olay davranışı açıklayabilir ve riskli bir işlemi tekrarlamanızı önleyebilir.

## Başlamadan önce

- Sorunun yaşandığı dosya.dev hesabında oturum açın. Talep bu hesaba bağlanır ve etkin çalışma alanı bilgilerini içerebilir.
- İşlemi yalnızca tekrarlamak güvenliyse bir kez daha deneyin. Ödemeyi, daveti, silmeyi veya büyük aktarımı tekrar tekrar göndermek yerine hatayı aynen kaydedin.
- Yaklaşık tarihi, saati ve saat dilimini not edin. Aralıklı sorunda en son ne zaman çalıştığını yazın.
- Eklemeden önce ekran görüntülerindeki özel bilgileri gizleyin. Özel dosya adlarını, e-posta adreslerini, paylaşım belirteçlerini, kurtarma kodlarını, ödeme bilgilerini ve ilgisiz içeriği kapatın.
- Parola, altı haneli doğrulama veya iki adımlı doğrulama kodu, kurtarma kodu, oturum çerezi, API anahtarı, WebDAV/S3 gizli anahtarı, özel paylaşım URL’si veya tam kart numarası göndermeyin.

## Adımlar: özel destek talebi açın

1. Web uygulamasında sağ üstteki profil menüsünü açıp **Yardım al** seçeneğini seçin.
2. **Yeni talep** seçeneğini seçin.
3. İşlemi ve sonucu belirten kısa bir konu yazın. Örneğin “Yeniden bağlanınca yükleme duruyor.” Sorunu belirtmeyen “Yardım” gibi konulardan kaçının.
4. Soruna en uygun kategoriyi seçin. Çalışmayan davranış için **Teknik sorun** kullanın. Hesap, fatura, özellik isteği veya diğer kategorilerden biri daha uygunsa onu seçin.
5. Açıklamaya işi, tam adımları, beklenen ve gerçekleşen sonucu, saati ve saat dilimini, uygulama veya tarayıcı ve işletim sistemi sürümünü, görünen hata metnini yazın.
6. Yalnızca denetimi veya hatayı bulmaya yardımcı olan, özel bilgileri gizlenmiş görseller ekleyin.
7. Mesajda gizli bilgi olup olmadığını inceleyip **Talep oluştur** seçeneğini bir kez seçin.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Kısa konu ve yeniden üretilebilir teknik sorun ayrıntıları yazılmış dosya.dev yeni destek talebi penceresi." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Yararlı bildirim işi, beklenen ve gerçekleşen davranışı, zamanı, ortamı ve hatayı belirtir. Örnek hesap ve bilgiler yerel test için kurgulanmıştır. Talep gönderilmemiştir. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Bu açıklama şablonunu kullanın

Uygun başlıkları kopyalayıp örnekleri değiştirin:

```text
Task: Upload a 2 GB sample file to Onboarding samples.
Steps: Open Uploads, choose the file, disconnect Wi-Fi, then reconnect.
Expected: The upload resumes.
Actual: The item remains paused.
Time: 12 Oct 2026, 14:20 AEST.
Environment: Chrome 140 on macOS 15.
Error: Upload paused.
Frequency: Reproduced twice with this sample file.
Already tried: Reloaded once and confirmed enough workspace storage.
```

Mümkünse zararsız bir örnek dosya adı kullanın. Sorunu yalnızca gizli bir dosya tetikliyorsa önce türünü ve yaklaşık boyutunu açıklayın. Destek, özel aktarım gerekip gerekmediğini söyleyebilir. Kaynak dosyayı sıradan ekran görüntüsü denetimine eklemeyin.

## Sorun türüne göre yararlı bilgiler

| Sorun | Ekleyin | Eklemeyin |
| --- | --- | --- |
| Yükleme veya indirme | Dosya türü, yaklaşık boyut, hedef, bağlantı değişikliği, ilerleme durumu, tam hata | Gizli dosya içeriği, imzalı indirme URL’leri, oturum çerezleri |
| Paylaşım bağlantısı | Sorunun oluşturma, açma veya indirmede oluştuğu, tarayıcı, geçerlilik süresi ayarı, saat | İlk mesajda özel bağlantı belirteci veya bağlantı parolası |
| Masaüstü senkronizasyonu | Masaüstü uygulama sürümü, işletim sistemi, senkronizasyon modu, ilgili göreli yol, son başarılı senkronizasyon | Adları, parolaları veya anahtar dosyalarını açığa çıkaran tam ana dizin yolları |
| API, WebDAV veya S3 | Protokol, istek yöntemi veya istemci, HTTP durumu, zaman damgası, özel bilgileri gizlenmiş istek tanıtıcısı | Authorization başlıkları, API anahtarları, gizli erişim anahtarları veya özel verili tam istek gövdeleri |
| Hesap erişimi | Hesap e-postası, oturum açma yöntemi, yaklaşık saat, görünen hata | Parolalar, doğrulama kodları, kurtarma kodları veya kimlik sağlayıcısı belirteçleri |
| Faturalandırma | Plan, fatura tarihi veya yalnızca gerektiğinde son dört hane, görünen hata | Tam kart numarası, güvenlik kodu veya banka erişim bilgileri |

## Talep ve ek sınırları

Konu en fazla 200, açıklama en fazla 10.000 karakter olabilir. Her mesaja en fazla üç görsel eklenebilir. PNG, JPEG, WebP ve GIF desteklenir. Her görsel en fazla 5 MiB (5.242.880 bayt) olabilir.

Görsel çok büyükse kırpın veya sıkıştırın. Denetim etiketi ve hata okunur kalsın. Görsel eki denetimi kısa ekran kaydı veya belge kabul etmez. Adımları metinle açıklayın. Gerekirse desteğin başka aktarım yöntemi istemesini bekleyin.

Ürün hatalarında Yardım al sayfasındaki **Hata bildir**, yapılandırılmış tanılama bilgileri toplayabilen ayrı bildirim akışını açar. Göndermeden önce bilgileri inceleyin. Destek görüşmesi veya hesaba özel yardım gerekiyorsa **Yeni talep** kullanın.

## Beklenen sonuç

Yeni talep, seçilen kategori ve ilk mesajınızla **Açık** altında görünür. Yanıtları okuyup istenen bilgileri aynı talebe eklemek için Yardım al sayfasına dönün. Sorun çözülünce görüşme **Kapalı** bölümüne taşınabilir.

## Güvenlik ve gizlilik sınırları

Destek ekibi inceleme için gizli kimlik doğrulama bilgilerine ihtiyaç duymaz. Geçerli bir yanıt parolanızı, iki adımlı doğrulama kodunuzu, kurtarma kodunuzu veya tam API gizli anahtarınızı istememelidir. Tanılama günlüğünde Authorization başlıkları, çerezler, özel URL’ler, yerel kullanıcı adları veya dosya yolları varsa yapıştırmadan önce çıkarın.

Ekran görüntüsü eki destek görüşmesine aittir ancak talebi işleyen çalışanlara bilgi gösterebilir. Yalnızca ilgili en küçük alanı ekleyin. Görsel sorunu yeniden oluştururken kurgusal veya özel bilgileri gizlenmiş veri kullanın.

## Sorun giderme

**Yardım al açılmıyor.** Oturumunuzun açık olduğunu doğrulayıp web uygulamasını bir kez yeniden yükleyin. Herkese açık durum sayfasını kontrol edin. Hesaba erişim çalışmıyorsa oturum açma veya doğrulama ekranındaki destek yolunu kullanın.

**Talep oluştur etkinleşmiyor.** Konuyu ve açıklamayı boş bırakmayın. Konu en fazla 200, açıklama en fazla 10.000 karakter olsun.

**Görsel reddediliyor.** Yalnızca PNG, JPEG, WebP veya GIF ekleyin. Her görselin boyutu en fazla 5 MiB (5.242.880 bayt) olsun; her mesaj en fazla üç görsel içersin.

**Sorun özel paylaşım bağlantısı veya API anahtarıyla ilgili.** Gizli bilgiyi yapıştırmayın. İşlemi, saati ve özel bilgileri çıkarılmış tanıtıcıyı açıklayın. Değer açığa çıktıysa hemen geçersiz kılın. Ardından desteğe yenisiyle değiştirildiğini bildirin.

**Aynı sorun için zaten talep var.** Geçmişi bir arada tutmak için o talebe yanıt verin. Tekrar talep açmak yerine yeni zaman damgalarını veya yeniden üretme sonuçlarını ekleyin.

**Tarayıcı veya uygulama hatasında ayrıntı görünmüyor.** Sayfayı veya özelliği, saati, sürümü ve son başarılı işlemi kaydedin. Tanılaması hatayı kapsıyorsa Hata bildir kullanın. Diğer durumda desteğe hangi ek günlüğü güvenle verebileceğinizi sorun.

## Sık sorulan sorular

### Sorunu yeniden oluşturabilmeleri için parolamı e-postayla göndermeli miyim?

Hayır. Desteğin parolanıza veya geçici kimlik doğrulama koduna ihtiyacı yoktur.

### Yüklenemeyen dosyayı ekleyebilir miyim?

Talep formu görsel kabul eder, her tür kaynak dosyasını kabul etmez. Türü ve boyutu açıklayıp özel bilgileri gizlenmiş ekran görüntüsü ekleyin. Asıl dosya gerekliyse desteğin onaylı özel aktarım yöntemi vermesini bekleyin.

### Güncelleme için başka talep açmalı mıyım?

Hayır. İnceleme ve zaman damgaları bir arada kalsın diye güncellemeyi mevcut Açık talebe ekleyin.

### Hangi zaman bilgileri yararlıdır?

Tarihi, yerel saati ve saat dilimini verin. Destek böylece işleminizi hizmet ve denetim kayıtlarıyla eşleştirebilir.

## İlgili rehberler

- [Hatalı veya kesilen yüklemeyi kurtarın](/troubleshooting/failed-upload)
- [Etkin oturumları inceleyin](/account/sessions)
- [Web uygulamasında gezinme](/account/navigate-web-app)
- [İki adımlı doğrulamayı açın](/account/two-factor)
