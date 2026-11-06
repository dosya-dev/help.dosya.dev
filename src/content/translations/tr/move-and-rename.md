---
{
  "articleId": "hc-move-rename",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya ve klasörleri taşıyın veya yeniden adlandırın",
  "summary": "Öğeyi yerinde yeniden adlandırın veya etkin çalışma alanında başka konuma taşıyın. Ad çakışması ve izinler kontrol edilir.",
  "category": "files",
  "articleSlug": "move-and-rename",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Mevcut İngilizce Dosyalar sayfası ve web/API kaynağı 2026-10-12 tarihinde doğrulandı. Yerel görseller, kontrollü güncel API verisiyle yalıtılmış sahip çalışma alanında gerçek adlandırma/taşıma iletişim kutularını gösterir. Kaynak/testler dosya/klasör izinlerini, aynı klasör ve yinelenen ad retlerini, döngü korumasını, tek bölümlü ad doğrulamasını ve çoklu taşımayı doğruladı. Örnek iletişim kutuları gönderimden önce incelendi. Çalışma alanları arası aktarım ve tüm mevcut paylaşım ayarlarına etkisi denenmedi.",
  "related": [
    "hc-organize-files",
    "hc-search-files",
    "hc-create-link",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "dosya taşıma",
    "klasör taşıma",
    "dosyayı yeniden adlandırma",
    "klasörü yeniden adlandırma",
    "Klasöre taşı",
    "yinelenen ad",
    "dosya uzantısı",
    "çalışma alanı"
  ],
  "sourceRevision": 1,
  "sourceHash": "e84d3ead886f07af172144bc66b21b34cd78c704c0ed99692434555bc3ed7c88"
}
---
Öğe aynı klasörde yeni adla kalacaksa **Yeniden adlandır**, etkin çalışma alanında konumu değişecekse **Taşıma hedefi seç…** kullanın. Seçici o çalışma alanındaki klasörleri içerir; alanlar arası aktarım aracı değildir.

## Başlamadan önce

- Etkin çalışma alanını ve mevcut klasörü doğrulayın. Başka alandaki benzer ad farklı öğedir.
- Gereken izni kontrol edin. Dosya/klasör adlandırma ve dosya taşıma rolde ayrı kontrol edilebilir.
- Mümkünse öğeyi değiştiren düzenleyici veya senkronizasyon işlerini kapatın.
- Hedefte aynı adlı öğe arayın. Çakışma sessizce üzerine yazmak yerine reddedilir.
- Etkin paylaşım, protokol istemcisi veya masaüstü senkronizasyon ilişkisi varsa düzenlemeden sonra o akışı sınayın. Bu inceleme her harici yolun aynı davrandığını varsaymadı.

## Adımlar: dosya veya klasörü yeniden adlandırın

1. **Dosyalar** bölümünü açıp öğeyi bulun.
2. Satıra sağ tıklayın veya üç nokta menüsünü açın.
3. **Yeniden adlandır** seçeneğini seçin.
4. Yeni adı yazın. Bilerek etiketi değiştirmiyorsanız dosyanın doğru uzantısını koruyun. Yeniden adlandırma içeriği dönüştürmez.
5. **Yeniden adlandır** seçeneğini seçin.
6. Aynı klasörde güncel adı doğrulayın. Doğru satırı değiştirdiğinizi görmek için bir kez açın.

<figure class="help-screenshot">
  <a href="/screenshots/rename-file-dialog-2026-10-12.webp"><img src="/screenshots/rename-file-dialog-2026-10-12.webp" alt="xlsx uzantısı değişmeden FY27 budget forecast seçilmiş dosya.dev Yeniden adlandır iletişim kutusu." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Adı yerinde düzenleyin. Biçim değişmediyse uzantıyı koruyun. <a href="/screenshots/rename-file-dialog-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: tek öğe taşıyın

1. Dosya/klasör menüsünden **Taşıma hedefi seç…** seçeneğini seçin.
2. **Klasöre taşı** içinde **Kök** veya hedef klasörü seçin.
3. Alt klasörleri görmek için klasörü genişletin. Büyük hiyerarşide **Klasör arayın…** kullanın.
4. İletişim kutusunda seçili hedefi inceleyin.
5. **Taşı** düğmesine basın.
6. Hedefte göründüğünü doğrulayın. Kaynağa dönüp eski konumda artık bulunmadığını kontrol edin.

<figure class="help-screenshot">
  <a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Brand assets ve Client contracts üzerinde Projects seçilmiş dosya.dev Klasöre taşı iletişim kutusu." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Seçici etkin çalışma alanının klasörlerini gösterir. Burada <strong>Projects</strong> hedef seçilmiştir; sonra **Taşı** seçilir. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Adımlar: birkaç öğe taşıyın

1. Gereken dosya/klasörlerin yanındaki kutuları seçin.
2. Toplu işlem çubuğundaki seçim sayısını inceleyin.
3. **Taşı** düğmesine basın.
4. Tek hedef klasör seçip onaylayın.
5. Tamamlama mesajını okuyun. Bazıları taşınamazsa taşınan ve atlanan sayısı bildirilir.
6. Atlananı tek başına yeniden denemeden kaynak ve hedefi kontrol edin.

## Beklenen sonuç

Yeniden adlandırmak görünen adı değiştirir; öğe mevcut klasörde kalır. Taşımak kaynak listesinden kaldırıp aynı çalışma alanındaki seçili klasöre koyar.

Ek kayıtlı kopya yerine tek öğe korunur. Klasör taşımak; erişim, kilit ve döngü kontrollerine tabi alt hiyerarşiyi de taşır.

## Sınırlar ve izin davranışı

- Dosya adı en fazla 255, klasör adı 100 karakterdir. Ad tek güvenli yol bölümü olmalıdır. `/`, `\`, kontrol karakterleri, `.` ve `..` reddedilir.
- Dosya aynı adlı dosya bulunan hedefe taşınamaz. Aynı adlı klasör de reddedilir.
- Öğeyi bulunduğu yere taşımak değişiklik yapmayacağı için reddedilir.
- Klasör kendisine veya kendi alt klasörüne taşınamaz.
- Dosya taşımada rolün hedefe dosya yükleme izni, klasör taşımada klasör adlandırma izni gerekir. Yeniden adlandırma da ilgili dosya/klasör adlandırma iznine tabidir.
- Kilitli, gizli, sınırlandırılmış veya yedek kilitli öğe/hedeflerde ek kısıtlar olabilir.
- Web seçicisi etkin çalışma alanında taşır. Alanlar arası veri taşımak ayrı kopyalama, indirme/yükleme veya desteklenen entegrasyon akışı ister.

## Sorun giderme

**Yeniden adlandır veya Taşıma hedefi seç yok.** Rolde gereken dosya/klasör izni olmayabilir veya görünüm işlemi sunmayabilir. Rastgele başka izin değiştirmek yerine çalışma alanı sahibinden rolü kontrol etmesini isteyin.

**Yinelenen ad mesajı var.** Hedefte aynı adlı dosya/klasör arayın. Önce birini yeniden adlandırın veya başka klasör seçin. Mevcut öğe sessizce değiştirilmez.

**Klasör taşınamıyor.** Hedefin kendisi veya kendi altı olmadığını doğrulayın. Üst klasörü, aynı üst klasördeki başka bir klasörü veya bağımsız bir klasörü seçin.

**Hedef seçicide yok.** Etkin çalışma alanını ve klasöre erişiminizi doğrulayın. Seçicinin klasör aramasını kullanın. Gizli, erişilemez ve kapsam dışı hedefler açıklanmaz.

**Uzantı değişti.** Yeniden adlandırıp doğru uzantıyı geri koyun. Örneğin `.xlsx` yerine `.pdf` yazmak yalnızca adı değiştirir; hesap tablosu baytlarını PDF’ye dönüştürmez.

**Toplu taşımanın yalnızca bir bölümü bitti.** Taşınan/atlanan sayısını okuyup hedefi inceleyin. Her atlananı ayrı deneyerek ad çakışması, izin veya klasör döngüsü sorununu görün.

## Sık sorulan sorular

### Dosyayı başka çalışma alanına taşıyabilir miyim?

Mevcut Dosyalar taşıma seçicisi etkin çalışma alanında çalışır. Başka alan için uygun kopyalama, indirme/yükleme veya entegrasyon kullanın. Bir şey silmeden iki kopyayı da doğrulayın.

### Hedefte aynı ad varsa ne olur?

Taşıma yinelenen ad mesajıyla reddedilir. Dosya veya klasörün üzerine sessizce yazılmaz.

### Yeniden adlandırmak dosya biçimini dönüştürür mü?

Hayır. Yalnızca etiketi değiştirir. İçeriğe farklı biçim gerekiyorsa dönüştürme destekleyen uygulama kullanın.

## İlgili kılavuzlar

- [Klasörler, favoriler ve gruplarla dosya düzenleyin](/files/organize-files)
- [Doğru çalışma alanında dosya arayın](/files/search-files)
- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Masaüstü senkronizasyon çakışmalarını anlayın ve çözün](/desktop/sync-conflicts)
