---
{
  "articleId": "hc-desktop-file-details",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında dosya ayrıntılarını açın",
  "summary": "Masaüstü dosya üstverisini açın. Küçük bilgi penceresini işlem panelinden ayırın. Kilitleri, sürümleri, paylaşımları ve kimlikleri öğrenin.",
  "category": "desktop",
  "articleSlug": "desktop-file-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde `apps/desktop/src/renderer/components/files/FileInfoDialog.tsx`, `FileDetailPanel.tsx`, `FileBrowserPage.tsx` ve `main/menu-template.ts` içindeki etiketler ve denetimli işlemler doğrulandı. Üretim açılmadı.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "masaüstü dosya ayrıntıları",
    "masaüstü dosya görüntüleyicisi",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "1b183b22dc5270852dbb7cb0a3a1924332647cdbe61cf1f28d89b6890571eea6"
}
---
dosya.dev iki bilgi görünümü sunar. **Görüntü → Dosya ayrıntılarını göster** seçili tek dosya için sağdaki **Dosya ayrıntıları** panelini açar, klasörleri reddeder. Dosya veya klasörün bağlam menüsündeki **Bilgileri göster**, küçük ve salt okunur üstveri penceresini açar.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp" alt="Tek dosya seçimi, üstveri inceleme ve ayrıntıları görüntülemekle dosyayı değiştirmek arasındaki farkı gösteren masaüstü akışı." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Tam bir dosya seçip bilgi görünümünü açın. İşlem yapmadan önce adını ve kimliğini eşleştirin. <a href="/screenshots/desktop-file-details-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Başlamadan önce

- Doğru çalışma alanında **Dosyalar** bölümünü açıp istediğiniz dosyayı bulun.
- Uygulama menüsünü kullanmadan önce tek bir dosya seçin. **Dosya ayrıntılarını göster**, Dosyalar sayfasında toplam seçim sayısı birken etkindir. Ancak işleyicisi yalnızca seçilen öğe dosyaysa ve klasör seçili değilse paneli açar.
- **Bilgileri göster** penceresini açmak öğeyi değiştirmez, indirmez veya silmez. Yan paneldeki işlemler buluttaki durumu değiştirebilir. Önce dosya adını doğrulayın.
- Üyelerin dosya listesine erişimi gerekir. Silme, paylaşma, geri yükleme ve yorum işlemleri rol, sahiplik, klasör kapsamı ve kilit kurallarına tabidir.

## Adımlar

1. **Dosyalar** içinde tek bir dosya seçip **Görüntü → Dosya ayrıntılarını göster** kullanın veya macOS’ta **Command-I**, Windows/Linux’ta **Ctrl-I** tuşlarına basın. Sağdaki **Dosya ayrıntıları** paneli açılır. Klasör seçmek açmaz.
2. Panelin **Ayrıntılar** sekmesinde önizleme, sürüm geçmişi, **Özellikler**, etkin **Paylaşım bağlantıları** ve kullanılabilen **Dosyayı görüntüle**, **İndir**, **Paylaş**, **Dosyayı kopyala**, **Dosyayı sil** işlemlerini inceleyin. **Yorumlar** sekmesi dosya görüşmesini gösterir.
3. Küçük üstveri penceresi için dosya veya klasöre sağ tıklayıp **Bilgileri göster** seçeneğini seçin. Satırları okumadan önce adı ve başlıktaki türü eşleştirin.
4. Dosya penceresinde **Tür**, **Boyut**, verilmişse **Konum**, **Oluşturulma tarihi**, **Değiştirilme tarihi**, **Sürümler**, **Yükleyen**, **Bölge**, **Paylaşım**, **Durum** ve **Kimlik** görünebilir. Klasör penceresi öğe sayısı, toplam boyut ve klasör üstverisini gösterir. Boyutta okunur değer ve tam bayt sayısı bulunur.
5. **Durum** değerini dikkatle okuyun. Kısıtlanmamış görünür öğede **Normal** görünür. Diğer rozetler **Kilitli**, **Kilit** veya **Gizli** olabilir. Destek veya API için sabit kimlik gerekiyorsa ipucu **Kimliği kopyala** olan kimlik satırını seçin. Bitince **Kapat** seçeneğini seçin. **Bilgileri göster** kaydetme işlemi sunmaz.
6. `full_lock` dosyasında **Parolanızı girin** alanına parolasını girip **Kilidi aç** seçeneğini seçin. Sunucu kilit açma belirteci döndürene kadar panel sürümleri ve paylaşım bağlantılarını gizler, **Bu dosya kilitli** mesajını gösterir. Yanlış denemede sunucu hatası veya **Parola yanlış. Kontrol edip yeniden girin.** görünebilir. Bağlantı hatasında **Sunucuya ulaşılamadı. Bağlantınızı kontrol edip yeniden deneyin.** gösterilir.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosyalar bölümüne ulaşmak ve seçilen tek öğenin üstverisini açmak için dosya.dev masaüstü uygulaması." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Masaüstünde etkin çalışma alanını kullanıp dosyaları tek tek inceleyin. Böylece pencere ve yan panel istediğiniz öğeyi gösterir. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption>
</figure>

## Beklenen sonuç

Dosyalar satırındaki ad ve kimlik, açtığınız görünümle uyuşur. **Bilgileri göster** dosya veya klasörün kayıtlı üstverisini değiştirmeden gösterir. **Dosya ayrıntılarını göster** yalnızca seçilen tek dosya için kullanılabilir bilgi ve işlemleri sunar. Tam kilitli dosya doğru parola kabul edilene kadar kapalı kalır.

Sürüm geri yükleme, paylaşımı geçersiz kılma ve silme ayrı veri değişiklikleridir. Başarılı geri yüklemede **Geri yüklendi** ve **Geri yüklenen sürüm: N.** görünür. Geçersiz kılmada **Geçersiz kılınamadı.** / **Paylaşım bağlantısı geçersiz kılınamadı. Yeniden deneyin.** hatası olabilir. Silme normal çöp kutusu akışına girer. Yalnızca ayrıntı panelinin açılması silmeye yol açmaz.

## Sorun giderme

**Dosya ayrıntılarını göster devre dışı.** Dosyalar bölümüne dönüp tek bir öğe seçin. Komut başka sayfalarda ve sıfır veya çoklu seçimde devre dışıdır.

**Klasör seçili ama yan panel açılmıyor.** Menü komutunun seçim sayısı denetimi klasörleri kapsar ancak işleyici tüm klasör seçimlerini reddeder. Küçük üstveri penceresi için klasöre sağ tıklayıp **Bilgileri göster** seçeneğini seçin.

**Konum yok.** Satır koşulludur. Konumu Dosyalar gezinti yolu veya klasör yoluyla belirleyin. Satırın olmaması dosyanın çalışma alanı kökünde olduğu anlamına gelmez.

**Sürümler veya paylaşım bağlantıları yok.** Tek sürümlü dosyada sürüm geçmişi görünmez. Geçersiz kılınan bağlantılar elenir. Tam kilitli dosyada kilit açılana kadar iki liste de yüklenmez.

**Üstveri eski görünüyor.** Paneli veya pencereyi kapatıp dosya listesini yenileyin. Aynı kimliği yeniden açın. Aynı adlı kopyaları ayırmak için tekrarlanan ad yerine kimliği kullanın.

## İlgili rehberler

- [Masaüstü uygulamasını kurun](/desktop/install-and-sign-in)
- [Dosyaları önizleyin](/files/preview-files)
