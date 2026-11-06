---
{
  "articleId": "hc-request-destination-folder",
  "locale": "tr",
  "revision": 1,
  "title": "İstenen dosyaların hedefini seçin",
  "summary": "İstenen dosyaların yerini seçin. Kök ve yükleyen başına klasörleri anlayın, dış yükleyenleri davet etmeden hedefi güvenle doğrulayın.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/pages/file-requests.tsx; apps/api/src/pages/api/file-requests/create.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts; apps/api/src/pages/api/upload-request/[token]/multipart/init.ts ve apps/api/src/lib/upload-request/guard.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek hedef klasörü",
    "dosya isteği işlemleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
Kabul edilen her gönderimin dosya.dev üzerinde nerede saklanacağını **Yükleme hedefi** belirler. Bağlantıyı dağıtmadan karar verin. Sonradan başka klasör seçmek yalnızca sonraki yüklemeyi etkiler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Yükleme hedefi, yükleyen klasörleri ve test dosyasını doğrulamak için açık/koyu kurulum haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Davetler alandan çıkmadan depolama yerini ve klasör düzenini seçin. Tek kontrollü gönderimle yolu doğrulayın. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Seçmeden önce

Web oluşturma penceresinde klasör seçicisi vardır. Masaüstü ve mobil formlarda yoktur, oluşturulan istek etkin alan kökünü kullanır. Belirli alıcı klasörü gerekiyorsa web kullanın.

İstek oluşturmak geçerli alanda **Dosya yükle** gerektirir. Klasörle sınırlı üyenin etkin kökü atanmış klasörüdür. Seçilen tüm klasörler o alt ağaçta kalmalıdır. Hedef mevcut, görünür, yazılabilir olmalıdır. Tam kilitli klasör istek kabul edemez. Oluşturma uç noktasında ayrı ücretli plan koşulu yoktur.

Web formunda **Her yükleyen için ayrı klasör oluştur** varsayılan açıktır. dosya.dev gönderenleri istek hedefinin altında ayırır. Yalnızca tüm dosyalar tek klasörü paylaşacaksa kapatın.

## Adımlar

1. Web uygulamasında **Dosya istekleri** ve **Yeni istek** seçin.
2. Davet göndermek için **E-postayla**, genel URL kopyalamak için **Bağlantıyla** seçin.
3. **Başlık (isteğe bağlı)** ve **Mesaj (isteğe bağlı)** girin. Açık başlık sonuç klasörünü tanımayı kolaylaştırır.
4. **Yükleme hedefi** açıp mevcut hedefi seçin. Boş bırakmak **Kök (çalışma alanının en üst düzeyi)** gösterir. Kapsamlı üye yine atanmış klasörle sınırlıdır.
5. **Her yükleyen için ayrı klasör oluştur** seçeneğinin açık kalıp kalmayacağına karar verin. Açıksa her gönderenin dosyaları istek konumunda gruplanır.
6. **Sona erme**, **Parola (isteğe bağlı)** ve **İzin verilen uzantılar**, **En büyük dosya boyutu (MB)**, **Dosya sayısı sınırı** gibi **Gelişmiş ayarlar** seçeneklerini ayarlayın.
7. İsteği tamamlayın. E-posta kipi en az bir geçerli adres ister, gönderilenlerin en fazla ilk 100 alıcısını kabul eder. Bağlantı kipi paylaşılabilir istek URL döndürür.
8. Geniş dağıtımdan önce genel sayfadan zararsız dosya yükleyin. Alan depolamasında tam klasörünü doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Hedef kurulumundan sonra davetli adresi ve bekleyen yükleme durumunu doğrulayan istek alıcı paneli." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Depolama yolunu kontrol edince alıcı paneli hangi e-posta davetinin ayarlanan isteğe ait olduğunu doğrular. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## dosya.dev klasörleri nasıl oluşturur

Yükleyen klasörleri açık ve isteğin başlığı varsa dosya.dev önce seçili hedef altında başlık adlı klasör oluşturur, bunu isteğin alıcı konumu olarak kaydeder. Yükleyenlere özel klasörler bu klasörün altında oluşur. Başlık yoksa yükleyen klasörleri doğrudan seçili hedefin altında olur.

Genel sayfa yükleyen yolunu doğrulanmış alıcı kimliği, girilen ad/e-posta, bırakılan klasör adı veya üretilen misafir etiketiyle oluşturabilir. Adlar kayıttan önce normalleştirilir. Yükleyen alanı ve istek ayrıntısını görür, sahibin iç klasör ağacına göz atamaz.

Alıcının dosya.dev hesabı gerekmez. Kabul edilen dosyalar alan verisi olur. İzinli üyeler klasör kapsamı ve gizli öğe kurallarıyla görür. İsteğin depolaması alan kotasını kullanır.

## Beklenen sonuç

Test yüklemesi bir kez kabul edilir, seçili mevcut hedef altında görünür. Ortak veya yükleyen başına seçili düzene uyar. Davetler kurulumda doğrulanan aynı istek politikasını kullanır.

## Sorun giderme

**Oluşturma “You don't have upload permission in this workspace.” diyor.** **Dosya yükle** izinli rol kullanın veya alan yöneticisinden isteği oluşturmasını isteyin.

**“Destination folder not found.” alıyorsunuz.** Seçiciyi açın. Klasör silinmiş, gizli, başka kiracıda veya üyenin kapsamı dışında olabilir.

**Yanıtta “folder_locked” var.** Tam kilit hedef altında yeni dosya/klasörü engeller. Başka yer seçin veya izinli üyeden kilidi açmasını isteyin.

**dosya.dev başlıklı klasörü oluşturamadığını söylüyor.** Yükleyen başına kurulum klasör oluşturamazsa API **Could not create the “Title” folder for this request** döndürür. Yeniden denemeden adı, yazma erişimini, klasör durumunu ve alan kotasını kontrol edin.

**İstek açılıyor ama yüklemeler sonra hata veriyor.** Oluşturma sonrası hedef kilitlenebilir veya alan dolabilir. Sonraki kilitte genel yükleyici **This upload request can no longer accept files.** gösterebilir. Yeniden denemeden uygun hedef seçin veya yer açın.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)
