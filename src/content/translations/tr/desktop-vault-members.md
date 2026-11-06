---
{
  "articleId": "hc-desktop-vault-members",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında Vault üyelerini inceleyin",
  "summary": "Vault üyeliğini inceleyin, mevcut dosya.dev hesabını davet edin, anahtar yenilemeyle erişimi geçersiz kılın. İzinleri ve sınırları anlayın.",
  "category": "desktop",
  "articleSlug": "desktop-vault-members",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/desktop/src/renderer/components/vault/VaultMembers.tsx, apps/desktop/src/renderer/lib/vault/engine.ts, packages/e2ee-client/src/workspace.ts ve apps/api/src/pages/api/e2ee/role-gates.unit.test.ts üzerinden yerelde doğrulandı. Üretim davranışı test edilmedi, üretimde işlem yapılmadı.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "masaüstü Vault üyeleri",
    "masaüstü uygulamasında Vault",
    "dosya.dev yardım",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "97f52ea45d08fc6f8de660c77947a6773acf807c7924865f1d92794bc04069e4"
}
---
**Üyeler** penceresi seçilen alanı şifreleme anahtarlarıyla açabilen hesapları listeler. Paylaşım, alan anahtarını mevcut dosya.dev hesabının açık şifreleme anahtarıyla şifreler. dosya.dev alan anahtarını öğrenmeden bu şifrelenmiş erişim iznini saklar.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp" alt="Masaüstü Vault üye akışı: üye listesi, e-posta davet alanı ve erişimi geçersiz kılma onayı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Şifreli erişim vermeden veya geçersiz kılmadan önce seçilen alan adını ve üyenin e-posta adresini doğrulayın. <a href="/screenshots/desktop-vault-members-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Vault kilidini açıp amaçlanan alanı açın. Pencere başlığı **Üyeler: _alan adı_** olur.
- Hedef kişinin dosya.dev hesabı ve E2EE kimliği olmalıdır. Anahtar dizininde e-posta adresi için kimlik yoksa **Bu kişi henüz şifrelemeyi ayarlamadı.** bildirilir.
- Depolama çalışma alanına bağlı alanda görüntülemek **view_team_members**, davet etmek **invite_members**, başka kişiyi çıkarmak **manage_roles** gerektirir. Çalışma alanına bağlı olmayan eski alanlarda başvurulacak çalışma alanı rolü bulunmadığından şifreli alan üyeliği kullanılır.
- Vault ayrıca plana bağlı kilitlenmez. İşlemleri çalışma alanı rolleri ve güncel alan üyeliği belirler.

## Adımlar

1. Açık alanda **Üyeler** seçeneğini seçin. E-posta adresinizi bulun. Liste satırınızı **Siz** ile işaretler ve o satırda geçersiz kılma düğmesi göstermez.
2. Davet için **ekip@example.com** alanına kişinin tam hesap e-postasını yazıp **Davet et** seçeneğini seçin. Enter aynı işlemi yapar.
3. Paylaşmadan önce kişiyi başka kanaldan doğrulayın. Pencere şu uyarıyı verir: **Erişim, ilk kullanımda güven ilkesine göre verilir. Kişinin kimliğini uygulama dışındaki bir kanaldan doğrulayın. Otomatik anahtar şeffaflığı koruması yakında sunulacak.**
4. Yeni e-postanın listede göründüğünü doğrulayın. Alıcı, masaüstü uygulaması üyelik listesini yenileyince alanı **Benimle paylaşılanlar** altında bulur. Şifrelenmemiş dosya e-postayla gönderilmez.
5. Başka üyeyi çıkarmak için **Erişim iznini geçersiz kıl** seçeneğini seçin. **Erişim izni geçersiz kılınsın mı?** açıklamasını okuyun. Hem e-postayı hem alan adını doğruladıktan sonra **Geçersiz kıl** seçeneğini seçin.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Şifrelenmiş alan anahtarının her izinli üye için ayrı şifrelenmesini gösteren Vault genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Her izinli üye alanın düz metin şifreleme anahtarı yerine kendisi için şifrelenmiş anahtar erişim izni alır. <a href="/screenshots/vault-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Erişimi geçersiz kılınca ne değişir?

Erişimi geçersiz kılma, alan anahtarını yeniler. Kalan her üye için dosya ve klasör kayıtlarını yeniden şifreler. Bu yüzden büyük bir alan uzun süre meşgul kalabilir. Liste yenilenene kadar dosya.dev uygulamasını açık tutun. Çıkarılan kişi gelecekteki içeriği okuyamaz. Önceden indirdikleri ise kendisinde kalır ve geri çağrılamaz.

Oturum açan üye kendi erişimini geçersiz kılamaz. Masaüstü arayüzü o satırda **Erişim iznini geçersiz kıl** göstermez. Şifreleme istemcisi anahtar yenileme isteğinden önce kendini çıkarmayı reddeder. Mevcut başka bir üye, listeden alanı oluşturan kişinin erişimini geçersiz kılmayı deneyebilir. Anahtar yenileme uç noktası bunu **The creator of this workspace cannot be revoked** ile reddeder. Bu güvenlik açısından önemli işlem otomatik geri alınmaz. Yanlışlıkla çıkarıldıysa yeni şifrelenmiş anahtar izniyle yeniden erişim verilmelidir.

## Sorun giderme

- **You don’t have permission to view members of this workspace**: çalışma alanı yöneticisinden **view_team_members** isteyin.
- **You don’t have permission to add members to this workspace**: sahip veya rol yöneticisi **invite_members** vermeli ya da daveti yapmalıdır.
- **You don’t have permission to remove members from this workspace**: güncel rolde **manage_roles** yoktur.
- **Geçersiz kılınamadı.** mevcut üyeliği yerinde bırakır. Bağlantı veya izin düzeldikten sonra yeniden deneyin. Anahtar yenilemenin tamamlandığını varsaymayın.
- **Henüz üye yok.** liste isteğinin görünür satır döndürmemesi olabilir. Erişim vermeden önce üyeliğinizin sürdüğünü doğrulayıp alanı yeniden açın.

## Beklenen sonuç

Liste tamamlanmış erişim verme veya geçersiz kılma işlemini yansıtır. Davet edilen kişi kendi anahtarlarıyla şifreli erişim alır. Başarılı anahtar yenileme sonrası çıkarılan hesap gelecekteki alan erişimini kaybeder. Önceden dışarı aktarılan kopyalar dosya.dev denetimi dışında kalır.

## İlgili kılavuzlar

- [Vault işleyişini anlayın](/files/vault-overview)
- [Vault kurtarma](/files/vault-recovery)
