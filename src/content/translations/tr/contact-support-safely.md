---
{
  "articleId": "hc-contact-support-safely",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev destek talebine hangi bilgileri eklemelisiniz?",
  "summary": "Tam zaman, adımlar ve özel bilgileri gizlenmiş kanıtlarla dosya.dev destek talebi hazırlayın. Parolaları, kurtarma kodlarını ve API anahtarlarını paylaşmayın.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/support.tsx içindeki Get help ve New support ticket arayüzü, apps/web/src/components/support/attach-images.tsx ek doğrulaması ve apps/api/src/lib/validation-policy.generated.ts talep uzunluğu doğrulaması yerel olarak incelendi. Ek sınırı MAX_BYTES ve ortak MB sabitiyle aynı: 5 MiB (5.242.880 bayt).",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "dosya.dev destek talebine eklenecek bilgiler",
    "güvenli destek talebi bilgileri",
    "destek ekran görüntüsünde özel bilgileri gizleme",
    "API anahtarlarını destekle paylaşmayın"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
**Profil → Yardım al** üzerinden talep göndermeden önce işlemi, tam zamanı ve saat dilimini, beklenen ve gerçekleşen sonucu, istemci sürümünü ve görünen hatayı kaydedin. Mesajdan ve eklerden parolaları, oturum açma kodlarını, kurtarma kodlarını, API anahtarlarını, çerezleri ve özel bağlantı belirteçlerini çıkarın.

Hesaba özel yardım için oturum açarak **Yardım al** sayfasını kullanın. Talep sürecinin tamamı için [dosya.dev desteğiyle iletişim rehberini](/troubleshooting/contact-support) izleyin.

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="Kısa konu, teknik sorun kategorisi ve yeniden üretilebilir sorun ayrıntıları içeren dosya.dev yeni destek talebi formu." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Hesabınızla ilgili özel görüşme için yeni destek talebi formunu kullanın. Talep oluşturmayı seçmeden önce konuyu, açıklamayı ve her görseli inceleyin. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: yararlı destek bilgilerini hazırlayın

1. **Profil** menüsünden **Yardım al** sayfasını açıp **Yeni talep** seçeneğini seçin.
2. **Konu** alanında tamamlanamayan işi ve sonucu tek satırda belirtin.
3. Açıklama alanında soruna yol açan işlemleri sırasıyla yazın.
4. Farkı göstermek için **Beklenen** ve **Gerçekleşen** satırları ekleyin.
5. Açıklamaya tarih, yerel saat ve saat dilimini ekleyin. Aralıklı sorunda işlemin en son ne zaman çalıştığını da yazın.
6. dosya.dev uygulaması veya tarayıcı sürümüyle işletim sistemini ekleyin.
7. Belirteçleri, özel URL’leri ve kişisel verileri çıkarıp hata metnini aynen açıklamaya yapıştırın.

Sorunu güvenle yeniden oluşturabiliyorsanız zararsız bir örnek kullanın. Yükleme veya indirme sorununda dosya türünü, yaklaşık boyutu, hedefi ve görünen ilerleme durumunu ekleyin. Protokol veya API sorununda istek yöntemini, HTTP durumunu, zaman damgasını ve özel bilgileri çıkarılmış istek tanıtıcısını ekleyin.

## Çıkarmanız gereken bilgiler

Parola, doğrulama kodu, iki adımlı doğrulama kodu, kurtarma kodu, oturum çerezi, API anahtarı, S3 gizli anahtarı, WebDAV erişim bilgisi, özel paylaşım URL’si veya tam kart numarası göndermeyin. dosya.dev desteği, talebi incelemek için gizli kimlik doğrulama bilgisine ihtiyaç duymaz.

Gizli bilgi taslakta veya ekran görüntüsünde görünüyorsa eki kaldırıp metindeki bilgiyi gizleyin. Bilgiyi zaten gönderdiyseniz veya açığa çıktıysa önce geçersiz kılın ya da yenisiyle değiştirin. Ardından desteğe değiştirildiğini bildirin. Hesabınızdaki erişimi tanımıyorsanız [şüpheli etkinlik müdahale adımlarını](/account/suspicious-activity) izleyin.

## Özel bilgileri gizlenmiş ekran görüntüsü hazırlayın

- Yalnızca sorunu açıklamak için gereken denetimi, durumu veya hatayı görüntüleyin.
- Özel dosya adlarını, e-posta adreslerini, yerel kullanıcı yollarını, ödeme bilgilerini ve bağlantı belirteçlerini kapatın.
- Eklemeden önce özel bilgileri gizlenmiş görseli tam boy inceleyin.
- Desteğin sorunlu adımı bulabilmesi için etiket ve hata okunur kalsın.

Talep formu mesaj başına en fazla üç PNG, JPEG, WebP veya GIF görseli kabul eder. Her görsel en fazla 5 MiB (5.242.880 bayt) olabilir. Formdaki sınır metni “Her görselin boyutu 5 MB'tan küçük olmalı.” şeklindedir. Güvenli kanıtlar için [tanılama bilgilerini güvenle paylaşma rehberini](/troubleshooting/support-privacy) okuyun.

## Beklenen sonuç

Talep, yeniden oluşturulabilen tek bir sorunu ve incelemek için yeterli, gizli olmayan bağlamı içerir. **Talep oluştur** başarılı olunca görüşme **Açık** altında açılır. Sonraki kanıtları aynı görüşmeye ekleyebilirsiniz.

## İlgili rehberler

- [Yararlı bilgilerle destekle iletişime geçin](/troubleshooting/contact-support)
- [Tanılama bilgilerini destekle güvenle paylaşın](/troubleshooting/support-privacy)
- [Şüpheli hesap etkinliğine müdahale edin](/account/suspicious-activity)
