---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "tr",
  "revision": 1,
  "title": "Mobilde Vault aktarım ilerlemesini inceleyin",
  "summary": "Vault yükleme ve indirme bayt ilerlemesini okuyun. Yüklemeleri güvenle yeniden deneyin, indirmeye özel hataları giderin ve beş dakikalık kilit sınırını anlayın.",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/vault/ui/TransferBar.tsx, apps/mobile/src/vault/store.ts, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/app/(tabs)/vault/file.tsx kaynaklarıyla yerel olarak incelendi. Üretim davranışı denenmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "mobil Vault aktarım ilerlemesi",
    "Mobil uygulamada Vault",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
Vault aktarımları yalnızca kilidi açık oturumda bulunur. Her satır dosya adını ve yazılan baytları `_done_ of _total_` biçiminde gösterir. Tamamlanan satırlar kendiliğinden kaybolur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="Mobil Vault alanını açık tutun, başarısız yüklemeyi aynı satırda yeniden deneyin. Şifreli hedef kaydını doğrulayıp beş dakikalık arka plan kilidinden önce bitirin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobil Vault alanını açık tutup başarısız yüklemeyi aynı satırda yeniden deneyin. Şifreli hedef kaydını doğrulayın ve beş dakikalık arka plan kilidinden önce bitirin. <a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Başarısız yükleme **_name_ yüklenemedi.** der ve **Tekrar** ile **Kapat** işlemlerini tutar. Yeniden deneme aynı satırı ve kaynağı kullanır; kopya yükleyebilecek ikinci hata satırı bırakmaz. Başarısız indirme **_name_ indirilemedi.** der ama yeniden deneme verisi yoktur. Kapatıp klasöre dönün ve dosyayı yeniden açın.

## Adımlar

1. Aktarım etkinken Vault kilidini açık tutup ilgili alanda kalın.
2. Satırdaki dosya adını ve bayt sayacını okuyun. Toplam bilinmiyorsa yalnızca tamamlanan baytlar görünür.
3. **_name_ yüklenemedi.** için bağlantıyı veya çalışma alanına bağlanmayı düzeltip aynı satırda **Tekrar** seçeneğine dokunun.
4. **_name_ indirilemedi.** için **Kapat** seçeneğine dokunun. Alan klasörüne dönüp yeni indirme başlatmak için dosyayı yeniden açın.
5. Tamamlanan yükleme satırı kaldırılınca hedef klasörü yenileyin veya inceleyip yeni şifreli kaydı açın.
6. Vault’u arka planda beş dakika bırakmadan aktarımları tamamlayın veya bilinçli olarak terk edin. Otomatik kilit indirmeleri iptal edip çözülmüş önbelleği siler.

412 yanıtından sonra yüklemeler çalışma alanına bağlanmayı bir kez yeniden deneyebilir. **Kapat** yalnızca durum satırını kaldırır. Etkin yüklemede basmak yüklemeyi iptal etmez. Başarısız yüklemeyi kapatmak seçicinin şifrelenmemiş önbellek kopyasını da siler; **Tekrar** artık kalmaz. Kilitleme tüm aktarım satırlarını temizler, önbellek indirmelerini iptal eder ve çözülmüş dosyaları oturumdan kaldırır.

## Beklenen sonuç

Başarılı aktarım satırı kaybolur. Yüklenen kayıt bulunur veya indirilen dosya oturum önbelleğinden açılır. Başarısız yüklemede yeniden deneme seçeneği görünür kalır. Başarısız indirme kapatıldıktan sonra dosyayı yeniden açarak başlatılır.

## İlgili rehberler

- [Vault’u ayarlayın](/files/vault-setup)
- [Vault üyelerini yönetin](/files/vault-member-access)
