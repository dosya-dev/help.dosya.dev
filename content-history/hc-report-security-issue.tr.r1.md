---
{
  "articleId": "hc-report-security-issue",
  "locale": "tr",
  "revision": 1,
  "title": "Güvenlik açığını güvenle bildirin",
  "summary": "Tekrarlanabilir açığı dosya.dev ödül formuyla bildirin, başkalarının verisini koruyun. Güvenlik araştırmasını kötüye kullanım ve destek talebinden ayırın.",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde src/pages/bug-bounty.astro, public/.well-known/security.txt, src/pages/report-abuse.astro ile güncel form alanları ve işleyişi yerel olarak incelendi. Açık taraması veya dış gönderim yapılmadı.",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "güvenlik açığı bildirme",
    "dosya.dev güvenlik açığı ödülü",
    "sorumlu bildirim",
    "güvenlik sorunu",
    "güvenlik açığı raporu",
    "security.txt güvenlik bildirimi"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
Ürün açığı için [dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/) adresindeki dosya.dev **güvenlik açığı ödül formunu** kullanın. Bildirim kanalı bu formdur, ilk inceleme alanlarını sağlar. **security@dosya.dev** program soruları içindir, açık bildirimi gelen kutusu değildir.

Yalnızca **kendi hesabınız**, alanlarınız, dosyalarınız ve verilerinizle test edin. Sorunu gösterecek en az kanıtı aldıktan sonra durun. Başkasının içeriğine erişmeyin, değiştirmeyin, indirmeyin veya silmeyin. Yıkıcı ya da yüksek hacimli tarama çalıştırmayın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="Sınırlı yeniden üretimden form gönderimine ve on dört günlük ilk inceleme hedefine güvenli açık bildirimi haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>En küçük güvenli kanıtı toplayın. Etkilenen varlığı ve önem düzeyini seçip özel formdan tekrarlanabilir metin gönderin. <a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Adımlar: yararlı rapor gönderin

1. Kendi hesabınızda özel test öğesiyle davranışı yeniden üretin. Güvenlik etkisi netleşince durun.
2. Etkilenen URL veya bileşeni, hesap rolünü, platformu, sürümü, zamanı, ön koşulları ve tam yeniden üretim sırasını kaydedin.
3. Konsol çıktısı, istek izi ve görsellerden gizli bilgi, oturum çerezi, API anahtarı, kişisel veri ve ilgisiz dosya içeriğini çıkarın.
4. [Ödül formunu](https://dosya.dev/bug-bounty/) açıp **Your name** ve **Email** girin. **Severity** ve **Affected asset** seçin.
5. Adımları, etkiyi ve güvenli kanıtı yapıştırın. **Dosya eklemeyin.** Görsel kanıt gerekirse denetiminizdeki video veya yazıya bağlantı verin.
6. Bir kez gönderip kopyanızı tutun. Açık kritik ve etkin olarak istismar edilebilir değilse alındı onayı ve ilk inceleme kararı için yayımlanan **14 gün** bekleyin.

## Eklenecek bilgiler

İyi rapor açığın olduğu yüzeyi ve saldırganın neler yapabileceğini belirtir. Beklenen güvenli davranışla gerçek sonucu yazın. İstek varsa gizli bilgileri çıkarılmış istek/yanıtı, HTTP yöntemini ve durumunu, test hesabına ait kimlikleri belirtin.

Formda en yakın varlığı seçin: **Web app (app.dosya.dev)**, **API (api.dosya.dev)**, **Desktop app**, **Mobile app**, **CLI**, **WebDAV gateway**, **S3-compatible gateway**, **SFTP**, **Admin portal** veya **SDK / public repositories**. Varsayımsal zincir yerine gösterilen etkiye göre Critical, High, Medium veya Low seçin.

Yanıt hedefi 14 günde alındı onayı ve ilk inceleme kararıdır: önem düzeyiyle kabul, yinelenen bildirim veya gerekçeli kapsam dışı. Kabul edilen bulgular ödül ve düzeltme görüşmesine geçer. Açıklama politikasında varsayılan süre **90 gün** olur. Yayın zamanını güvenlik ekibiyle kararlaştırın.

## Gerektiğinde farklı kanal seçin

- Yasadışı veya zararlı paylaşılan içeriği `/bug-bounty` yerine [dosya.dev/report-abuse](https://dosya.dev/report-abuse/) üzerinden bildirin.
- Güvenlik açığı yoksa oturum, faturalandırma, yükleme veya dosya kurtarma sorununu desteğe gönderin.
- Kendi hesabınızda şüpheli etkinlik varsa hesabı güvene alın. Destek araştırırken oturum kanıtını koruyun.
- Belirsiz hedefi test etmeden kapsam veya program sorularını security@dosya.dev adresine sorun.

## Beklenen sonuç

Güvenlik ekibi doğru formdan gizli bilgileri çıkarılmış, tekrarlanabilir tek bildirim alır. Sınırlı kanıt, başka kullanıcıyı açığa çıkarmadan veya hizmeti kararsızlaştırmadan etkiyi incelemeye yeter.

## Araştırma sınırları

Sosyal mühendislik, hizmet engelleme, çalıntı erişim bilgileriyle toplu oturum denemesi, erişilebilirliği etkileyen otomatik trafik ve test dışında veri tutmaktan kaçının. Doğrulama sonrası test verisini silin. Beklenmedik biçimde başkasının bilgisi görünürse durun, kopyalamayın, raporda o sınırı açıklayın.

## İlgili rehberler

- [Gizliliği koruyan destek talebi hazırlayın](/troubleshooting/contact-support-safely)
- [Tanılama bilgilerini destekle güvenle paylaşın](/troubleshooting/support-privacy)
- [Şüpheli hesap etkinliğine yanıt verin](/account/suspicious-activity)
- [Depolamada ve aktarımda şifrelemeyi anlayın](/account/encryption-at-rest)
