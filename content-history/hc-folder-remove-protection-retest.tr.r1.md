---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "tr",
  "revision": 1,
  "title": "Klasör korumasını kaldırıp erişimi yeniden test edin",
  "summary": "Yalnızca istenen kilidi kaldırın. Devralınan erişim, gizleme, rol, atanmış kök, paylaşım ve senkronizasyonu yeniden test edin.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts ve apps/api/src/lib/folder-lock-gate.unit.test.ts ile yerelde kaynak incelendi. Üretim denenmedi; revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "klasör korumasını kaldırıp yeniden test etme",
    "Klasör koruması ve erişim ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
**Kilitsiz** seçmek klasör kilidini kaldırır. Diğer erişim denetimlerini temizlemez. Etkilenen kişinin kullandığı her yolu doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Mevcut durumu kaydetme, kaldırma, yeniden test ve yenileme adımlarıyla klasör koruması kaldırma haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Görsel; mevcut erişimi kaydetme, tek denetimi kaldırma, etkilenen üyeyle test ve görünümü açma talimatlarını görünür sunar. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Ne değişir?**

**Salt görüntüleme** kaldırılınca rolü indirmeye izin veren üyeler yeniden indirebilir. **Parola** kaldırılınca gereken rol izinleriyle normal gezinme/yazma açılır. Başka korunan üst yoksa alt öğeler o kilidi devralmaz. Gizleme, atanmış kök, dosya kilitleri ve çalışma alanı rol izinleri geçerlidir.

## Adımlar

1. Yol, kilit modu, gizlilik ile temsili üyenin rolünü ve atanmış kökünü kaydedin.
2. Kilit iletişim kutusunda **Kilitsiz** seçeneğini seçip uygulayın. Başarı **Kilit kaldırıldı** der. Diğer erişim kuralları geçerliyken klasörün alandaki herkese açık olduğunu belirtir.
3. **Dosyalar** bölümünü yenileyip klasörü açın. Sahip hesabı yerine temsili üyeyle önizleme, indirme, yükleme ve taşımayı test edin.
4. Parolalıysa mevcut paylaşımı ayrı açın. Paylaşım, bir saatlik görüntüleyici belirtecini hiç devralmadı. Kilit kaldırılınca kendi geçerlilik süresi, iptal, alıcı ve indirme ayarlarına uymalıdır.
5. Senkronizasyon kullanılıyorsa kontrollü çalıştırıp zararsız dosyayı doğrulayın. Kilitli alt ağaçlar dışlanır; kilit kalkınca eksik içerik uygun olabilir.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Launch review.pdf için Kilitsiz, Salt görüntüleme ve Parola gösteren dosya.dev dosya kilidi örneği." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Dosya örneği klasörlerin de kullandığı kilit modlarını gösterir. Gerçek klasör iletişim kutusunda Kilitsiz seçip o kilidi kaldırın. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**Erişim hâlâ engelliyse**

Yukarıda **Parola** veya **Salt görüntüleme** koruması olan başka bir üst klasör arayın. Sonra öğenin kendi kilidini, üyeden gizlenmesini, atanmış kök dışında kalmasını veya rolünün reddini kontrol edin. Gizli hedef, varlığını açıklamamak için **Folder not found** görünebilir.

Korumayı kaldırmak erişimi hemen genişletir; çöp kutusu işlemi değildir. Eski ayarın geri yükleme kaydı yoktur. Kilit yönetme izni olan kişi yeniden kilit uygulayabilir. Parolayı yeniden uygulamak yeni erişim kararıdır. Eski gizli bilgi veya tarayıcı kilit açmasının hâlâ uygun olduğunu varsaymayın.

## Beklenen sonuç

Kaldırılan kilit test edilen işlemi engellemez. İlgisiz tüm rol, gizleme, atanmış kök, paylaşım ve üst klasör kısıtları geçerlidir.

## İlgili kılavuzlar

- [Klasörü kilitleyin](/files/lock-folder)
- [Klasörden devralınan kısıtları anlayın](/files/folder-restriction-inheritance)
