---
{
  "articleId": "hc-support-privacy",
  "locale": "tr",
  "revision": 1,
  "title": "Tanılama bilgilerini dosya.dev desteğiyle güvenle paylaşın",
  "summary": "Erişim bilgilerini, özel bağlantıları veya dosya içeriğini açmadan tekrarlanabilir adımlar, saatler, istemci ayrıntıları, kimlikler, ayıklanmış günlükler ve görüntüler hazırlayın.",
  "category": "troubleshooting",
  "articleSlug": "support-privacy",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/support.tsx; apps/web/src/pages/support-ticket.tsx; apps/web/src/components/support/attach-images.tsx; apps/web/src/components/support/report-problem-dialog.tsx; apps/api/src/pages/api/support/tickets/index.ts; apps/api/src/pages/api/support/tickets/[id]/reply.ts; apps/api/src/lib/support.ts; apps/help/src/content/articles/contact-support.md; apps/help/src/content/articles/suspicious-activity.md kaynakları incelendi. Talep gönderilmedi. Yalnızca yerel kaynak kanıtı kullanıldı; üretim isteği yapılmadı. 2026-10-23 dar kaynak kontrolü: attach-images.tsx içinde MAX_BYTES = 5 * 1024 * 1024; yalnızca bunu aşan boyutlar reddedilir. Kapsayıcı 5 MiB sınırı, formun “under 5 MB” ifadesinden ayrıdır. Asıl tam inceleme tarihi korundu.",
  "related": [
    "hc-contact-support",
    "hc-suspicious-activity",
    "hc-vault-recovery"
  ],
  "keywords": [
    "güvenli destek talebi",
    "tanı günlüklerindeki gizli bilgileri kaldırma",
    "dosya.dev destek gizliliği",
    "hata ayrıntılarını güvenle paylaşma"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cc59ea7aac74517f97d3482b72c4a09f0d2986fff3f9f5531c8fe89c4aa6182"
}
---
Desteğin hatayı tekrarlayıp ilişkili kayıtları bulacak ayrıntıya ihtiyacı vardır; kimlik doğrulama sırrına veya özel dosyanın tümüne değil. Bildirimi tek işlem, tek zaman aralığı ve sonucu gösteren en küçük kanıt etrafında hazırlayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/support-privacy-workflow-map-2026-10-14.webp" alt="Güvenli destek bildirimi: bir kez tekrarlayın, saati/ortamı kaydedin, gizli bilgileri çıkarılmış tam hatayı kopyalayın, ekleri kırpın, gizli verileri arayın ve talep kimliğini tutun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İlişkilendirilebilir saatler ve gizli olmayan kimlikler geniş günlüklerden daha yararlıdır. Talep oluşturmadan tüm alanları ve ekleri inceleyin. <a class="workflow-map-full" href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/support-privacy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/support-privacy-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

Ürünün farklı bölümleri birlikte hata veriyorsa önce [status.dosya.dev](https://status.dosya.dev/) sayfasını kontrol edin. İşlemi yalnızca ödeme, davet, silme, yükleme, web kancası işi, herkese açık bağlantı veya dış iletiyi yinelemeyecekse bir kez tekrarlayın.

Şunları kaydedin:

- görev, sıralı adımlar, beklenen ve gerçek sonuç;
- tarih, yerel saat ve saat dilimi, son başarılı zaman;
- dosya.dev yüzeyi ve sürümü: tarayıcı, mobil, masaüstü, CLI, API, S3, SFTP, WebDAV veya entegrasyon;
- işletim sistemi ve ilgili istemci/çalışma zamanı sürümü;
- güvenliyse etkin çalışma alanı adı/kimliği ve etkilenen gizli olmayan kaynak kimliği;
- tam hata metni, HTTP/SFTP durumu, CLI çıkış kodu veya istek/teslimat/iş kimliği;
- sorunun her seferinde olup olmadığı ve yapılan güvenli kontroller.

Mümkünse denemelik öğe kullanın. Gizli dosya hatasında kaynağı eklemek yerine türü, yaklaşık boyutu, hedefi ve ilke sonucuyla başlayın.

## Gizli değerleri ve özel erişim araçlarını kaldırın

dosya.dev parolası, e-posta/doğrulayıcı kodu, kurtarma kodu, oturum çerezi, taşıyıcı belirteç, API anahtarı, S3 gizli anahtarı, web kancası imzalama sırrı, Vault parolası/kurtarma anahtarı, kart numarası/güvenlik kodu veya özel paylaşım/dosya isteği URL’si eklemeyin.

İmzalı indirme URL’si, OAuth yetkilendirme kodu ve özel bağlantı belirteci parolaya benzemese de erişim verir. URL sorgu dizelerini ve parçalarını gizleyin. HTTP isteğini paylaşmadan önce `Authorization`, `Cookie`, `X-Dosya-Signature` ve diğer erişim bilgisi üstbilgilerini kaldırın. Gizli değerleri `[API KEY REDACTED]` gibi etiketlerle değiştirin. İlk veya son karakterleri görünür bırakmayın.

Erişim bilgisi zaten paylaşıldıysa hemen yenileyin veya iptal edin. Desteğe açığa çıkan türü ve zamanı söyleyin. Sonraki talep iletisini düzenlemek, görünür konuşma dışında hiç kopya oluşmadığını garanti etmez.

## Günlükleri ve ekran görüntülerini kırpın

Yalnızca hatalı isteğin çevresindeki satırları ekleyin. Tam hata, durum, işlem, saat ve gizli olmayan kimliği koruyun. Ortam dökümlerini, yetkilendirme üstbilgilerini, yerel kullanıcı adlarını, ana klasör yollarını, ilgisiz dosya adlarını, e-postaları ve yük/dosya içeriklerini kaldırın.

Talebin ek yükleme alanı PNG, JPEG, WebP ve GIF kabul eder. Görsel başına en fazla 5 MiB (5.242.880 bayt), ileti başına en fazla üç görsel olabilir. Form sınırı “under 5 MB” olarak adlandırır. Yüklemeden önce görseli yalnızca ilgili kontrolü ve hatayı gösterecek şekilde kırpın. Bu görsel kontrolü ekran kaydı, arşiv, belge veya rastgele hatalı kaynak dosyayı kabul etmez. Açıklayıp onaylı özel aktarım yöntemini bekleyin.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Destek talebine eklemeden önce kırpılması ve gizli bilgileri kaldırılması gereken, çalışma alanına özel kontroller içeren dosya.dev güvenlik ayarları örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Alan ayarları adları, ilkeleri ve erişim tercihlerini açığa çıkarabilir. Sorunu açıklayan kontrolü tutup ilgisiz değerleri gizleyin. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Özel talebi oluşturup inceleyin

1. Oturum açık web uygulamasında profil menüsünden **Yardım al** seçeneğini seçin.
2. **Yeni talep** ve **Teknik sorun** gibi en yakın kategoriyi seçin.
3. İşlemi ve sonucu belirten bir konu yazın. Sınır 200 karakterdir.
4. Tekrarlama adımlarını ve kanıtı girin. Açıklama sınırı 10.000 karakterdir.
5. Gizli bilgileri çıkarılmış, desteklenen en fazla üç görsel ekleyin. Her biri en fazla 5 MiB (5.242.880 bayt) olabilir.
6. Dosya adları ve tarayıcı adres çubukları dâhil tüm taslağı yeniden okuyun. Sonra **Talep oluştur** seçeneğine bir kez basın.

Oluşan konuşma **Açık** altında görünür. Saatler ve yanıtlar birlikte kalsın diye yeni kanıtı aynı talebe ekleyin. Yalnızca durum sormak için yinelenen talep açmayın. **Hata bildir** ayrı bir yapılandırılmış tanılama bilgileri akışıdır. Göndermeden önce ne ileteceğini inceleyin. Hesaba özel destek konuşması için **Yeni talep** seçeneğini kullanın.

## Yüzeye göre tanı örnekleri

| Sorun | Yararlı kanıt | Eklemeyin |
| --- | --- | --- |
| Yükleme/indirme | Tür, yaklaşık bayt, alan/klasör, aktarım durumu, ağ değişimi, tam hata | Gizli asıl baytlar, imzalı indirme URL’si, çerezler |
| Paylaşım/istek | Oluşturma/açma/indirme aşaması, geçerlilik süresi, alıcı/tarayıcı, güvenliyse istek/paylaşım kimliği | Herkese açık belirteç, parola/erişim kodu, tanı için gereksiz özel alıcı verisi |
| MCP/OAuth | İstemci/sürüm, sunucu URL’si, onay aşaması, alan, araç, tam ve gizli olmayan yanıt | Erişim/yenileme belirteci, yetkilendirme kodu, açığa çıkan dosya metni |
| API/S3/SFTP/CLI | Yöntem/işlem, istemci sürümü, uç nokta/port, durum/kod, saat, gizli bilgileri çıkarılmış istek kimliği | Anahtar, gizli değer, Authorization üstbilgisi, özel nesnenin tam yolu |
| Mobil yedek | Platform/uygulama sürümü, Yedek etiketi, izin kapsamı, ilke, alan, öğe türü/boyutu | Fotoğraf içerikleri, tam galeri listesi, cihaz yedeği erişim bilgileri |
| Faturalama/hesap | Plan, fatura tarihi, yalnızca istenirse son dört hane, oturum yöntemi, görünen hata | Tam kart numarası, güvenlik kodu, parola, 2FA/kurtarma değerleri |

## Beklenen sonuç

Taslakta ve eklerde `dos_`, `DOSYA`, `whsec_`, `Authorization`, `Cookie`, `token=`, `code=`, uzun sorgu dizeleri, QR kodları ve özel URL’leri arayın. Saat diliminin bulunduğunu ve bildirimin tek somut hatalı işlemi tanımladığını doğrulayın. Oluşan talep numarasını saklayın.

Meşru destek yanıtı parola, iki adımlı doğrulama kodu, Vault kurtarma anahtarı veya tam API/S3 gizli anahtarı istemez. Yanıtta bunlar istenirse paylaşmayın. Mevcut oturumunuzdaki destek konuşmasında isteği sorgulayın ve açığa çıkmış erişim bilgisini güvenceye alın.

## İlgili rehberler

- [Destekle iletişime geçin](/troubleshooting/contact-support)
- [Şüpheli etkinliğe müdahale edin](/account/suspicious-activity)
- [Vault erişimini kurtarın](/files/vault-recovery)
