---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstünde Vault dosyasını yerele kaydedin",
  "summary": "Vault kilidini açın. Bir dosyayı güvenilir yerel hedefe indirip şifresini çözün. Diskte Vault dışında kalan düz metin kopyayı koruyun.",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/components/vault/UnlockGate.tsx, apps/desktop/src/renderer/lib/vault/store.ts ve apps/desktop/src/main/vault-save.ts üzerinden yerelde kaynak kodu incelendi. Üretimde Vault dosyasının şifresi çözülmedi.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "masaüstü Vault yerele kaydetme",
    "masaüstü uygulamasında Vault",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Vault içinden kaydetmek seçilen nesnenin şifresini cihazda çözer ve düz metin yerel kopya yazar. Bu sonuç artık Vault şifrelemesiyle korunmaz. Hedefini ve saklama süresini bilerek seçin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Vault dosyasını kaydetme: kilidi açın, İndir seçin, Şifresi çözülmüş dosyayı kaydet onayı verin, düz metni doğrulayıp koruyun." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bir Vault öğesini indirip şifresini çözün. Oluşan şifresiz yerel kopyayı kendi denetiminizde tutun. <a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

**Vault** bölümünü açın. Vault parolasıyla **Vault kilidini aç** veya **Kurtarma anahtarıyla kilidi aç** seçeneğini kullanın. Başlamadan hedef öğenin adını ve boyutunu doğrulayın. Masaüstü kaydedicisi aynı anda en fazla dört etkin veya bekleyen hedefe izin verir. Başka deneme **Aynı anda çok fazla indirme sürüyor.** döndürebilir.

## Adımlar

1. Vault kilidini açın. Etkin Vault çalışma alanında bilinen şifreli öğeyi seçin.
2. Öğenin **İndir** kontrolünü kullanın. **Şifresi çözülmüş dosyayı kaydet** başlıklı işletim sistemi penceresi açılır.
3. Güvenilir hedef seçin. Düzeltilmiş çıktı adını inceleyip kaydetmeyi onaylayın. Burada iptal etmek şifre çözmenin başlamasını engeller.
4. İçerik 4 MiB düz metin parçalarıyla çözülüp masaüstü hedefine akışla yazılırken bekleyin.
5. **Kaydedildi** bildirimini ve **Kaydedildi: {path}** kaydını doğrulayın. Dosyayı açıp beklenen içeriği karşılaştırın.
6. Artık gerekmiyorsa düz metin kopyayı yerel ilkeye göre taşıyın, şifreleyin veya silin.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Masaüstünden Vault dosyasını yerele kaydetme: dosya.dev Vault genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Masaüstünden Vault dosyasını yerele kaydetme: dosya.dev Vault genel bakış sayfası. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Platform destekliyorsa yeni çıktı yalnızca sahibine erişim veren `0600` modunu alır. Mevcut dosyanın üzerine yazmak önceki izinlerini korur. Yazma veya şifre çözme hatasında **Dosya indirilemedi.** görünür. Yazıcı iptal edilir ve kısmi düz metin çıktı kaldırılır.

Kaydetme şifreli Vault öğesini silmez veya değiştirmez. Akışta toplam dosya boyutu üst sınırı yoktur. Ancak her IPC parçası 64 MiB ile sınırlandırılır.

## Beklenen sonuç

Seçili öğe Vault içinde şifreli kalır. Onaylanan yerel yolda okunabilir düz metin kopyası bulunur. Kaydedildi kaydı, kopyanın tam nereye yazıldığını belirtir.

Yerel sonucu normal hassas veri olarak değerlendirin. Başarılı şifre çözme sonrası Vault kurtarma anahtarları ve şifrelemesi onu artık korumaz.

## İlgili kılavuzlar

- [Vault işleyişini anlayın](/files/vault-overview)
- [Vault kurtarma](/files/vault-recovery)
