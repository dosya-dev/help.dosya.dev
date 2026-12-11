---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "tr",
  "revision": 4,
  "title": "dosya.dev CLI çıkış kodlarını yönetin",
  "summary": "Betiklerde sonraki adımı dosya.dev CLI çıkış koduna göre belirleyin. stderr çıktısını saklayın. Kullanım, kimlik doğrulama, ağ, izin, kısmi çalışma ve bakım sonuçlarını ayırt edin.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11 tarihinde CLI 1.2.0 için apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts ve apps/cli/src/commands/upload.ts üzerinden yerel inceleme yapıldı. Üretim komutları çalıştırılmadı.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI çıkış kodu yönetimi",
    "dosya.dev CLI otomasyon ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama API"
  ],
  "sourceRevision": 6,
  "sourceHash": "633692c4c2bc62297d578cb2148c84cd60fc997730da23a9f4d96ea8cd700e1f"
}
---
dosya.dev CLI otomasyonda sabit durum kodları kullanır: 0 başarı, 1 genel hata, 2 kullanım, 3 doğrulama, 4 ağ, 5 izin reddi, 6 kısmi sonuç, 75 bakım. Sinyal çıkışları SIGINT için 130, SIGTERM için 143 kalır. Çıkış 6, CLI 1.2.0 ile geldi. Sürümünüzü görmek için `dosya --version` çalıştırın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="Dört panelde akışlar ve durum yakalanır. Kısmi sonuç olan çıkış 6, başarısız çıkış 1 ile karıştırılmadan ayrılır. Kullanım/doğrulama hatası sınıflandırılır. Bakım nedeniyle iş yeniden zamanlanır." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Şema akış ve durumu yakalamayı, kısmi bir çalışmayı (çıkış 6) başarısız olandan (çıkış 1) ayırmayı, kullanım/doğrulama hatalarını sınıflandırmayı ve bakım nedeniyle işi yeniden zamanlamayı gösterir. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- stdout, stderr ve `$?` ayrı yakalansın. Normal metin/JSON stdout kullanır. Tanılama, uyarı, hata ayıklama ve ilerleme stderr kullanır.
- İşin hangi sınıfları tekrar deneyebileceğini belirleyin. Doğrulama ve izin hataları sık tekrar değil düzeltme ister.
- `surface_disabled` kodlu 503 doğrudan bakım çıkışı 75 olur.

## Adımlar

1. stdout doğrudan başka işleme yönlendirilmeden komutu çalıştırın. Önce iki akışı ve ilk çıkış durumunu saklayın.
2. 0 komut başarısıdır. 6 kısmi sonuçtur: `dosya sync run` işin bir bölümünü yaptı ama bazı dosyalar başarısız oldu veya silmeler bekletildi, ya da `dosya verify` eksik veya farklı dosyalar buldu. Aynı komutu yeniden çalıştırın veya etkilenen dosyaları görmek için `--json` çıktısını okuyun. Özyinelemeli `dosya upload` herhangi bir dosya başarısız olduğunda yine 1 ile çıkar. `--json` ile verdiği sonuç kaydı yüklenen ve başarısız dosyaları listeler.
3. 2 geçersiz sözdizimi/argüman, 3 eksik veya reddedilen erişim bilgisi, 5 doğrulanmış kişinin izninin olmamasıdır.
4. 4 aktarım veya bağlantı hatasıdır. Yalnız komutun tekrarı güvenliyse sınırlı sayıda yeniden deneyin.
5. 75, `surface_disabled` dahil geçici bakımdır. Kalıcı ayar hatası saymak yerine sorumlu kişinin onayladığı gecikmeden sonra zamanlayın.
6. stderr ve sayısal durumu kaydedin. 130/143 iptal olarak korunsun. Zamanlayıcı kesilen işi uygulama hatası sanmasın.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya.dev CLI çıkış kodları için kurulum ve komut başvuruları sunan CLI genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLI genel bakışı “dosya.dev CLI çıkış kodlarını yönetin” rehberinin kurulum ve komut başvurularını sunar. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Otomasyon ilk sayısal duruma göre dallanır. stderr tanılamasını okunabilir biçimde saklar. Hatanın kullanım, doğrulama, ağ, izin reddi veya bakım olduğunu tahmin etmek için mesaj ayrıştırmaz.

## Sorun giderme

**Boru hattı ayrıştırıcının durumunu bildiriyor.** `jq` çağırmadan dosya.dev işlem durumunu kaydedin. Ya da kabuğun boru hattı durum yönetimini bilinçli açın.

**Çıkış 1 ayrıntısı az.** stderr inceleyin. Daha dar duruma eşlenmeyen hataların genel sınıfıdır. `dosya sync run` için çıkış 1 planlanan işin hiçbirinin yapılamadığını, çıkış 6 ise bir bölümünün yapıldığını gösterir.

**Bir iş çıkış 6 değerini başarı saydı.** Çıkış 6 hiçbir zaman başarı değildir. Yalnızca sıfırdan farklı kodu kontrol eden zamanlayıcı bunu zaten yakalar. Yalnızca 1 değerine bakan zamanlayıcı ise kaçırır.

**Tekrar deneme veriyi iki kez değiştirebilir.** Önce uzak durumu doğrulayın. Kod hata sınıfını belirtir. Sunucunun bağlantı bitmeden yazmayı kaydedip kaydetmediğini belirtmez.

## İlgili rehberler

- [dosya.dev CLI kimlik doğrulaması](/developers/cli-authenticate)
- [CLI JSON çıktısını kullanma](/developers/cli-json-output)
- [dosya.dev CLI ile klasör yedekleyin](/developers/cli-backup-folder)
