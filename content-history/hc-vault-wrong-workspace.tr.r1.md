---
{
  "articleId": "hc-vault-wrong-workspace",
  "locale": "tr",
  "revision": 1,
  "title": "Doğru çalışma alanının Vault alanlarını gösterin",
  "summary": "Mobil Vault’u beklenen şifrelenmiş alanın bağlı olduğu çalışma alanına geçirin. Alanlarım ile Benimle paylaşılanlar’ı ayırın; hesaba özel listeyi güvenle yenileyin.",
  "category": "files",
  "articleSlug": "vault-wrong-workspace",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Mobil çalışma alanı başlığı, Vault alan keşfi, etkin çalışma alanı filtresi, paylaşılan alan listesi, hesaba özel saklama ve kilit açma davranışı 2026-10-14 tarihinde yerel ürün kaynağıyla doğrulandı. Görsel ve tekrarlanan metin, rehberin mevcut görev talimatları ve ekran görüntüsü konusuyla incelendi. Geçiş: apps/help/scripts/rewrite-task-copy.mjs. Ürün davranışı/görseller değişmedi.",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault yanlış çalışma alanı",
    "şifrelenmiş bulut depolama çalışma alanı",
    "Vault alanı eksik",
    "Vault çalışma alanını değiştirme",
    "dosya.dev Vault"
  ],
  "sourceRevision": 3,
  "sourceHash": "396550a4814383f20dca5cab24c8ece703b6679ea3519a9c507da4eba0e442df"
}
---
Mobil Vault başlıktaki çalışma alanıyla **Alanlarım** bölümünü filtreler. Başka çalışma alanına bağlı alan, bağlamı değiştirene kadar burada görünmez. Başkasının paylaştıkları ayrı **Benimle paylaşılanlar** altındadır.

<figure class="help-screenshot"><a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp"><img src="/screenshots/vault-workspace-scope-map-2026-10-14.webp" alt="Doğru çalışma alanının Vault alanlarını gösterme akışı: başlığa dokunup Çalışma alanlarınız’ı açın. Alanda beklenen klasör veya zararsız dosyayı doğrulayın." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Arayüz haritası: Vault çalışma alanı başlığını okuyun, bağlamı değiştirin. Önce Alanlarım, sonra Benimle paylaşılanlar bölümünü kontrol edin. <a href="/screenshots/vault-workspace-scope-map-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Beklenen alanın hangi dosya.dev hesabına ait olduğunu veya hangi hesapla paylaşıldığını doğrulayın.
- Alanla ilişkili normal dosya.dev çalışma alanını belirleyin.
- Vault parolasını ve çevrimdışı kurtarma anahtarını gizli tutun. Vault açık kaldıkça çalışma alanı değişimi bunları yeniden istemez.
- Mevcut görünümde alan yok diye yenisini oluşturmayın.

## Adımlar: Vault çalışma alanı kapsamını değiştirin

1. **Vault** sekmesini açıp normal biçimde kilidini açın.
2. İçeriğin üzerindeki başlıkta çalışma alanı adını okuyun.
3. Başlığa dokunup **Çalışma alanlarınız** bölümünü açın.
4. Eksik alana bağlı çalışma alanını seçin. Geçiş bitsin.
5. **Alanlarım** bölümüne dönüp beklenen adı arayın.
6. Başka cihazda oluşturuldu/adlandırıldıysa keşifte görünen geçici adın şifrelenmiş üstveriden güncellenmesine zaman tanıyın.
7. Başkası paylaştıysa **Benimle paylaşılanlar** bölümünü kontrol edin. Paylaşılanlar, etkin çalışma alanının **Alanlarım** filtresinden ayrı listelenir.
8. Alanı açıp beklenen klasör veya zararsız dosyayı doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Çevrimdışı kurtarma anahtarıyla şifrelenmiş alanları açmak için dosya.dev Vault kurtarma ekranı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Kurtarmayla kilit açmak Vault kimliğine erişimi geri verir. Çalışma alanı seçmez veya alanı çalışma alanları arasında taşımaz. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

**Alanlarım**, seçili çalışma alanına bağlı alanları gösterir. Bekleneni açınca kendi şifresi çözülmüş içeriği görünür. Paylaşılan alan, hangi çalışma alanı etkin olursa olsun **Benimle paylaşılanlar** altında kalır.

## Sınırlar ve önemli ayrıntılar

- Bilinen alan listesi telefonda oturum açılan hesaba göre saklanır. Başka dosya.dev hesabına geçmek mevcut Vault kimliğini ve listeyi değiştirir.
- Genel çalışma alanı ilişkisi kayıtlı olmayan eski alanlar farklı çalışma alanı bağlamlarında görünebilir.
- **Yeni alan**, oluşturma anında etkin çalışma alanına bağlanır. Oluşturmadan başlığı doğrulayın.
- Çalışma alanı değişimi liste filtresini değiştirir. Dosyaların şifresini çözmez, kopyalamaz, adlandırmaz veya taşımaz.

## Sorun giderme

**Doğru çalışma alanında alan yok.** Hesabı doğrulayıp Vault’u açın; ilk keşif isteğinin bitmesini bekleyin. Kimlik veya alan kontrolü hata verirse **Tekrar** kullanın.

**Alan geçici adla görünüyor.** Vault’un kilidi açıkken listeyi kısa süre açık tutun. Adlar şifrelenmiş alan üstverisinden arka planda çözümlenir.

**Alan size ait değil, paylaşılmış.** **Benimle paylaşılanlar** altına bakın. Bilerek **Alanlarım** bölümünden ayrıdır.

**Vault kurtarma bilgisi istiyor.** Önce normal kilit açma/kurtarmayı tamamlayın. Destek kayıp Vault parolasını veya kurtarma anahtarını yeniden oluşturamaz.

## İlgili kılavuzlar

- [Vault’u kurtarın](/files/vault-recovery)
- [Vault kilit açma sorunlarını giderin](/troubleshooting/vault-unlock)
