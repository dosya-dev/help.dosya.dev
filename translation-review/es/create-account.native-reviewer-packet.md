# Reviewer packet: Spanish, create-account.reviewer.batch

Prepared 2026-10-29. Screen: Complete help article flow: Creating an account and verifying your email. Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive.

## Brief

You are checking Spanish (Spain, es-ES) copy for dosya, a cloud storage app for teams. The app addresses users as tú. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | Spanish | Where | Agree? / Your term |
|---|---|---|---|
| workspace | espacio de trabajo | everywhere | |
| folder | carpeta | everywhere | |
| file | archivo | everywhere | |
| upload | subir | buttons and actions | |
| download | descargar | everywhere | |
| share link | enlace para compartir | everywhere | |
| file request | solicitud de archivos | collect files from anyone | |
| sync | sincronización | desktop sync | |
| sync (verb) | sincronizar | desktop sync | |
| password | contraseña | account password (2026-10-16: 'clave' un-rejected, it is part of 'clave de recuperación') | |
| passphrase (Vault) | contraseña de Vault | the secret that unlocks Vault; distinct from the account password | |
| sign in | iniciar sesión | auth | |
| sign out | cerrar sesión | auth | |
| sign up | registrarse | auth | |
| trash | papelera | deleted items | |
| settings | ajustes | settings screens | |
| member | miembro | workspace member | |
| owner | propietario | workspace owner | |
| two-factor authentication | verificación en dos pasos | sentences; short UI uses 2FA | |
| 2FA (short form) | 2FA | buttons, short labels and titles only | |
| recovery key | clave de recuperación | Vault and 2FA recovery | |
| dashboard | panel | home screen | |
| storage | almacenamiento | quota and usage | |
| computer | ordenador | Spain usage | |
| archive | archivo comprimido | archive viewer and archive type labels | |
| Live Photo | Foto en directo | Apple Live Photo media and badges | |
| AES key | llave AES | AES encryption and ZIP parser errors | |
| location | ubicación | workspace creation storage-region selector | |
| Space | espacio | Vault shared storage entity, headings and labels | |
| Vault | Vault | product feature name; preserve byte-identically | |
| place (family plan) | plaza | a seat in a family plan (2026-10-16: 'lugar' un-rejected, everyday word: 'en un lugar seguro') | |
| family pool | cuota familiar | the storage allowance shared by a family plan | |
| view only | solo lectura | file and folder access mode | |
| peer-to-peer | entre pares | direct file transfer between devices | |
| custom role | rol personalizado | custom workspace roles | |
| bearer token | token Bearer | REST API authentication | |
| replace (find bar button) | Reemplazar | text editor find and replace bar | |
| replace all | Reemplazar todo | text editor find and replace bar | |
| match (search hit) | coincidencia | text editor find and replace bar | |
| match case | Distinguir mayúsculas | text editor find and replace bar | |
| regular expression | expresión regular | text editor find and replace bar | |
| whole word | Palabra completa | text editor find and replace bar | |
| live chat | chat en vivo | support chat feature name (menu row, support page card, panel) | |
| support (team) | soporte | dosya support, support page | |
| support ticket | solicitud de soporte | support page and chat | |
| conversation (support chat) | conversación | support chat thread | |
| push notification | notificación push | support chat away banner | |
| online (support status) | En línea | support chat status line | |
| away (support status) | Ausente | support chat status line | |
| paid plan | plan de pago | plan gating copy | |
| screenshot | captura | attach button in support chat (short form of captura de pantalla) | |
| end (a support chat conversation) | finalizar | support chat menu and confirmation: Finalizar conversación | |
| issue (support chat rating) | problema | support chat rating card | |
| feedback (support chat rating) | opinión | support chat rating card | |
| mute sounds | Silenciar | support chat header sound toggle; pairs with Activar sonido as in the media player | |
| import (remote copy job) | importación | remote import page: one copy job from another cloud into dosya | |
| service (remote cloud or server) | servicio | remote import page: the source cloud or server | |
| import allowance | cuota de importación | remote import page: monthly transfer quota of the plan | |
| connection (remote import) | conexión | remote import page: credentials to the source; Probar conexión | |
| destination (remote import) | destino | remote import wizard step: the dosya folder files go to | |
| source (remote import) | origen | remote import wizard step and table column: the service and path copied from | |
| token (rclone authorize) | token | remote import: badge and hint for services that sign in with a token from rclone authorize | |
| object storage | almacén de objetos | remote import service group heading (S3-style storage) | |
| AI search | Búsqueda con IA | web Settings section and search results for content search (2026-10-26) | |
| processing units | unidades de procesamiento | AI search: the owner's allowance that indexing spends | |
| AI processing | Procesamiento con IA | Billing card heading for AI search processing units (2026-10-26) | |
| verification code | código de verificación | account email verification | |
| identity provider | proveedor de identidad | Google, GitHub and Apple sign-in | |
| cooldown | tiempo de espera | required delay between authentication requests | |
| rate limit | límite de solicitudes | authentication request throttling | |
| role | rol | workspace roles | |
| permission | permiso | workspace capabilities and access control | |
| invitation | invitación | workspace invitations | |
| membership | pertenencia | workspace membership, distinct from account | |
| invite link | enlace de invitación | workspace join links | |
| upload (noun) | subida | upload workflow and transfer history | |
| upload batch | lote de subida | help: a group of files submitted together | |
| recovery code | código de recuperación | one-time authenticator 2FA recovery; catalog uses Códigos de recuperación | |
| authenticator app | aplicación de autenticación | account 2FA; web profile Spanish catalog | |
| session | sesión | authenticated browser and mobile account access | |
| API key | clave de API | account API credentials | |
| upload queue | cola de subida | web upload page heading upload.heading.uploadQueue | |
| subtree | rama | help folder hierarchy under one parent | |
| multipart upload | subida multiparte | upload recovery; transfer split into separately tracked parts | |
| credential | credencial | authentication: browser/mobile credential, distinct from session | |
| edge cache | caché perimetral | authentication invalidation propagation across edge workers | |
| folder access | acceso a carpetas | workspace member folder scope; actual teams heading | |
| folder anchor | carpeta de referencia | workspace membership root_folder_id; folder establishing scope boundary | |
| upload dock | panel de subidas | global bottom-right upload list; web catalog explanatory toast uses panel de subidas | |
| passphrase (account) | contraseña larga | account password advice; distinct from Vault passphrase | |
| token (authentication) | token | password reset and email verification authentication token | |
| cache invalidation | invalidación de la caché | revoking cached authentication across devices | |
| worker isolate | entorno aislado de ejecución | edge worker runtime isolation in authentication cache propagation | |
| relay address | dirección de retransmisión | identity-provider relay email address | |
| provider subject | identificador de sujeto del proveedor | stable provider identity used to link OAuth accounts | |
| canonical email | correo canónico | canonicalized mailbox identity matched at first OAuth linkage | |
| checksum | suma de comprobación | help: independent completed-file integrity verification | |
| hard limits | límites máximos | workspace settings, settings.label.hardLimits | |
| storage region | región de almacenamiento | workspace permanent storage region | |
| workspace switcher | selector de espacios de trabajo | web sidebar active workspace selection | |
| storage limit | límite de almacenamiento | workspace storage allocation cap in help prose; UI labels copied separately | |
| storage allocation | asignación de almacenamiento | plan capacity assigned to owned workspaces | |
| help center | centro de ayuda | Help interface navigation and discovery | |
| guide | guía | Help task articles | |
| view measurement | medición de visitas | Help optional article page-opening count; not reading or completion | |
| ballot cookie | cookie de votación | Help necessary vote identity cookie, up to 180 days | |
| ballot | sesión de votación | Help voting identity initialized before voting | |
| helpfulness | utilidad | Help yes/no article usefulness measurements | |
| fingerprinting | identificación por huella del navegador | Help privacy disclosure: browser fingerprinting is not used | |
| webhook | webhook | integration event callbacks; existing web UI catalog uses Webhooks | |
| backup | copia de seguridad | mobile photo and site backup | |
| selective sync | sincronización selectiva | desktop folder synchronization mode | |
| help feedback | opinión | Help private usefulness feedback; distinct from public questions | |
| endpoint | punto de conexión | API endpoint; existing integrations-webhooks Spanish catalog | |
| save folder | carpeta de destino | browser extension default destination for saved content | |
| filename sanitization | normalización de nombres | Help upload naming: dosya removes unsafe name characters before upload | |
| headroom | margen disponible | remaining capacity before a storage cap is reached | |
| storage quota | cuota de almacenamiento | workspace and account storage allowance | |
| permanent deletion | eliminación definitiva | irreversible file and folder removal after Trash | |
| version pruning | depuración de versiones | retention-driven removal of old stored versions | |
| version | versión | stored file version | |
| activity log | registro de actividad | workspace activity audit page; web activity.heading.activityLog | |
| event | evento | recorded workspace activity event | |
| forensic fields | campos forenses | privileged activity evidence:IP,device,location,session,request identifier | |
| browser extension | extensión del navegador | Save to dosya browser extension help | |
| viewport | área visible | browser screenshot capture: currently visible browser page area | |
| danger zone | zona de riesgo | workspace destructive settings section; settings.label.dangerZone | |
| transfer ownership | transferir la propiedad | workspace owner transfer; adjacent settings control | |
| leave workspace | salir del espacio de trabajo | workspace membership departure | |
| expiry | caducidad | workspace invitation validity deadline | |
| use limit | límite de usos | workspace invitation-link maximum successful joins | |
| access conditions | condiciones de acceso | custom role optional IP and active-hours conditions | |
| usage limits | límites de uso | custom role requests,egress,file-size,concurrency fields | |
| IP allowlist | lista de IP permitidas | custom role network source restriction | |
| routing | enrutamiento | network transfer routing distinct from workspace storage placement | |
| object bucket | contenedor de objetos | workspace regional object-storage bucket | |
| signed URL | URL firmada | short-lived upload/download object URL | |
| full lock | bloqueo completo | folder lock mode that blocks reads and writes throughout descendants | |
| download (noun) | descarga | browser transfer of cloud content to the device | |
| branding | identidad visual | workspace recipient identity, actual web branding catalog | |
| share handle | alias para compartir | permanent workspace public-sharing URL name; settings.label.shareHandle | |
| workspace policy | política del espacio de trabajo | workspace-wide operating limits and access rules | |
| session timeout | cierre por inactividad | workspace security setting; settings.label.sessionTimeout | |
| temporary storage allowance | asignación temporal de almacenamiento | byte reservations for in-progress writes, distinct from persistent workspace cap allocation | |
| file bundle | conjunto de archivos | sharing: fixed selected-file membership behind one link, distinct from a live folder tree | |
| checkout | proceso de pago | billing purchase flow before Stripe authorization, distinct from an existing-subscription update | |
| add-on | extra | billing paid storage or family-place additions; actual web billing catalog Extras de almacenamiento | |
| proration | ajuste proporcional | billing existing-subscription change; web estimated invoice label | |
| file comment | comentario | comments attached to workspace files; files.label.comments, distinct from support-chat rating feedback | |
| service worker | script de servicio | browser background script used to register and handle web push; actual API identifiers remain exact | |
| encryption at rest | cifrado en reposo | ordinary stored file protection on the server | |
| encryption in transit | cifrado en tránsito | encrypted transport connection, HTTPS/TLS or SFTP/SSH | |
| client-side encryption | cifrado en el dispositivo | Vault encryption before upload, distinct from server-side stored-object protection | |
| end-to-end encryption | cifrado de extremo a extremo | encryption boundary determined by key holders; actual web Vault badge | |
| ciphertext | texto cifrado | encrypted Vault content distinct from a decrypted local copy | |
| cursor | cursor de paginación | notification history: timestamp boundary for requesting the next older page | |
| display name | nombre visible | account-wide name shown to collaborators; actual editable field label remains Nombre completo | |
| submission receipt | comprobante de envío | public file-request accepted submission stamp; visible proof, not a downloaded certificate | |
| trigger | activador | automation event trigger; current integrations-zapier Spanish catalog | |
| scope | ámbito | API-key access scope, distinct from workspace/folder reach and permission | |
| idempotency key | clave de idempotencia | automation retry identity; code Idempotency-Key remains unchanged | |
| nonce | nonce | OAuth protocol random value binding a sign-in callback to the initiating flow | |
| referral | recomendación | account referral-storage program; billing.label.referralBonus is Bonificación por recomendaciones | |
| tombstone identity | identidad de cuenta eliminada | account deletion: retained attribution for surviving content in another person’s workspace | |
| bug bounty | programa de recompensas por vulnerabilidades | Help prose about security research rewards; actual English public-page form labels remain unchanged | |
| triage | evaluación inicial | security report assessment and severity/scope decision before remediation discussion | |
| responsible disclosure | divulgación responsable | security vulnerability disclosure policy | |
| credential stuffing | prueba masiva de credenciales filtradas | security research boundary: testing reused compromised login credentials | |
| vulnerability | vulnerabilidad | security flaw affecting dosya assets | |
| denial of service | denegación de servicio | security research boundary and availability attacks | |
| social engineering | ingeniería social | security research boundary and identity manipulation | |
| storage grant | concesión de almacenamiento | redeemed license/coupon storage capacity entitlement, distinct from temporary upload allowance | |
| license | licencia | redeemed storage licenses and provider license codes | |
| group | grupo | Files personal collection of file and folder pointers; actual files.action.addToGroup catalog | |
| favourite | favorito | Personal file or folder shortcut; actual common.label.favourites catalog Favoritos | |
| pin (group item) | acceso | Personal group pointer to an existing file or folder; groups UI description uses accesos directos | |
| redemption claim | autorización de canje | opaque one-time redemption continuation token; actual redeem.description.theCodeIsSwappedForAOneTimeClaimAndIsNot catalog | |
| file fingerprint | huella de archivo | mobile backup per-workspace deduplication identifier for checking existing content; distinct from browser fingerprinting | |
| push subscription | suscripción push | browser registration for web push, distinct from billing subscription | |
| clawback window | plazo de revocación | referral reward: period after crediting during which invitee ban or deletion request can revoke the bonus | |
| settlement (referral rewards) | asignación de bonificaciones | daily referral qualification and storage-reward assignment; not a monetary settlement | |
| payload | datos del evento | webhook envelope and delivery data; exact JSON field names remain unchanged | |
| signing secret | clave secreta de firma | webhook HMAC key; actual integrations-webhooks.heading.signingSecret catalog | |
| timeout | tiempo de espera | webhook HTTP receiver deadline; prose uses agotarse el tiempo de espera for expiry | |
| bucket | contenedor | S3 workspace bucket; actual integrations-s3.label.thenOperateOnYourWorkspaceBucket catalog | |
| path style | direccionamiento por ruta | S3 addressing with bucket in URL path rather than hostname; forcePathStyle remains exact code | |
| continuation token | token de continuación | S3 listing pagination; protocol query field names remain exact | |
| secret key | clave secreta | S3 credential paired with access key ID; actual profile.description.secretKeyIsNotRetrievableRevokeAndRecreateTheKey catalog | |
| trigger sample | muestra del activador | Zapier editor sample data for testing and mapping a trigger, distinct from a live webhook event | |
| OAuth grant | autorización OAuth | standing AI-app OAuth permission granted for one workspace; distinct from a storage-capacity grant | |
| consent handle | identificador de autorización | temporary browser/account-bound identifier for the ten-minute AI-app OAuth approval transaction; code handle stays unchanged | |
| gallery | galería | Lightroom published photo gallery and recipient client-selection experience | |
| published collection | colección publicada | Lightroom Classic publish-service collection mapped to a dosya gallery | |
| client selection | selección del cliente | Lightroom gallery picks submitted or still in progress by an identified client; separate from personal Files favourites | |
| grant (Vault access) | concesión de acceso | Vault sealed access/key grant to an encrypted Space; distinct from OAuth authorization and storage capacity grants; actual vault error catalog | |
| mount (WebDAV) | montaje | WebDAV client network-volume connection; mount URL and saved mount, distinct from cloud file operations | |
| archive (originals) | archivar | Lightroom original-file archival upload, not compressed-file archive noun | |
| sidecar | archivo asociado | Lightroom XMP metadata file stored beside an original; not embedded metadata | |
| Pick flag | marca Pick | Lightroom host selection flag optionally set by client-selection sync; English control retained because no Spanish Lightroom catalog is available | |
| color label | etiqueta de color | Lightroom photo color classification optionally applied during client-selection sync | |
| object key | clave de objeto | S3 relative object path within workspace bucket or folder anchor; distinct from authentication API/access key | |
| S3 gateway | pasarela S3 | S3-compatible dosya protocol service; actual UI label Pasarela S3 | |
| egress allowance | cuota de transferencia de salida | Metered download bytes charged against applicable outbound transfer allowance | |
| retention (backup) | conservación | WordPress plan backup retention period; actual integrations-wordpress plan-line catalog | |
| remote (rclone) | conexión remota | Named rclone backend configuration entry, distinct from a dosya workspace or server-side remote import job | |
| password obscuring | ofuscación de contraseñas | rclone reversible config-file credential encoding, not secure encryption | |
| exit code | código de salida | CLI process result consumed by shell scripts; distinct from HTTP status | |
| API base | URL base de la API | CLI configured API origin used to construct requests; DOSYA_API_BASE remains exact identifier | |
| API key rotation | renovación de claves de API | Automation credential replacement: create and test a new overlapping API key, then revoke the old one | |
| SSH host key | clave del servidor SSH | SFTP server identity key checked before client API-key authentication; distinct from API credentials | |
| host-key fingerprint | huella de la clave del servidor | SFTP SHA fingerprint checked against independently trusted server identity; not file fingerprint or browser fingerprinting | |
| ebook | libro electrónico | Digital book files opened by the web/mobile reader; EPUB, MOBI, AZW3, FB2 and CBZ | |
| bookmark (book reader) | marcador | Locally saved reading-location pointer; actual common.tooltip.bookmarks and common.tooltip.bookmarkThisPage catalog | |
| storage entitlement | almacenamiento asignado | Billing combined account capacity from plan, add-ons, licenses and referrals; distinct from allocation to an individual workspace | |
| audio queue | cola de reproducción | Ordered audio tracks in web and mobile players; distinct from upload queue | |
| waveform | forma de onda | Audio player's amplitude visualization and seek surface | |
| playhead | cursor de reproducción | Current time marker in audio/video playback timeline | |
| artwork (audio) | carátula | Embedded album/track cover image, actual common.alternative.coverArtForTitle catalog | |
| bitrate | tasa de bits | Audio metadata bit rate in Kbps, distinct from network transfer speed | |
| sample rate | frecuencia de muestreo | Audio metadata sampling frequency in Hz/kHz | |
| breadcrumbs | ruta de navegación | Files folder-navigation chain and REST listing breadcrumbs value; exact field names, folder names and IDs stay unchanged | |
| pagination | paginación | REST API numbered result pages; distinct from navigating folders | |
| metadata | metadatos | REST API file metadata records and fields; exact JSON property names stay unchanged | |
| map pin | marcador | Geographic file/folder marker on Map; actual map.label.noPinsToShow, distinct from personal group-item acceso | |
| map cluster | agrupación | Nearby geographic markers combined under a counted map marker; distinct from file groups and folders | |
| jitter | variación aleatoria | Retry backoff: bounded random delay added to avoid synchronized retries; not audiovisual playback jitter | |
| idempotency | idempotencia | API replay contract: repeating the same operation without additional effects; exact code identifiers stay unchanged | |
| content fingerprint | huella de contenido | Exact-duplicate grouping of stored file bytes by SHA-256; distinct from browser fingerprinting and mobile backup file identity | |
| bookmark (connection) | marcador | Saved Cyberduck protocol connection with host/path/username settings; distinct from book-reader location marker. Actual external English UI labels remain English without a Spanish catalog. | |
| legal hold (S3) | retención legal | AWS S3 legal-hold immutability concept, unsupported by dosya S3 gateway; distinct from workspace folder locks and ordinary Trash/version retention. | |
| download grant | autorización de descarga | REST download URL issuance: JSON response authorizing a temporary storage URL, distinct from Vault access grants, OAuth permission and share links | |
| postcondition | estado esperado | API mutation verification: exact resource ID, parent, name, deletion state, version or byte size the verification read must show before dependent work | |
| precondition | condición previa | API mutation replay: observed condition before a write used to determine whether the earlier operation committed | |
| bookmark (D1 session) | marcador D1 | D1 session read ordering carried in X-D1-Bookmark; not book-reader or saved-connection bookmarks and not a cross-storage consistency guarantee | |
| plaintext | texto sin cifrar | Readable exported or local file bytes, distinct from encrypted Vault ciphertext; adjective prose uses sin cifrar | |
| request fingerprint | huella de la solicitud | One-shot upload idempotency: tuple of workspace,folder,rawfilename and declaredlength; not a content hash or browser fingerprint | |
| digest | resumen | Cryptographic byte-integrity digest such as SHA-256; not an article summary, and distinct from the exact API field names | |
| gallery cover | portada de la galería | Lightroom/public client gallery lead image; distinct from audio album artwork/carátula. | |
| site fingerprint | huella del sitio | WordPress installation identity stored with site credential to detect a database clone; distinct from file or browser fingerprint. | |
| scan watermark | marca de avance del análisis | Mobile backup incremental scan timestamp boundary, reset when eligibility filters change; distinct from file versions and reader progress | |
| shortcut (Google Drive) | acceso directo | Google Drive pointer to a file or folder; distinct from personal group-item acceso and book/connection marcador. External control labels stay English without same-surface Spanish catalog. | |
| motion photo | foto con movimiento | Android photo with embedded motion-video tail, distinct from Apple Foto en directo; no dedicated toggle or user-facing Spanish format label exists | |
| Live Activity | actividad en directo | iOS ActivityKit ongoing backup progress on Lock Screen/Dynamic Island; conceptual prose, native UI labels remain English without actual localized target resources | |
| collection set (Lightroom) | conjunto de colecciones | Lightroom published collection-set hierarchy, distinct from a published collection/gallery. External controls remain English without same-surface Spanish catalog. | |
| sync pairing | emparejamiento de sincronización | Desktop saved relationship between one local folder and one cloud folder; shorter emparejamiento when sync context is explicit. | |
| re-keying (Vault) | renovación de claves | Vault Space access revocation: regenerate Space key to exclude revoked member from future content | |
| trust on first use | confianza en el primer uso | Vault contact-key trust without automatic key transparency; verify contact out of band | |
| system tray | bandeja del sistema | Desktop operating-system notification/tray area; macOS-specific menu bar remains barra de menús. | |
| anchor (file comment) | referencia | File comment association with PDF page or media playback position; distinct from folder anchor/carpeta de referencia | |
| chunk | fragmento | Vault and desktop content-defined binary pieces of a file; exact protocol identifiers stay unchanged. | |
| manifest | manifiesto | Vault encrypted file manifest and signed root manifest cryptographic records; exact protocol fields remain unchanged. | |
| snapshot (file tree) | instantánea | CLI recursive download and sync point-in-time remote file-tree listing; not a screenshot | |
| symbolic link | enlace simbólico | Filesystem symlink that CLI path-containment checks may reject; not a dosya share link | |
| deep link | enlace directo | Desktop dosya:// custom protocol links delivering authentication callbacks or local synchronization folder paths; not a public share link. | |
| conflict copy | copia en conflicto | Desktop synchronization preserved alternative version. Actual generated filename substring conflict copy remains English byte-for-byte; actual UI prose uses copia en conflicto. | |
| transfer concurrency | transferencias simultáneas | Desktop sync transfer scheduling and base setting; conceptual prose follows actual Máx. transferencias simultáneas catalog label. | |
| bookmark (macOS folder access) | marcador de acceso de macOS | Desktop Mac App Store security-scoped bookmark persisting permission to a selected local sync folder; distinct from D1, book-reader and connection bookmarks. | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| title | HELP MODE: Plain-text title metadata of the account guide; no Markdown formatting. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Creating an account and verifying your email | Crear una cuenta y verificar el correo | |
| summary | HELP MODE: Plain-text summary metadata of the account guide; no Markdown formatting. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive. | Crea una cuenta de dosya con un proveedor de identidad o correo y contraseña, introduce el código de verificación de seis dígitos y recupera el acceso si no llega el mensaje. | |
| verification | HELP MODE: Plain-text verification metadata of the account guide; no Markdown formatting. Internal factual verification provenance; paths, test names and dates must stay exact. | Verified the current English signup and email-verification screens on 2026-10-12 with an isolated sample account. The capture confirmed Google, GitHub and Apple choices; name, email, password and terms controls; a six-digit code field; resend, support, different-email and login paths. Current-source API integration tests cover signup validation, duplicate accounts, consent persistence, verification success, invalid or expired codes, attempt limits and resend cooldowns. Production email delivery and third-party OAuth consent screens were not exercised. | Se comprobaron las pantallas actuales de registro y verificación del correo en inglés el 12/10/2026 con una cuenta de prueba aislada. La captura confirmó las opciones de Google, GitHub y Apple, los controles de nombre, correo, contraseña y condiciones, el campo de código de seis dígitos y las vías de reenvío, soporte, cambio de correo e inicio de sesión. Las pruebas de la API actual cubren la validación del registro, cuentas duplicadas, persistencia del consentimiento, verificación correcta, códigos no válidos o caducados, límites de intentos y tiempos de espera entre reenvíos. No se probaron la entrega de correo en producción ni las pantallas de consentimiento OAuth de terceros. | |
| keyword0 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | create account | crear cuenta | |
| keyword1 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | sign up | registrarse | |
| keyword2 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verify email | verificar correo | |
| keyword3 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verification code | código de verificación | |
| keyword4 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | resend code | reenviar código | |
| keyword5 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | registration | registro | |
| keyword6 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | new account | cuenta nueva | |
| alt10 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Spanish (Spain); do not claim its controls are localized. | Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields. | Registro de dosya con opciones de Google, GitHub y Apple y campos de nombre, correo y contraseña rellenados y condiciones aceptadas. | |
| alt11 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Spanish (Spain); do not claim its controls are localized. | Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links. | Verificación del correo de dosya con campo de seis dígitos, botón de verificación y enlaces de recuperación. | |
| body0 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Create a Dosya account at [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). You can continue with Google, GitHub or Apple, or register with an email address and password. Email-and-password registration requires a six-digit code before you can use the account. | Crea una cuenta de dosya en [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). Puedes continuar con Google, GitHub o Apple, o registrarte con correo y contraseña. El registro con correo y contraseña requiere un código de seis dígitos antes de poder usar la cuenta. | |
| body2 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | You do not enter payment-card details on the signup form. Your first personal workspace is created automatically after registration, so a successful verification takes you into the welcome flow rather than asking you to build a workspace first. | El formulario de registro no pide datos de tarjeta. Tu primer espacio de trabajo personal se crea automáticamente al registrarte. Si la verificación se completa, se abre el proceso de bienvenida sin que tengas que crear antes un espacio de trabajo. | |
| body4 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Before you start | ## Antes de empezar | |
| body6 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - Use an email address that you can open now. Check the spelling before creating the account; the verification screen shows the address receiving the code. - If you choose email and password, use at least 8 characters. A longer unique passphrase is easier to remember and safer than reusing a password from another service. - Keep the signup tab open while checking your inbox. You can return to the verification screen without starting another account. - If you were invited to a workspace, open the original invitation after signing in if the app does not return you to it automatically. | - Usa una dirección de correo a la que puedas acceder ahora. Comprueba que esté bien escrita antes de crear la cuenta. La pantalla de verificación muestra la dirección a la que se envía el código. - Si eliges correo y contraseña, usa al menos 8 caracteres. Una contraseña larga y única es más fácil de recordar y más segura que reutilizar la de otro servicio. - Mantén abierta la pestaña de registro mientras revisas el correo. Puedes volver a la pantalla de verificación sin crear otra cuenta. - Si te han invitado a un espacio de trabajo y la aplicación no te lleva allí automáticamente, abre la invitación original después de iniciar sesión. | |
| body8 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Steps: create the account | ## Pasos: crear la cuenta | |
| body10 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open [Dosya signup](https://app.dosya.dev/sign-up). 2. Choose one registration method:    - Select **Continue with Google**, **Continue with GitHub** or **Continue with Apple**, then complete that provider's own consent flow.    - To use email and password, enter your **Name**, **Email** and **Password**. 3. Review the linked Terms of Service and Privacy Policy. For email-and-password registration, select the agreement checkbox. 4. Select **Create Account**. If the form reports a weak password, invalid address or existing account, correct that item before trying again. | 1. Abre el [registro de dosya](https://app.dosya.dev/sign-up). 2. Elige un método de registro:    - Selecciona **Continuar con Google**, **Continuar con GitHub** o **Continuar con Apple** y completa el proceso de consentimiento del proveedor.    - Para usar correo y contraseña, introduce tu **Nombre**, **Correo** y **Contraseña**. 3. Revisa las Condiciones del servicio y la Política de privacidad enlazadas. Si te registras con correo y contraseña, marca la casilla de aceptación. 4. Selecciona **Crear cuenta**. Si el formulario indica una contraseña débil, una dirección no válida o una cuenta existente, corrige ese dato antes de volver a intentarlo. | |
| body12 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields." width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>Choose an identity provider or complete the email form. The sample address and name shown here belong to an isolated help fixture. <a href="/screenshots/account-sign-up-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Registro de dosya con opciones de Google, GitHub y Apple y campos de nombre, correo y contraseña rellenados y condiciones aceptadas." width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>Elige un proveedor de identidad o completa el formulario de correo. El nombre y la dirección de ejemplo pertenecen a un entorno de prueba aislado para la ayuda. <a href="/screenshots/account-sign-up-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption> </figure> | |
| body14 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The provider buttons can create an account without using the email form. Follow the provider's prompts and check that it returns you to `app.dosya.dev` before entering any Dosya information. If you intended to use an existing account, use **Log in** at the bottom instead of creating another one. | Los botones de los proveedores permiten crear una cuenta sin usar el formulario de correo. Sigue sus indicaciones y comprueba que vuelves a `app.dosya.dev` antes de introducir datos de dosya. Si querías usar una cuenta existente, selecciona **Iniciar sesión** al final en vez de crear otra. | |
| body16 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Verify an email-and-password account | ## Verificar una cuenta con correo y contraseña | |
| body18 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open the newest Dosya verification message in the inbox for the address shown on screen. Check Spam, Junk, Promotions and mail rules if it is not in the main inbox. 2. Enter the complete six-digit code. The field accepts digits and stops at six characters. 3. Select **Verify email**. A valid current code signs you in and opens the welcome flow. 4. Complete or skip the welcome tour. Your automatically created personal workspace is ready for your first upload. | 1. Abre el mensaje de verificación de dosya más reciente en el buzón de la dirección que aparece en pantalla. Si no está en la bandeja principal, revisa el correo no deseado, las promociones y las reglas del buzón. 2. Introduce el código completo de seis dígitos. El campo solo acepta dígitos y admite un máximo de seis caracteres. 3. Selecciona **Verificar correo**. Un código válido y vigente inicia la sesión y abre el proceso de bienvenida. 4. Completa u omite la visita de bienvenida. Tu espacio de trabajo personal, creado automáticamente, está listo para la primera subida. | |
| body20 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links." width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>Use the code sent to the address displayed above the field. <strong>Resend code</strong> requests a new message; <strong>Use a different email</strong> returns to signup. <a href="/screenshots/account-email-verification-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Verificación del correo de dosya con campo de seis dígitos, botón de verificación y enlaces de recuperación." width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>Usa el código enviado a la dirección que aparece encima del campo. <strong>Reenviar código</strong> solicita otro mensaje. <strong>Usar otro correo</strong> vuelve al registro. <a href="/screenshots/account-email-verification-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption> </figure> | |
| body22 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use the newest code after requesting a resend. Verification codes expire and have an attempt limit, so do not keep guessing after a code is rejected. Wait for the latest message and copy its six digits carefully. | Tras solicitar un reenvío, usa el código más reciente. Los códigos de verificación caducan y tienen un límite de intentos. Si se rechaza un código, no sigas probando al azar. Espera al último mensaje y copia sus seis dígitos con cuidado. | |
| body24 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Expected result | ## Resultado esperado | |
| body26 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The account email is verified, the browser is signed in and the welcome flow opens the automatically created personal workspace. Finishing or skipping the welcome flow takes you to the workspace's first-run dashboard. | El correo de la cuenta queda verificado, se inicia la sesión en el navegador y el proceso de bienvenida da paso al espacio de trabajo personal creado automáticamente. Al completar u omitir la bienvenida, se abre el panel inicial del espacio de trabajo. | |
| body28 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## If the verification email does not arrive | ## Si no llega el correo de verificación | |
| body30 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Work through these checks in order: | Haz estas comprobaciones en orden: | |
| body32 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Confirm the address shown on the verification screen. A typo means the message went to the wrong address; choose **Use a different email** and register with the correct one. 2. Search the mailbox for `dosya` and inspect Spam, Junk, Promotions, quarantine and blocked-sender rules. 3. Allow a few minutes for the mail provider to process the first message. Repeated clicks do not make the provider deliver faster. 4. Select **Resend code** once. The app can temporarily refuse another resend when one was requested recently; wait for the displayed cooldown rather than repeatedly clicking. 5. If neither message arrives, select **Contact support** from the verification screen. Include the address, approximate request time and the error text. Do not send your password or a verification code. | 1. Confirma la dirección de la pantalla de verificación. Si hay una errata, el mensaje se ha enviado a otra dirección. Elige **Usar otro correo** y regístrate con la correcta. 2. Busca `dosya` en el buzón y revisa el correo no deseado, las promociones, la cuarentena y las reglas de remitentes bloqueados. 3. Espera unos minutos a que el proveedor de correo procese el primer mensaje. Pulsar repetidamente no acelera la entrega. 4. Selecciona **Reenviar código** una vez. La aplicación puede rechazar temporalmente otro reenvío si acabas de solicitar uno. Espera el tiempo indicado en pantalla. 5. Si no llega ninguno de los mensajes, selecciona **Contactar con soporte** en la pantalla de verificación. Incluye la dirección, la hora aproximada de la solicitud y el texto del error. No envíes tu contraseña ni un código de verificación. | |
| body34 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Limits and security checks | ## Límites y comprobaciones de seguridad | |
| body36 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Verification codes expire, accept only a limited number of attempts and can be resent only after a short cooldown. These checks mean an older email may contain a code that no longer works. Use the newest message and follow any retry time shown by the app. | Los códigos de verificación caducan, admiten un número limitado de intentos y solo pueden reenviarse tras un breve tiempo de espera. Por eso, un correo anterior puede contener un código que ya no funcione. Usa el mensaje más reciente y espera el tiempo que indique la aplicación antes de reintentarlo. | |
| body38 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Account creation can also be rate-limited when many requests come from one address. Wait for the stated period instead of changing details or repeatedly submitting the form. | También puede limitarse la creación de cuentas cuando llegan muchas solicitudes desde una misma dirección. Espera el plazo indicado en vez de cambiar los datos o enviar el formulario repetidamente. | |
| body40 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Troubleshooting | ## Solución de problemas | |
| body42 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The form says an account already exists.** Open [Log in](https://app.dosya.dev/login) with that address. Use the password-reset route if you no longer know its password. Creating another account with spelling or alias changes can separate files and workspace memberships. | **El formulario indica que ya existe una cuenta.** Abre [Iniciar sesión](https://app.dosya.dev/login) con esa dirección. Si no recuerdas la contraseña, restablécela. Crear otra cuenta cambiando letras o alias puede separar los archivos y la pertenencia a espacios de trabajo. | |
| body44 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The code is invalid.** Make sure all six digits came from the newest Dosya message. Request a new code when the old one expired. A code is tied to the account address and cannot verify another signup. | **El código no es válido.** Comprueba que los seis dígitos procedan del mensaje de dosya más reciente. Si el código anterior ha caducado, solicita otro. Cada código está vinculado a la dirección de la cuenta y no puede verificar otro registro. | |
| body46 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **Too many attempts.** Stop trying codes and wait for the stated retry period. Request a new code when the screen permits it. This limit protects the account from repeated guesses. | **Demasiados intentos.** Deja de probar códigos y espera el plazo indicado. Solicita otro cuando la pantalla lo permita. Este límite protege la cuenta frente a intentos repetidos de adivinar el código. | |
| body48 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The verification screen shows the wrong address.** Choose **Use a different email**. Do not verify an address you do not control. | **La pantalla de verificación muestra otra dirección.** Elige **Usar otro correo**. No verifiques una dirección que no controles. | |
| body50 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The page cannot reach the server.** Check [Dosya status](https://status.dosya.dev/), confirm your connection, then retry. A privacy extension, corporate filter or blocked browser challenge can also prevent an authentication request from completing. | **La página no puede conectar con el servidor.** Consulta el [estado de dosya](https://status.dosya.dev/), revisa tu conexión y reinténtalo. Una extensión de privacidad, un filtro de empresa o una comprobación del navegador bloqueada también pueden impedir que se complete la solicitud de autenticación. | |
| body52 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **An identity-provider button returns an error.** Confirm you selected the intended Google, GitHub or Apple account and that the provider returned to `app.dosya.dev`. If you previously used email and password with the same address, try logging in with that original method. | **Un botón de proveedor de identidad devuelve un error.** Confirma que has elegido la cuenta de Google, GitHub o Apple correcta y que el proveedor te ha devuelto a `app.dosya.dev`. Si antes usabas correo y contraseña con esa dirección, prueba ese método original. | |
| body54 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Frequently asked questions | ## Preguntas frecuentes | |
| body56 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Do I need a payment card to create an account? | ### ¿Necesito una tarjeta para crear una cuenta? | |
| body58 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No card field appears in the signup flow. Plan choices and billing changes are handled separately after account creation. | El registro no incluye ningún campo de tarjeta. La elección del plan y los cambios de facturación se gestionan aparte después de crear la cuenta. | |
| body60 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Can I change the email before verification? | ### ¿Puedo cambiar el correo antes de verificarlo? | |
| body62 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use **Use a different email** on the verification screen and complete signup with the correct address. | Usa **Usar otro correo** en la pantalla de verificación y completa el registro con la dirección correcta. | |
| body64 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Why did verification open a welcome screen instead of workspace creation? | ### ¿Por qué la verificación abre la bienvenida en vez de crear un espacio de trabajo? | |
| body66 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | New accounts receive a personal workspace automatically. The welcome screen introduces the first upload and other common tasks. | Las cuentas nuevas reciben automáticamente un espacio de trabajo personal. La bienvenida presenta la primera subida y otras tareas habituales. | |
| body68 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Should I share my verification code with support? | ### ¿Debo compartir mi código de verificación con soporte? | |
| body70 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No. Support does not need your password or six-digit verification code. Share only the address, time and visible error through a private support route. | No. Soporte no necesita tu contraseña ni el código de verificación de seis dígitos. Comparte solo la dirección, la hora y el error visible por una vía de soporte privada. | |
| body72 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Related guides | ## Guías relacionadas | |
| body74 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use tú. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - [Turning on two-factor authentication](/account/two-factor) - [Reviewing active sessions](/account/sessions) - [Uploading files and folders](/uploading/files-and-folders) | - [Activar la verificación en dos pasos](/account/two-factor) - [Revisar las sesiones activas](/account/sessions) - [Subir archivos y carpetas](/uploading/files-and-folders) | |

## 3. Questions

- **verification** [term]: Source denotes product source code, not the remote-import origen sense. Is this the right call?
- **body6** [term]: Passphrase refers to the account password here, not the distinct Vault secret. Is this the right call?
