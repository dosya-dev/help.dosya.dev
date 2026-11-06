---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı taşımadan hedefi doğrulayın",
  "summary": "Otomatik geri alınamayan konum değişiminden önce çalışma alanı, klasör ağacı, arama sonucu ve son listeyle hedefi doğrulayın.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx ve apps/api/src/pages/api/files/[id]/move.ts ile incelendi. Üretim klasörleri değişmedi.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "dosya taşıma hedefini doğrulama",
    "Dosya taşıma ve kopyalama önlemleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
Taşıma seçicisi etkin çalışma alanının klasörlerini gösterir. Aynı ad farklı üst klasörlerde bulunabilir; web’de otomatik geri alma yoktur. İşlemi yapmadan tam hiyerarşiyi doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Klasöre taşı’yı açma, yolu genişletme, son klasörü seçip örneği taşıma ve hedefi doğrulamanın dört adımlı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita, taşıma tamamlanmadan çalışma alanı ve üst yol kontrollerini vurgular. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Seçici denetimleri.** Başlık **Klasöre taşı** olur. **Klasör arayın…**, **Kök**, gerektiğinde yüklenen ağaç, **Yeni klasör oluştur: “…” içinde** veya **Yeni klasör oluştur: kök düzeyinde**, **İptal** ve **Taşı** sunulur. Arama, yazmaya 250 ms ara verilince başlar.

## Adımlar

1. Menüyü açmadan etkin çalışma alanını, kaynak dosyanın adını, klasörünü ve kimliğini doğrulayın.
2. **Taşıma hedefi seç…** seçeneğini seçin. Aynı adlı son klasörü içeren ilk arama sonucunu seçmek yerine ağacı bilinen üst klasörden genişletin.
3. Tam hedefi seçip üst klasör zincirini yeniden okuyun. Buradan klasör oluşturacaksanız ad vermeden **Yeni klasör oluştur: “…” içinde** mi, **Yeni klasör oluştur: kök düzeyinde** mi yazdığını doğrulayın.
4. **Taşı** düğmesine bir kez basın. Başarıda **Taşındı — Dosya taşındı.** görünür.
5. Hedefte aynı kimlik ve beklenen üstveriyle göründüğünü doğrulayın. Eski klasörde artık listelenmediğini kontrol edin.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Kök ile Projects, Brand assets ve Client contracts hiyerarşisini gösteren Klasöre taşı iletişim kutusu." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Görsel, benzer adlı hedefleri ayırmak için klasör ağacını ve seçili üst bağlamını gösterir. <a href="/screenshots/move-file-picker-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Sunucuda doğrulama.** Hedef aynı çalışma alanında mevcut ve görünür klasör olmalıdır. Kilitli hedef `Target folder is locked`, eksik/gizli hedef `Target folder not found`, mevcut klasör `File is already in this folder` döndürür. Klasör kısıtında kaynak ve hedef, üyenin izinli alt ağacında olmalıdır.

**Ad çakışması.** dosya.dev başka dosyanın üzerine asla yazmaz. Hedefte aynı ad varsa API `A file with this name already exists in the target folder` döndürür. Bir dosyayı yeniden adlandırın veya başka klasör seçip seçiciyi açın. Genel web hatası **Taşınamadı. — Dosya taşınamadı.** olur.

**Geri dönüş.** Yalnızca eski klasör hâlâ mevcut, erişilebilir ve çakışmasızsa geri taşıyabilirsiniz. Sonradan dönmek önemliyse kaynak konumunu kaydedin.

## Beklenen sonuç

Aynı dosya kaydı doğrulanan hedefte görünür; eski klasöründe görünmez. Baytlar, sürümler ve ayrılan depolama alanı değişmez.

## İlgili kılavuzlar

- [Tüm taşıma ve yeniden adlandırma kurallarını inceleyin](/files/move-and-rename)
- [Kaynak kalacaksa Kopyala’yı seçin](/files/copy-file)
