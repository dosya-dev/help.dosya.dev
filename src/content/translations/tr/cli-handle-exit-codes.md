---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "tr",
  "revision": 3,
  "title": "dosya.dev CLI çıkış kodlarını yönetin",
  "summary": "Betiklerde sonraki adımı dosya.dev CLI çıkış koduna göre belirleyin. stderr çıktısını saklayın. Kullanım, kimlik doğrulama, ağ, izin ve bakım hatalarını ayırt edin.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-15 tarihinde apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/client.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts ve apps/cli/src/commands/sync.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI çıkış kodu yönetimi",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
dosya.dev CLI otomasyonda sabit durum kodları kullanır: 0 başarı, 1 genel hata, 2 kullanım, 3 doğrulama, 4 ağ, 5 izin reddi, 75 bakım. Sinyal çıkışları SIGINT için 130, SIGTERM için 143 kalır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Dört panelde akışlar ve durum yakalanır. --json ile üretilip çıkış 1 veren grup yanıtı ayrıştırılır. Kullanım/doğrulama hatası sınıflandırılır. Bakım nedeniyle iş yeniden zamanlanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema akış ve durumu yakalamayı, kısmi hatada 1 ile çıkan `--json` çalışmasının komuta özel grup JSON yanıtını ayrıştırmayı, kullanım/doğrulama hatalarını sınıflandırmayı ve bakım nedeniyle işi yeniden zamanlamayı gösterir. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- stdout, stderr ve `$?` ayrı yakalansın. Normal metin/JSON stdout kullanır. Tanılama, uyarı, hata ayıklama ve ilerleme stderr kullanır.
- İşin hangi sınıfları tekrar deneyebileceğini belirleyin. Doğrulama ve izin hataları sık tekrar değil düzeltme ister.
- `surface_disabled` kodlu 503 doğrudan bakım çıkışı 75 olur.

## Adımlar

1. stdout doğrudan başka işleme yönlendirilmeden komutu çalıştırın. Önce iki akışı ve ilk çıkış durumunu saklayın.
2. 0 komut başarısıdır. Grup komutu `--json` ile çağrıldıysa bir veya daha fazla başarısız öğe genelde komuta özel JSON ve çıkış 1 üretir. Başarı sayıları ve hata ayrıntıları için yanıtı ayrıştırın.
3. 2 geçersiz sözdizimi/argüman, 3 eksik veya reddedilen erişim bilgisi, 5 doğrulanmış kişinin izninin olmamasıdır.
4. 4 aktarım veya bağlantı hatasıdır. Yalnız komutun tekrarı güvenliyse sınırlı sayıda yeniden deneyin.
5. 75, `surface_disabled` dahil geçici bakımdır. Kalıcı ayar hatası saymak yerine sorumlu kişinin onayladığı gecikmeden sonra zamanlayın.
6. stderr ve sayısal durumu kaydedin. 130/143 iptal olarak korunsun. Zamanlayıcı kesilen işi uygulama hatası sanmasın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya.dev CLI çıkış kodları için kurulum ve komut başvuruları sunan CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “dosya.dev CLI çıkış kodlarını yönetin” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Otomasyon ilk sayısal duruma göre dallanır. stderr tanılamasını okunabilir biçimde saklar. Hatanın kullanım, doğrulama, ağ, izin reddi veya bakım olduğunu tahmin etmek için mesaj ayrıştırmaz.

## Sorun giderme

**Boru hattı ayrıştırıcının durumunu bildiriyor.** `jq` çağırmadan dosya.dev işlem durumunu kaydedin. Ya da kabuğun boru hattı durum yönetimini bilinçli açın.

**Çıkış 1 ayrıntısı az.** stderr inceleyin. Daha dar duruma eşlenmeyen hataların genel sınıfıdır.

**Tekrar deneme veriyi iki kez değiştirebilir.** Önce uzak durumu doğrulayın. Kod hata sınıfını belirtir. Sunucunun bağlantı bitmeden yazmayı kaydedip kaydetmediğini belirtmez.

## İlgili rehberler

- [dosya.dev CLI kimlik doğrulaması](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanma](/developers/cli-json-output)
