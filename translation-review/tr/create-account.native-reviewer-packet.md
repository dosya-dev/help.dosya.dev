# Reviewer packet: Turkish, create-account.reviewer.batch

Prepared 2026-10-22. Screen: Complete help article flow: Creating an account and verifying your email. Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive.

## Brief

You are checking Turkish copy for dosya, a cloud storage app for teams. The app addresses users as siz. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | Turkish | Where | Agree? / Your term |
|---|---|---|---|
| workspace | çalışma alanı | everywhere | |
| workspace settings | Çalışma alanı ayarları | settings page heading | |
| workspace info | Çalışma alanı bilgileri | settings section | |
| member | üye | people in a workspace | |
| owner | sahip | workspace owner | |
| ownership | sahiplik | transfer ownership | |
| transfer ownership | Sahipliği devret | danger zone | |
| danger zone | Kritik işlemler | settings section | |
| hard limits | Üst sınırlar | settings section | |
| session timeout | Oturum süresi | security select label; value is a duration | |
| share link | paylaşım bağlantısı | everywhere | |
| expiry | geçerlilik süresi | link lifetime labels | |
| download rate limit | Saatlik indirme sınırı | security select label; count per hour | |
| location | Depolama konumu | storage region field (2026-10-16: generic rejection Konum, Yer removed; valid elsewhere, e.g. çöp kutusu, Yer imleri, zip dizini) | |
| region | bölge | storage region picker | |
| plan | plan | billing (2026-10-16: generic rejection paket removed; valid elsewhere, e.g. çöp kutusu, Yer imleri, zip dizini) | |
| see plans | Planları gör | locked feature cards | |
| configure | Ayarla | feature cards | |
| manage | Yönet | everywhere | |
| remove | Kaldır | detaches, does not destroy | |
| delete | Sil | destroys data | |
| cancel | İptal | dialogs | |
| save | Kaydet | forms | |
| edit | Düzenle | roles table | |
| view | Görüntüle | roles table | |
| permission | izin | roles | |
| role | rol | roles | |
| file | dosya | everywhere; also the brand, see voice guide | |
| folder | klasör | everywhere (2026-10-16: generic rejection dizin removed; valid elsewhere, e.g. çöp kutusu, Yer imleri, zip dizini) | |
| upload | yükle | everywhere | |
| download | indir | everywhere | |
| download (noun) | indirme | limits, billing | |
| password | parola | everywhere | |
| sign in | oturum aç | auth | |
| sign out | çıkış yap | auth | |
| sign up | kaydol | auth | |
| two-factor authentication | iki adımlı doğrulama | sentences and explanatory text; short UI (buttons, short labels, titles) uses 2FA | |
| verification code | doğrulama kodu | emails, 2FA | |
| trash | çöp kutusu | files (2026-10-16: generic rejection çöp removed; valid elsewhere, e.g. çöp kutusu, Yer imleri, zip dizini) | |
| backup | yedek | photos, NAS, WordPress | |
| back up | yedekle | photos, NAS | |
| camera roll | galeri | mobile photo backup | |
| file request | dosya isteği | collect files from anyone | |
| invite | davet et | team | |
| invitation | davet | team, email | |
| settings | ayarlar | everywhere | |
| branding | markalama | white-label feature | |
| team | ekip | everywhere | |
| teammate | ekip arkadaşı | marketing | |
| cloud storage | bulut depolama | marketing | |
| storage | depolama alanı | quota, plans | |
| locked | kilitli | password-protected folder | |
| no entries | Kayıt yok | tables | |
| icon | simge | workspace icon | |
| colour | renk | workspace colour | |
| permanently (delete) | kalıcı olarak | irreversible delete | |
| leave (workspace) | ayrıl | leave workspace (2026-10-16: generic rejection çık removed; valid elsewhere, e.g. çöp kutusu, Yer imleri, zip dizini) | |
| email (message) | e-posta | emails | |
| map | harita | photo map | |
| default | varsayılan | settings labels | |
| regular member | normal üye | transfer ownership dialog | |
| link (share link, short form) | bağlantı | security labels where the 36-char budget cannot hold paylaşım bağlantısı; only next to other share-link settings | |
| link expiry (short form) | bağlantı süresi | security select labels with a qualifier (en uzun, varsayılan); long form stays geçerlilik süresi | |
| reset password | parolayı sıfırla | auth emails | |
| ignore (an email) | yok say | email footers | |
| browse | göz at | photos marketing | |
| sync | senkronizasyon | desktop sync screen, menus and summaries | |
| sync (verb) | senkronize et | desktop synchronization commands | |
| dashboard | genel bakış | desktop summary page | |
| revoke | geçersiz kıl | invitations and access grants | |
| retry | yeniden dene | retry actions, including Try again | |
| version | sürüm | file history and application updates | |
| view only | salt görüntüleme | file lock mode; not roles table permission cells | |
| Mac App Store | Mac App Store | official application store name | |
| Microsoft Store | Microsoft Store | official application store name | |
| Snap Store | Snap Store | official application store name | |
| playback | oynatma | audio and video players | |
| queue (audio) | kuyruk | audio player track queue | |
| lyrics | şarkı sözleri | audio lyrics panel | |
| loop (audio) | döngü | A-B playback loop | |
| sleep timer | uyku zamanlayıcısı | audio playback stopping timer | |
| track (audio) | parça | audio player track navigation | |
| archive | arşiv | compressed-file viewers and extraction | |
| disk image | disk görüntüsü | ISO and other disk-image formats | |
| entry (archive) | kayıt | archive listing, including files and folders | |
| preview | önizleme | file viewers and preview tabs | |
| Markdown | Markdown | name of the document markup format | |
| Live Photo | Live Photo | Apple paired still-image and video media format | |
| CSV | CSV | comma-separated-values file format | |
| VLC | VLC | external media player name | |
| bookmark | yer imi | book reader saved reading location; not the storage-region field | |
| contents (book) | içindekiler | book reader table of contents | |
| central directory (ZIP) | merkezi dizin | ZIP format metadata index, not a file-system folder | |
| encryption | şifreleme | cryptography; the password itself is always parola | |
| stream (data) | veri akışı | file decoder and transfer data streams | |
| package document (EPUB) | paket belgesi | EPUB package metadata document, not a billing plan | |
| audio | ses | audio file category | |
| document | belge | office document files | |
| image | görsel | image files; disk image remains disk görüntüsü | |
| import (noun) | içe aktarma | file origin and import flow names | |
| import (verb) | içe aktar | file import actions | |
| mobile | mobil | mobile app and device origin | |
| desktop | masaüstü | desktop app and file origin | |
| Live (photo badge) | canlı | compact Live Photo badges, not live broadcasts | |
| lock (verb) | kilitle | file and vault lock commands | |
| lock (noun) | kilit | file lock status badges and metadata | |
| unlock | kilidi aç | file and vault unlock commands | |
| match app | uygulamayla aynı | book reader appearance follows application theme | |
| sepia | sepya | book reader appearance palette | |
| decoder | çözücü | media file decoding | |
| decode (media) | çözümle | image, audio and video decoding | |
| contact | kişi | vCard contacts and contact viewer | |
| copy | kopyala | file copying operations | |
| move | taşı | moving files and folders | |
| rename | yeniden adlandır | renaming files and folders | |
| restore | geri yükle | restoring a deleted file or prior version | |
| share | paylaş | file and folder sharing | |
| skip | atla | skipped file uploads or extraction items | |
| appearance | görünüm | application visual-theme settings | |
| favourites | favoriler | favourited file list | |
| pause sync | senkronizasyonu duraklat | global sync pause command | |
| resume sync | senkronizasyonu sürdür | global sync resume command | |
| details | ayrıntılar | file and request metadata panels | |
| expired | süresi doldu | share links and file requests | |
| graphite | grafit | shared color palette | |
| teal | turkuaz | shared color palette | |
| violet | mor | shared color palette | |
| check for updates | güncellemeleri denetle | application update checks | |
| install | kur | application and update installation | |
| installation | kurulum | application and update installation | |
| update (noun) | güncelleme | application updates | |
| latest (version) | en yeni | application release and file-version badges | |
| Apple | Apple | authentication provider and company name | |
| GitHub | GitHub | authentication provider and product name | |
| Google | Google | authentication provider and company name | |
| passphrase | parola cümlesi | memorable multiword password phrase | |
| browser | tarayıcı | external browser and web-app handoff | |
| open on web | tarayıcıda aç | desktop handoff to the web app | |
| Finder | Finder | Apple's native file manager | |
| macOS | macOS | Apple operating system name | |
| System Settings (macOS) | Sistem Ayarları | native macOS settings application | |
| File Providers (macOS section) | Dosya Sağlayıcıları | native macOS extension-approval section | |
| session | oturum | authenticated account sessions | |
| report a problem | sorunu bildir | support problem-report action in error panels and native menus | |
| sidebar | kenar çubuğu | application and Finder navigation sidebars | |
| Terms of Service | Hizmet Koşulları | linked legal terms document | |
| Privacy Policy | Gizlilik Politikası | linked privacy document | |
| clipboard | pano | system clipboard for copied text | |
| message (user-written) | mesaj | optional note attached to a share or file request | |
| never (expiry) | süresiz | link lifetime with no automatic expiration | |
| root (folder level) | kök | top-level file destination outside named folders | |
| API base | API temel adresi | initialized API server base address | |
| compression | sıkıştırma | archive and file compression methods | |
| upload (noun) | yükleme | file transfer operations | |
| part (upload) | parça | numbered segments of a multipart file upload | |
| admin | yönetici | workspace administrator role, distinct from owner Sahip | |
| viewer (role) | görüntüleyen | view-only workspace member; not a viewer application or permission verb | |
| chunk (data) | veri parçası | binary transfer chunks, distinct from numbered multipart upload parts | |
| bug report (noun) | hata bildirimi | support form heading, distinct from the report command | |
| Linux | Linux | operating system name | |
| Windows | Windows | operating system name | |
| activity | etkinlik | workspace and team event feeds | |
| item | öğe | combined file and folder counts | |
| sign-up (noun) | kayıt | account creation process, distinct from the action kaydol | |
| authenticator app | kimlik doğrulama uygulaması | application producing sign-in verification codes | |
| recovery code | kurtarma kodu | saved backup code for account authentication | |
| AES-256 | AES-256 | encryption algorithm identifier | |
| system tray | sistem tepsisi | operating-system tray area for background status | |
| two-way sync | çift yönlü senkronizasyon | sync mode sending changes in both directions | |
| ZIP | ZIP | ZIP archive format | |
| bundle (share) | dosya grubu | set of files covered by one sharing link | |
| tile (media) | kutucuk | media library grid tiles | |
| ID | kimlik | unique file and folder identifier metadata | |
| PDF | PDF | PDF document format | |
| comment | yorum | file discussion comments | |
| library | kitaplık | file media library across workspace folders | |
| TLS 1.3 | TLS 1.3 | transport encryption protocol version; version punctuation is unchanged | |
| upload queue | yükleme kuyruğu | pending and completed file upload list | |
| egress fee | veri çıkış ücreti | charges for data transferred out of cloud storage | |
| sync pair | senkronizasyon çifti | paired local and cloud folders with one synchronization configuration | |
| conflict | çakışma | file changed on both sides | |
| conflict resolution | çakışma çözümü | strategy for divergent file versions | |
| Full Sync | Tam senkronizasyon | bidirectional mirror, including deletions | |
| Push to Cloud | Buluta gönder | one-way local-to-cloud mirror with deletions | |
| Pull from Cloud | Buluttan al | one-way cloud-to-local mirror with deletions | |
| Protect & Upload | Koru ve yükle | upload without deleting cloud files | |
| Save to Device | Cihaza kaydet | download without deleting local files | |
| snooze sync | süreli duraklatma | timed pause followed by automatic resumption | |
| sync engine | senkronizasyon motoru | background process performing synchronization | |
| exclusion pattern | dışlama kalıbı | file or folder pattern skipped during synchronization | |
| conflict copy | çakışma kopyası | renamed local version retained alongside the cloud version | |
| remote (sync copy) | bulut | cloud-side file version in sync conflict cards | |
| symbolic link | sembolik bağlantı | file-system symbolic links | |
| junction | klasör birleşim noktası | Windows directory junction file-system entry | |
| download sidecar | indirme yardımcı dosyası | temporary companion files used for resumable downloads | |
| home folder | ana klasör | operating-system user home folder | |
| metadata | üstveri | file metadata | |
| AppleDouble | AppleDouble | Apple metadata companion-file format | |
| HTTP | HTTP | HTTP status and transfer diagnostics | |
| JSON | JSON | structured response format | |
| Content-Length | Content-Length | HTTP declared response length | |
| Content-Range | Content-Range | HTTP byte-range response metadata | |
| manifest (upload) | yükleme listesi | server manifest describing files to upload | |
| cache | önbellek | local downloaded previews and cached application data | |
| thumbnail | küçük resim | small file preview image | |
| troubleshooting | sorun giderme | desktop support and repair controls | |
| support ticket | destek talebi | support issue created by bug reports | |
| log (application) | günlük kaydı | application diagnostic logs | |
| avatar | profil fotoğrafı | custom account avatar image | |
| API key | API anahtarı | account API authentication key | |
| billing | faturalandırma | account billing controls | |
| subscription | abonelik | ongoing paid subscription, distinct from plan = plan | |
| revoke (session) | sonlandır | terminate an authenticated account session | |
| identity (profile) | profil bilgileri | account name, avatar and email section | |
| QR code | QR kodu | authenticator provisioning image | |
| Google Authenticator | Google Authenticator | authentication application name | |
| Authy | Authy | authentication application name | |
| theme | tema | application visual theme | |
| preferences | tercihler | account notification choices | |
| full name | ad soyad | account holder’s full display name | |
| Space (Vault) | alan | encrypted container inside Vault, distinct from an ordinary workspace çalışma alanı | |
| recovery key | kurtarma anahtarı | one-time key for recovering the Vault encryption identity, not a two-factor recovery code | |
| Vault identity | Vault kimliği | cryptographic identity whose destruction makes encrypted content permanently unreadable | |
| end-to-end encryption | uçtan uca şifreleme | client-side encryption before data leaves the computer | |
| ciphertext | şifrelenmiş veri | encrypted data stored by the server | |
| decryption | şifre çözme | cryptographic operation; not the account password parola | |
| trust-on-first-use | ilk kullanımda güven | initial trust model for encrypted sharing | |
| key transparency | anahtar şeffaflığı | future automatic cryptographic-key verification protection | |
| re-key | anahtarı yenile | replace Space encryption keys following access revocation | |
| password manager | parola yöneticisi | application used to store passwords and recovery keys | |
| family plan | aile planı | paid storage shared among family accounts | |
| place (family plan) | kontenjan | available or purchased family-member slots, not storage region or a physical location | |
| storage pool | ortak depolama alanı | capacity shared by family accounts while their files remain private | |
| free plan | ücretsiz plan | account tier with no charge, distinct from unused storage capacity | |
| unread | okunmamış | notification inbox read status | |
| changelog | yenilikler | application menu leading to the changelog | |
| build (application) | derleme | downloadable compiled application builds | |
| AppImage | AppImage | Linux application distribution file format | |
| snapd | snapd | Snap update daemon | |
| snap (application package) | snap | Snap Store application package format | |
| software package | yazılım paketi | open-source dependency package, not a billing plan | |
| licence | lisans | software usage licences | |
| acknowledgements | açık kaynak bildirimleri | About section listing open-source dependencies and licences | |
| distribution channel | dağıtım kanalı | direct download or application-store distribution | |
| Electron | Electron | application runtime framework | |
| Chromium | Chromium | browser runtime engine | |
| release notes | sürüm notları | application release information | |
| access level | erişim düzeyi | file and folder lock mode radio group | |
| visibility | görünürlük | hiding files or folders from selected members or roles | |
| recipient | alıcı | email recipients and recipient-restricted shares | |
| view (share visit) | görüntülenme | share-link visits/counts, distinct from role permission Görüntüle | |
| LAN | LAN | local-area network transfer protocol | |
| room (LAN transfer) | oda | temporary room joining two devices for direct transfer | |
| peer-to-peer | eşler arası | direct transfers between devices | |
| signalling | sinyalleşme | connection setup message exchange between transfer peers | |
| integration | entegrasyon | connections to external applications | |
| built-in | yerleşik | tools included in the application | |
| duplicate finder | yinelenen dosya bulucu | tool finding byte-identical copies | |
| mount (drive) | sürücü olarak bağla | attach remote storage as a local/network drive | |
| CLI | CLI | command-line interface product identifier | |
| REST | REST | REST API architecture identifier | |
| SDK | SDK | software development kit identifier | |
| bearer token | taşıyıcı belirteç | API bearer authentication credentials | |
| webhook | web kancası | event-triggered HTTP callback integration | |
| FileZilla | FileZilla | SFTP client application | |
| WinSCP | WinSCP | SFTP client application | |
| group (personal shortcuts) | grup | private collection of file and folder shortcuts | |
| shortcut (file) | kısayol | reference to an existing file or folder, not a separate copy | |
| duplicate (file) | yinelenen dosya | byte-identical duplicate copies, regardless of name | |
| reclaimable | boşaltılabilir alan | storage space freed by removing extra duplicate copies | |
| profile | profil | account profile page | |
| maximize | büyüt | native window maximize control | |
| minimize | küçült | native window minimize control | |
| diagnostics | tanılama bilgileri | support report metadata and diagnostics card | |
| screenshot | ekran görüntüsü | captured application window image | |
| viewer (application) | görüntüleyici | file preview application or shortcut category, distinct from workspace viewer role | |
| GPS | GPS | geographic positioning metadata | |
| OpenStreetMap | OpenStreetMap | map data provider attribution | |
| pin (map) | işaretçi | geographic marker on the photo map | |
| location (geographic) | konum | photo geographic coordinates, distinct from storage-region field Depolama konumu | |
| activity log | etkinlik günlüğü | chronological workspace events, distinct from diagnostic log records | |
| Amber (theme) | Kehribar | golden application color theme | |
| Bubblegum (theme) | Sakız | pink application color theme | |
| Claude | Claude | application theme named for the Claude product | |
| Mono (theme) | Tek renk | monochrome application theme | |
| Neo-Brutalism (theme) | Yeni brütalizm | application visual theme | |
| Ocean (theme) | Okyanus | blue application theme | |
| Vercel | Vercel | application theme named for Vercel | |
| read-only (document) | salt okunur | office document editor mode, not file-security view-only restrictions | |
| document editor | belge düzenleyicisi | embedded office document editing interface | |
| 2FA (short form) | 2FA | buttons, short labels and titles only; suffix with apostrophe: 2FA'yı, 2FA'da | |
| passphrase (Vault) | Vault parolası | the secret that unlocks Vault; distinct from the account password (parola) | |
| Go (menu bar) | Git | macOS/Windows application menu bar | |
| View (menu bar) | Görüntü | application menu bar, as Turkish macOS; Görünüm stays correct for list/grid view elsewhere | |
| replace (find bar button) | Değiştir | text editor find and replace bar | |
| replace all | Tümünü değiştir | text editor find and replace bar | |
| replacement field | Yeni metin | text editor find and replace bar | |
| match (search hit) | eşleşme | text editor find and replace bar | |
| match case | Büyük/küçük harf | text editor find and replace bar | |
| regular expression | düzenli ifade | text editor find and replace bar | |
| whole word | tam kelime | text editor find and replace bar | |
| end-to-end encrypted | uçtan uca şifreli | Vault badges and captions | |
| not now | Daha sonra | dismiss an optional setup flow | |
| set up Vault | Vault'u kur | Vault first-run setup | |
| auto-lock (fact title) | Otomatik kilit | Vault-ready screen fact title | |
| source-available | kaynak kodu herkese açık | About dosya; never açık kaynak (open source) | |
| encrypted at rest | depolanırken şifrelenir | security descriptions; pairs with aktarım sırasında (in transit) | |
| zoom (interface setting) | yakınlaştırma | Profile > Appearance zoom heading | |
| trackpad | izleme dörtgeni | desktop gesture hints (Apple Turkish term) | |
| identity provider | kimlik sağlayıcısı | authentication provider such as Google, GitHub or Apple; distinct from profile identity section | |
| token (authentication) | belirteç | generic authentication/session token; bearer token keeps its qualified taşıyıcı belirteç wording | |
| upload dock | yükleme paneli | persistent global upload queue panel shown while navigating within the application | |
| concurrency | eşzamanlılık | number of file transfers permitted to run at the same time | |
| selective sync | seçmeli senkronizasyon | desktop synchronization that includes only chosen folders | |
| bandwidth | bant genişliği | network transfer capacity controls | |
| rate limit (API requests) | istek sıklığı sınırı | API request frequency limit, distinct from download rate count limits | |
| credentials | erişim bilgileri | authentication credentials used by integrations, applications and support troubleshooting | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| title | HELP MODE: title of the account guide. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Creating an account and verifying your email | Hesap oluşturma ve e-posta adresini doğrulama | |
| summary | HELP MODE: summary of the account guide. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive. | Kimlik sağlayıcısıyla veya e-posta ve parolayla dosya.dev hesabı oluşturun. Altı haneli doğrulama kodunu girin. İleti ulaşmazsa kurtarma adımlarını izleyin. | |
| verification | HELP MODE: verification of the account guide. Internal factual verification provenance; paths, test names and dates must stay exact. | Verified the current English signup and email-verification screens on 2026-10-12 with an isolated sample account. The capture confirmed Google, GitHub and Apple choices; name, email, password and terms controls; a six-digit code field; resend, support, different-email and login paths. Current-source API integration tests cover signup validation, duplicate accounts, consent persistence, verification success, invalid or expired codes, attempt limits and resend cooldowns. Production email delivery and third-party OAuth consent screens were not exercised. | Güncel İngilizce kayıt ve e-posta doğrulama ekranları 2026-10-12 tarihinde bağımsız bir örnek hesapla doğrulandı. Görüntülerde Google, GitHub ve Apple seçimleri, ad, e-posta, parola ve koşul denetimleri, altı haneli kod alanı, yeniden gönderme, destek, farklı e-posta ve oturum açma yolları doğrulandı. Güncel kaynak kodundaki API entegrasyon testleri kayıt doğrulamasını, mevcut hesapları, rızanın saklanmasını, başarılı doğrulamayı, geçersiz veya süresi dolmuş kodları, deneme sınırlarını ve yeniden gönderme bekleme sürelerini kapsar. Canlı ortamda e-posta teslimatı ve üçüncü taraf OAuth rıza ekranları denenmedi. | |
| keyword0 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | create account | hesap oluşturma | |
| keyword1 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | sign up | kaydolma | |
| keyword2 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verify email | e-posta doğrulama | |
| keyword3 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verification code | doğrulama kodu | |
| keyword4 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | resend code | kodu yeniden gönderme | |
| keyword5 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | registration | kayıt | |
| keyword6 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | new account | yeni hesap | |
| alt10 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Turkish; do not claim its controls are localized. | Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields. | Google, GitHub, Apple seçenekleri ve doldurulmuş ad, e-posta, parola, koşul alanlarıyla dosya.dev kayıt kartı. | |
| alt11 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Turkish; do not claim its controls are localized. | Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links. | Altı haneli kod alanı, e-posta doğrulama düğmesi ve kurtarma bağlantılarıyla dosya.dev doğrulama kartı. | |
| body0 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Create a Dosya account at [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). You can continue with Google, GitHub or Apple, or register with an email address and password. Email-and-password registration requires a six-digit code before you can use the account. | [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up) adresinde dosya.dev hesabı oluşturun. Google, GitHub veya Apple ile devam edebilir ya da e-posta adresi ve parolayla kaydolabilirsiniz. E-posta ve parolayla kaydolursanız hesabı kullanmadan önce altı haneli kodu girmeniz gerekir. | |
| body2 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | You do not enter payment-card details on the signup form. Your first personal workspace is created automatically after registration, so a successful verification takes you into the welcome flow rather than asking you to build a workspace first. | Kayıt formunda ödeme kartı bilgisi girmeniz gerekmez. Kayıttan sonra ilk kişisel çalışma alanınız otomatik oluşturulur. Bu nedenle doğrulama tamamlanınca önce çalışma alanı oluşturmanız istenmez, karşılama adımları açılır. | |
| body4 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Before you start | ## Başlamadan önce | |
| body6 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - Use an email address that you can open now. Check the spelling before creating the account; the verification screen shows the address receiving the code. - If you choose email and password, use at least 8 characters. A longer unique passphrase is easier to remember and safer than reusing a password from another service. - Keep the signup tab open while checking your inbox. You can return to the verification screen without starting another account. - If you were invited to a workspace, open the original invitation after signing in if the app does not return you to it automatically. | - Şu anda erişebildiğiniz bir e-posta adresi kullanın. Hesabı oluşturmadan önce yazımını kontrol edin. Doğrulama ekranında kodun gönderildiği adres görünür. - E-posta ve parola kullanacaksanız en az 8 karakterli bir parola seçin. Uzun ve benzersiz bir parola cümlesi daha kolay hatırlanır ve başka bir hizmetteki parolayı yeniden kullanmaktan daha güvenlidir. - Gelen kutunuzu kontrol ederken kayıt sekmesini açık tutun. Yeni bir hesap oluşturmadan doğrulama ekranına dönebilirsiniz. - Bir çalışma alanına davet edildiyseniz ve uygulama sizi otomatik olarak davete döndürmezse oturum açtıktan sonra ilk daveti açın. | |
| body8 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Steps: create the account | ## Adımlar: hesabı oluşturun | |
| body10 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open [Dosya signup](https://app.dosya.dev/sign-up). 2. Choose one registration method:    - Select **Continue with Google**, **Continue with GitHub** or **Continue with Apple**, then complete that provider's own consent flow.    - To use email and password, enter your **Name**, **Email** and **Password**. 3. Review the linked Terms of Service and Privacy Policy. For email-and-password registration, select the agreement checkbox. 4. Select **Create Account**. If the form reports a weak password, invalid address or existing account, correct that item before trying again. | 1. [dosya.dev kayıt sayfasını](https://app.dosya.dev/sign-up) açın. 2. Bir kayıt yöntemi seçin:    - **Google ile devam et**, **GitHub ile devam et** veya **Apple ile devam et** seçeneğini seçip sağlayıcının onay adımlarını tamamlayın.    - E-posta ve parolayla kaydolmak için **Ad**, **E-posta** ve **Parola** alanlarını doldurun. 3. Bağlantıları verilen Hizmet Koşulları'nı ve Gizlilik Politikası'nı inceleyin. E-posta ve parolayla kaydolurken kabul kutusunu işaretleyin. 4. **Hesap oluştur** seçeneğini seçin. Form zayıf parola, geçersiz adres veya mevcut hesap uyarısı verirse yeniden denemeden önce ilgili alanı düzeltin. | |
| body12 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields." width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>Choose an identity provider or complete the email form. The sample address and name shown here belong to an isolated help fixture. <a href="/screenshots/account-sign-up-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Google, GitHub, Apple seçenekleri ve doldurulmuş ad, e-posta, parola, koşul alanlarıyla dosya.dev kayıt kartı." width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>Bir kimlik sağlayıcısı seçin veya e-posta formunu doldurun. Buradaki örnek adres ve ad, bağımsız bir yardım testi hesabına aittir. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-sign-up-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption> </figure> | |
| body14 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The provider buttons can create an account without using the email form. Follow the provider's prompts and check that it returns you to `app.dosya.dev` before entering any Dosya information. If you intended to use an existing account, use **Log in** at the bottom instead of creating another one. | Sağlayıcı düğmeleriyle e-posta formunu kullanmadan hesap oluşturabilirsiniz. Sağlayıcının adımlarını izleyin. dosya.dev bilgilerinizi girmeden önce tarayıcının `app.dosya.dev` adresine döndüğünü kontrol edin. Mevcut hesabınızı kullanmak istiyorsanız yeni hesap oluşturmak yerine alttaki **Log in** seçeneğini kullanın. | |
| body16 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Verify an email-and-password account | ## E-posta ve parolayla açılan hesabı doğrulayın | |
| body18 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open the newest Dosya verification message in the inbox for the address shown on screen. Check Spam, Junk, Promotions and mail rules if it is not in the main inbox. 2. Enter the complete six-digit code. The field accepts digits and stops at six characters. 3. Select **Verify email**. A valid current code signs you in and opens the welcome flow. 4. Complete or skip the welcome tour. Your automatically created personal workspace is ready for your first upload. | 1. Ekrandaki adresin gelen kutusunda en yeni dosya.dev doğrulama iletisini açın. Ana gelen kutusunda yoksa spam, gereksiz, tanıtım klasörlerini ve posta kurallarını kontrol edin. 2. Altı haneli kodun tamamını girin. Alan yalnızca rakam kabul eder ve altı karakterle sınırlıdır. 3. **E-postayı doğrula** seçeneğini seçin. Geçerli güncel kodla oturumunuz açılır ve karşılama adımları başlar. 4. Karşılama turunu tamamlayın veya atlayın. Otomatik oluşturulan kişisel çalışma alanınız ilk yüklemeniz için hazırdır. | |
| body20 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links." width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>Use the code sent to the address displayed above the field. <strong>Resend code</strong> requests a new message; <strong>Use a different email</strong> returns to signup. <a href="/screenshots/account-email-verification-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Altı haneli kod alanı, e-posta doğrulama düğmesi ve kurtarma bağlantılarıyla dosya.dev doğrulama kartı." width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>Alanın üzerinde görünen adrese gönderilen kodu kullanın. <strong>Kodu yeniden gönder</strong> yeni ileti ister. <strong>Farklı e-posta adresi kullan</strong> kayıt sayfasına döndürür. Ekran görüntüsü İngilizce arayüzü gösterir. <a href="/screenshots/account-email-verification-2026-10-12.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption> </figure> | |
| body22 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use the newest code after requesting a resend. Verification codes expire and have an attempt limit, so do not keep guessing after a code is rejected. Wait for the latest message and copy its six digits carefully. | Yeni kod istediğinizde en yeni kodu kullanın. Doğrulama kodlarının geçerlilik süresi ve deneme sınırı vardır. Kod reddedilirse tahmin etmeye devam etmeyin. Son iletiyi bekleyip altı haneyi dikkatle kopyalayın. | |
| body24 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Expected result | ## Beklenen sonuç | |
| body26 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The account email is verified, the browser is signed in and the welcome flow opens the automatically created personal workspace. Finishing or skipping the welcome flow takes you to the workspace's first-run dashboard. | Hesabın e-posta adresi doğrulanır, tarayıcıda oturum açılır ve karşılama adımları otomatik oluşturulan kişisel çalışma alanını açar. Bu adımları bitirdiğinizde veya atladığınızda çalışma alanının ilk kullanıma yönelik genel bakış ekranına geçersiniz. | |
| body28 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## If the verification email does not arrive | ## Doğrulama e-postası ulaşmazsa | |
| body30 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Work through these checks in order: | Şu kontrolleri sırayla yapın: | |
| body32 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Confirm the address shown on the verification screen. A typo means the message went to the wrong address; choose **Use a different email** and register with the correct one. 2. Search the mailbox for `dosya` and inspect Spam, Junk, Promotions, quarantine and blocked-sender rules. 3. Allow a few minutes for the mail provider to process the first message. Repeated clicks do not make the provider deliver faster. 4. Select **Resend code** once. The app can temporarily refuse another resend when one was requested recently; wait for the displayed cooldown rather than repeatedly clicking. 5. If neither message arrives, select **Contact support** from the verification screen. Include the address, approximate request time and the error text. Do not send your password or a verification code. | 1. Doğrulama ekranındaki adresi kontrol edin. Yazım hatası varsa ileti yanlış adrese gitmiştir. **Farklı e-posta adresi kullan** seçeneğini seçip doğru adresle kaydolun. 2. Posta kutusunda `dosya` arayın. Spam, gereksiz, tanıtım, karantina klasörlerini ve engellenen gönderici kurallarını inceleyin. 3. Posta sağlayıcısının ilk iletiyi işlemesi için birkaç dakika bekleyin. Tekrar tekrar tıklamak teslimatı hızlandırmaz. 4. **Kodu yeniden gönder** seçeneğini bir kez seçin. Yakın zamanda ileti istendiğinde uygulama yeniden göndermeyi geçici olarak reddedebilir. Tekrar tıklamak yerine ekrandaki bekleme süresinin dolmasını bekleyin. 5. İki ileti de ulaşmazsa doğrulama ekranında **Destek ekibine ulaş** seçeneğini seçin. Adresi, yaklaşık istek saatini ve hata metnini ekleyin. Parolanızı veya doğrulama kodunuzu göndermeyin. | |
| body34 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Limits and security checks | ## Sınırlar ve güvenlik kontrolleri | |
| body36 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Verification codes expire, accept only a limited number of attempts and can be resent only after a short cooldown. These checks mean an older email may contain a code that no longer works. Use the newest message and follow any retry time shown by the app. | Doğrulama kodlarının geçerlilik süresi ve deneme sınırı vardır. Yeni kod ancak kısa bir bekleme süresinden sonra istenebilir. Bu nedenle eski bir e-postadaki kod artık çalışmayabilir. En yeni iletiyi kullanın ve uygulamanın gösterdiği yeniden deneme süresine uyun. | |
| body38 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Account creation can also be rate-limited when many requests come from one address. Wait for the stated period instead of changing details or repeatedly submitting the form. | Aynı adresten çok sayıda istek gelirse hesap oluşturma istekleri de sınırlandırılabilir. Bilgileri değiştirmek veya formu tekrar tekrar göndermek yerine belirtilen süreyi bekleyin. | |
| body40 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Troubleshooting | ## Sorun giderme | |
| body42 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The form says an account already exists.** Open [Log in](https://app.dosya.dev/login) with that address. Use the password-reset route if you no longer know its password. Creating another account with spelling or alias changes can separate files and workspace memberships. | **Formda hesabın zaten var olduğu belirtiliyor.** Bu adresle [oturum açın](https://app.dosya.dev/login). Parolayı hatırlamıyorsanız parolanızı sıfırlayın. Yazımı veya adres takma adını değiştirerek başka hesap açmak dosyalarınızı ve çalışma alanı üyeliklerinizi ayrı hesaplara bölebilir. | |
| body44 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The code is invalid.** Make sure all six digits came from the newest Dosya message. Request a new code when the old one expired. A code is tied to the account address and cannot verify another signup. | **Kod geçersiz.** Altı haneli kodu en yeni dosya.dev iletisinden aldığınızı kontrol edin. Eski kodun süresi dolduysa yenisini isteyin. Kod, hesabın adresine bağlıdır ve başka bir kaydı doğrulayamaz. | |
| body46 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **Too many attempts.** Stop trying codes and wait for the stated retry period. Request a new code when the screen permits it. This limit protects the account from repeated guesses. | **Çok fazla deneme yapıldı.** Kod denemeyi bırakın ve belirtilen yeniden deneme süresini bekleyin. Ekran izin verdiğinde yeni kod isteyin. Bu sınır hesabı tekrarlanan tahminlere karşı korur. | |
| body48 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The verification screen shows the wrong address.** Choose **Use a different email**. Do not verify an address you do not control. | **Doğrulama ekranında adres yanlış.** **Farklı e-posta adresi kullan** seçeneğini seçin. Kontrolünüzde olmayan bir adresi doğrulamayın. | |
| body50 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The page cannot reach the server.** Check [Dosya status](https://status.dosya.dev/), confirm your connection, then retry. A privacy extension, corporate filter or blocked browser challenge can also prevent an authentication request from completing. | **Sayfa sunucuya ulaşamıyor.** [dosya.dev hizmet durumunu](https://status.dosya.dev/) kontrol edin, bağlantınızı doğrulayıp yeniden deneyin. Gizlilik eklentisi, kurumsal filtre veya engellenen tarayıcı güvenlik kontrolü de kimlik doğrulama isteğini durdurabilir. | |
| body52 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **An identity-provider button returns an error.** Confirm you selected the intended Google, GitHub or Apple account and that the provider returned to `app.dosya.dev`. If you previously used email and password with the same address, try logging in with that original method. | **Kimlik sağlayıcısı düğmesi hata veriyor.** Doğru Google, GitHub veya Apple hesabını seçtiğinizi ve tarayıcının `app.dosya.dev` adresine döndüğünü kontrol edin. Aynı adresle daha önce e-posta ve parola kullandıysanız ilk kayıt yöntemiyle oturum açmayı deneyin. | |
| body54 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Frequently asked questions | ## Sık sorulan sorular | |
| body56 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Do I need a payment card to create an account? | ### Hesap oluşturmak için ödeme kartı gerekir mi? | |
| body58 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No card field appears in the signup flow. Plan choices and billing changes are handled separately after account creation. | Kayıt adımlarında kart alanı yoktur. Plan seçimi ve faturalandırma değişiklikleri hesap oluşturulduktan sonra ayrı yapılır. | |
| body60 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Can I change the email before verification? | ### Doğrulamadan önce e-posta adresini değiştirebilir miyim? | |
| body62 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use **Use a different email** on the verification screen and complete signup with the correct address. | Doğrulama ekranında **Farklı e-posta adresi kullan** seçeneğini kullanıp doğru adresle kaydı tamamlayın. | |
| body64 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Why did verification open a welcome screen instead of workspace creation? | ### Doğrulamadan sonra neden çalışma alanı oluşturma ekranı yerine karşılama ekranı açıldı? | |
| body66 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | New accounts receive a personal workspace automatically. The welcome screen introduces the first upload and other common tasks. | Yeni hesaplar için kişisel çalışma alanı otomatik oluşturulur. Karşılama ekranı ilk yüklemeyi ve sık kullanılan diğer işlemleri tanıtır. | |
| body68 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Should I share my verification code with support? | ### Doğrulama kodumu destek ekibiyle paylaşmalı mıyım? | |
| body70 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No. Support does not need your password or six-digit verification code. Share only the address, time and visible error through a private support route. | Hayır. Destek ekibine parolanız veya altı haneli doğrulama kodunuz gerekmez. Özel destek kanalı üzerinden yalnızca adresi, saati ve ekranda görünen hatayı paylaşın. | |
| body72 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Related guides | ## İlgili rehberler | |
| body74 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use siz. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - [Turning on two-factor authentication](/account/two-factor) - [Reviewing active sessions](/account/sessions) - [Uploading files and folders](/uploading/files-and-folders) | - [İki adımlı doğrulamayı açma](/account/two-factor) - [Etkin oturumları inceleme](/account/sessions) - [Dosya ve klasör yükleme](/uploading/files-and-folders) | |

## 3. Questions

- **verification** [term]: Existing accounts is expressed as mevcut hesaplar; sign-in routes use the fixed oturum aç wording rather than the untranslated technical term in the English source. Is this the right call?
- **body10** [catalog]: Create Account capitalization differs from Create account in the catalog; copied the catalog control Hesap oluştur. Is this the right call?
- **body10** [term]: Item means the form field needing correction, expressed as ilgili alan, not a generic storage öğe. Is this the right call?
- **body12** [screenshot]: The approved localization design requires a factual note that existing screenshots show the English application. Is this the right call?
- **body12** [term]: Identity provider is a sign-in service, not profile identity (profil bilgileri). Is this the right call?
- **body14** [catalog]: Log in has no exact translated catalog entry; the visible control remains English as required by the skill. Is this the right call?
- **body14** [term]: Log in is the unavailable catalog label retained by skill, not a diagnostic log (günlük kaydı). Is this the right call?
- **body20** [screenshot]: The approved localization design requires a factual note that existing screenshots show the English application. Is this the right call?
- **body20** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **summary** [term]: Message here is an email verification communication (ileti), not user-written mesaj. Identity means identity provider, not the profile section profil bilgileri. Is this the right call?
- **body0** [term]: The sign-up URL is protected and registration uses the fixed siz verb kaydolabilirsiniz; the noun kayıt is not needed in this sentence. Is this the right call?
- **body2** [term]: Details means payment-card information, not the file details panel; build means creating a workspace, not compiling a derleme. Is this the right call?
- **body18** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **body22** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **body32** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **body36** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **body38** [term]: Details means account form information, not the file details panel ayrıntılar. Is this the right call?
- **body42** [term]: Log in is authentication, not a diagnostic log (günlük kaydı). Is this the right call?
- **body44** [term]: Message is a verification email, not a user-written mesaj. Is this the right call?
- **body52** [term]: Identity provider is an authentication service, not the profile identity section. Is this the right call?
