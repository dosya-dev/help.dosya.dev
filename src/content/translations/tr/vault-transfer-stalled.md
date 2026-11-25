---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "tr",
  "revision": 3,
  "title": "Takılan Vault aktarımını teşhis edin",
  "summary": "Takılmış görünen Vault yükleme/indirmesini teşhis edin. Bellek işlemesini ve sıralı dosyaları dikkate alın; tamamlanan işlemi tekrarlamadan yeniden deneyin.",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/stores/e2ee.ts, apps/web/src/components/e2ee/unlock-gate.tsx, apps/web/src/components/e2ee/encrypted-browser.tsx ve packages/e2ee-client/src/file.ts ile incelendi. Üretim sorgulanmadı; bu revizyon yayımlanmayı bekliyor. 2026-10-23 tarihli dar kaynak kontrolü: apps/web/src/stores/e2ee.ts fileDeps, her eşzamansız yükleme/indirmede oturum/alan referanslarını alır. Kilit, iptal sinyali olmadan etkin motor/durum referanslarını temizler. Kilitleme, garantili aktarım iptalinden ayrıldı. İlk tam inceleme tarihi korundu; üretimde Vault işlemi yapılmadı.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault aktarımı takıldı",
    "Vault kurtarma ve tanılama",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
Mevcut Vault, dosya bazında ilerleme yerine tüm dosyalar için işlemin sürdüğünü belirten tek bir durum gösterir. Seçilen her yüklemeyi tarayıcı belleğine okur; sırayla şifreleyip yükler, klasörü yeniler, tek başarı veya hata bildirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Vault meşgul durumunu bekleme, bağlantı/depolama kontrolü, tam hatayı okuma ve tek dosyayı yeniden denemenin temaya uyumlu dört adımı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Harita, var olmayan kuyruk yerine işlemin sürdüğünü tek bir durumla gösteren mevcut aktarımı yansıtır. <a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Yüklenme görünümü ekrandayken Vault sekmesi açık kalsın. Yenilemek/site verisini temizlemek kesebilir; sürdürme kuyruğu yoktur. Kilitlemek etkin arayüz oturumunu temizler ama aktarımı kesin olarak iptal etmez. Şifreleme durumunu tutan iş veya gönderilmiş istek tamamlanabilir. Yeniden denemeden Vault’u açıp hedefi yenileyin.
2. Çoklu yüklemede son dosya takıldı demeden öncekiler bitsin. `uploadFiles`, listeyi tek tek işler; yalnızca klasör yenilendikten sonra başarı bildirir.
3. Tarayıcı bağlantısını, etkin çalışma alanı depolamasını, yükleme ilkesini ve alanın mevcut çalışma alanına bağlı olduğunu kontrol edin. Kapsam gerektiren rette web durum yönetimi, alanı etkin çalışma alanına bağlayıp bir kez yeniden dener.
4. Kırmızı hatayı ve bildirimi okuyun. Yükleme hatası **Dosya yüklenemedi.** ve **Bildir**, indirme hatası **Dosya indirilemedi.** kullanır. Varsayılan mesajlar `Could not upload file.` ve `Could not download file.` olur.
5. Tekrar denemeden klasörü yenileyin. Son yenileme/bildirim hata verse de önceki işlem kaydedilmiş olabilir. Adın zaten bulunduğunu kontrol edin.
6. Bir seferde küçük tek dosya yüklemeyi veya indirmeyi deneyin. Vault açık metni en fazla 4 MiB’lik parçalara böler. Web durum yönetimi yine seçili dosyayı veya yeniden oluşturulan indirmeyi bellekte tutar.

**Eşzamanlılıkta kurtarma.** Çalışma alanı anahtarı yenilenirse istemci, anahtarın şifreleme korumasını yenileyip dosya kaydını en fazla beş kez deneyebilir. Sürekli değişen yoğun çalışma alanı sonsuz beklemek yerine sonunda hata döndürebilir.

**Arka planda sürme garantisi yoktur.** Tarayıcı Vault akışı, sekme kapandıktan veya cihaz uyuduktan sonra aktarımın süreceğini vaat etmez. Büyük dosyada tarayıcı etkin kalsın. Çok sayıda sekmenin oluşturduğu bellek yükünden kaçının.

## Beklenen sonuç

Yeniden denenen öğe, şifreli klasör yenilendiğinde bir kez görünür veya bildirebileceğiniz belirli bir hata verir. Mevcut Vault'un sunmadığı ilerleme yüzdesini veya devam edilebilir kuyruğu esas almazsınız.

## İlgili kılavuzlar

- [Vault kimliğini kurtarıp yeniden açın](/files/vault-recovery)
- [Vault parolası ve kurtarma anahtarıyla kilit açma sorunlarını çözün](/troubleshooting/vault-unlock)
