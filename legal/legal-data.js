/* RieStudio Unified Legal Data Catalog (TR / EN)
 * Single source of truth for /legal/, /legal/privacy/, /legal/delete-account/
 * To add a new product in the future, append one entry to PRODUCTS below.
 */
(function () {
    'use strict';

    const LEGAL_META = {
        controllerTr: 'Arif Sevban Kırıt (RieStudio)',
        controllerEn: 'Arif Sevban Kırıt (RieStudio)',
        email: 'contact@riestudio.com.tr',
        locationTr: 'Türkiye',
        locationEn: 'Turkey',
        responseDays: 30,
        lastUpdatedTr: '21 Aralık 2026',
        lastUpdatedEn: 'December 21, 2026'
    };

    const PRODUCTS = [
        {
            id: 'riestudio-web',
            name: 'riestudio.com.tr',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Web Sitesi',
                mode: 'Çevrimiçi (Web)',
                modeType: 'online',
                status: 'riestudio.com.tr',
                adsSummary: 'Reklam yok',
                summary: 'İletişim/proje talep formu ve hesap silme talep formu aracılığıyla yalnızca sizin gönderdiğiniz bilgiler işlenir. Analitik veya reklam çerezi kullanılmaz.',
                dataCollected: [
                    '<strong>İletişim / Proje Talep Formu:</strong> E-posta adresi, proje kategorisi ve yazdığınız proje açıklaması (yalnızca formu gönderirseniz).',
                    '<strong>Hesap / Veri Silme Talep Formu:</strong> Seçtiğiniz ürün, takma ad/kimlik, e-posta adresi ve isteğe bağlı ek not (yalnızca talepte bulunursanız).',
                    '<strong>Yerel Tarayıcı Tercihleri:</strong> Tema (<code>theme</code>) ve dil (<code>userLanguage</code>) seçimi yalnızca cihazınızdaki <code>localStorage</code> alanında tutulur; sunucuya gönderilmez.'
                ],
                thirdParties: [
                    { name: 'Google LLC (Google Apps Script)', purpose: 'İletişim ve veri silme formu taleplerinin iletilmesi', url: 'https://policies.google.com/privacy' },
                    { name: 'Google LLC (Google Fonts)', purpose: 'Inter ve Caveat yazı tiplerinin yüklenmesi', url: 'https://policies.google.com/privacy' },
                    { name: 'Tailwind Labs (Tailwind CSS CDN)', purpose: 'Sayfa stillerinin istemci tarafında yüklenmesi', url: 'https://tailwindcss.com/privacy' },
                    { name: 'Netlify, Inc.', purpose: 'Statik web sitesi barındırma ve temel güvenlik/erişim kayıtları', url: 'https://www.netlify.com/privacy/' }
                ],
                adsDetail: 'Sitede reklam, Microsoft Clarity, Google Analytics, Meta Pixel veya herhangi bir üçüncü parti davranışsal izleyici bulunmamaktadır.',
                retention: 'Form aracılığıyla iletilen talepler, başvurunun yanıtlanması ve yasal yükümlülüklerin yerine getirilmesi için gereken süre boyunca saklanır; ardından silinir.',
                deletion: 'Form üzerinden gönderdiğiniz bilgilerin silinmesini <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> adresine e-posta göndererek talep edebilirsiniz (en geç 30 gün içinde yanıtlanır).'
            },
            en: {
                category: 'Website',
                mode: 'Online (Web)',
                modeType: 'online',
                status: 'riestudio.com.tr',
                adsSummary: 'No ads',
                summary: 'Only information you voluntarily submit via the contact or data deletion forms is processed. No analytics or advertising cookies are used.',
                dataCollected: [
                    '<strong>Contact / Project Request Form:</strong> Email address, project category, and project description (only if you submit the form).',
                    '<strong>Account / Data Deletion Form:</strong> Selected product, handle/identifier, email address, and optional note (only if you submit a request).',
                    '<strong>Local Browser Preferences:</strong> Theme (<code>theme</code>) and language (<code>userLanguage</code>) stored solely in browser <code>localStorage</code>; never sent to a server.'
                ],
                thirdParties: [
                    { name: 'Google LLC (Google Apps Script)', purpose: 'Delivery of contact and data deletion form submissions', url: 'https://policies.google.com/privacy' },
                    { name: 'Google LLC (Google Fonts)', purpose: 'Serving Inter and Caveat web fonts', url: 'https://policies.google.com/privacy' },
                    { name: 'Tailwind Labs (Tailwind CSS CDN)', purpose: 'Client-side stylesheet delivery', url: 'https://tailwindcss.com/privacy' },
                    { name: 'Netlify, Inc.', purpose: 'Static website hosting and standard security/access logs', url: 'https://www.netlify.com/privacy/' }
                ],
                adsDetail: 'The website contains no ads, no Microsoft Clarity, no Google Analytics, no Meta Pixel, and no third-party behavioral trackers.',
                retention: 'Form submissions are retained only as long as necessary to respond to your request and fulfill legal obligations, then deleted.',
                deletion: 'You may request deletion of any form submission by emailing <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> (processed within 30 days).'
            }
        },
        {
            id: 'bardrop',
            name: 'Bardrop',
            packageName: null,
            privacyUrl: '/privacy/bardrop',
            hasOnlineAccount: true,
            deletableViaForm: true,
            tr: {
                category: 'Mobil Oyun',
                mode: 'Çevrimiçi + Yerel',
                modeType: 'online',
                status: 'Android & iOS',
                adsSummary: 'Google AdMob & UMP',
                summary: 'Anonim liderlik tabloları ve Google AdMob reklamları kullanır; ad, e-posta veya şifre istemez.',
                dataCollected: [
                    '<strong>Cihazda Yerel Saklanan Veriler:</strong> En yüksek skor, kozmetik Jeton bakiyesi, açılan temalar, dil tercihi, ses/titreşim ayarları ve eğitim tamamlama durumu. (Skor paylaşım PNG kartı yalnızca geçici cihaz önbelleğinde üretilir, sunucuya yüklenmez.)',
                    '<strong>Çevrimiçi Liderlik ve Lig Verileri (HTTPS/TLS):</strong> Rastgele anonim kullanıcı kimliği (UUID), oturum belirteci, isteğe bağlı takma ad (<code>@handle</code>), tüm zamanların en iyi skoru, haftalık lig kademesi, haftalık grup sıralaması ve hile önleme oyun özeti.',
                    '<strong>Reklam Verileri (Google AdMob &amp; UMP):</strong> Bölge ve onay tercihine bağlı olarak cihaz/reklam kimliği (Android <code>AD_ID</code> veya izinli iOS IDFA), IP adresi, yaklaşık konum ve reklam etkileşim/tanılama verileri.'
                ],
                thirdParties: [
                    { name: 'Bulut Kimlik Doğrulama ve Liderlik Altyapısı', purpose: 'Anonim kimlik doğrulama, küresel sıralama ve haftalık liglerin işletilmesi (HTTPS/TLS şifreli)', url: null },
                    { name: 'Google LLC (Google AdMob & UMP)', purpose: 'Banner, geçiş, isteğe bağlı ödüllü reklam sunumu ve AEA/BK/İsviçre rıza yönetimi', url: 'https://policies.google.com/technologies/partner-sites' }
                ],
                adsDetail: 'Banner, geçiş (interstitial) ve isteğe bağlı ödüllü reklamlar Google AdMob ile sunulur. AEA, Birleşik Krallık, İsviçre ve gerekli bölgelerde reklam öncesi Google UMP ile rıza alınır; uygulama içi <strong>Ayarlar → Gizlilik Tercihleri</strong> bölümünden yönetilebilir.',
                retention: 'Oyun doğrulama kayıtları <strong>30 gün</strong>, kapanmış haftalık lig grupları <strong>8 hafta</strong>, skoru <code>0</code> olan ve takma ad belirlememiş pasif anonim profiller <strong>90 gün</strong> hareketsizlik sonrası otomatik silinir.',
                deletion: 'Yerel veriler uygulamayı kaldırarak veya uygulama verilerini temizleyerek anında silinir. Çevrimiçi anonim liderlik profiliniz ve <code>@handle</code> kaydınız için <a href="/legal/delete-account/#bardrop" class="text-[#9C035D] hover:underline font-semibold">Hesap ve Veri Silme Merkezi</a> üzerinden form gönderebilir veya <code>"Bardrop Veri Silme Talebi"</code> konusuyla <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> adresine yazabilirsiniz (en geç 30 gün).'
            },
            en: {
                category: 'Mobile Game',
                mode: 'Online + Local',
                modeType: 'online',
                status: 'Android & iOS',
                adsSummary: 'Google AdMob & UMP',
                summary: 'Uses anonymous leaderboards and Google AdMob ads; never asks for real name, email, or password.',
                dataCollected: [
                    '<strong>Locally Stored Data:</strong> High score, cosmetic Token balance, unlocked themes, language, audio/haptics settings, and tutorial status. (Shared PNG score cards are generated locally in temporary cache and never uploaded.)',
                    '<strong>Online Leaderboard &amp; League Data (HTTPS/TLS):</strong> Randomly generated anonymous UUID, session token, optional <code>@handle</code>, all-time best score, weekly league division, weekly cohort rank, and anti-cheat run verification digests.',
                    '<strong>Advertising Data (Google AdMob &amp; UMP):</strong> Depending on region and consent, device/advertising ID (Android <code>AD_ID</code> or permitted iOS IDFA), IP address, approximate location, and ad interaction/diagnostic data.'
                ],
                thirdParties: [
                    { name: 'Cloud Auth & Leaderboard Infrastructure', purpose: 'Anonymous authentication, global rankings, and weekly leagues (encrypted via HTTPS/TLS)', url: null },
                    { name: 'Google LLC (Google AdMob & UMP)', purpose: 'Banner, interstitial, optional rewarded ads, and EEA/UK/Switzerland consent management', url: 'https://policies.google.com/technologies/partner-sites' }
                ],
                adsDetail: 'Displays banner, interstitial, and optional rewarded ads via Google AdMob. In EEA, UK, Switzerland, and required regions, consent is collected via Google UMP before ads load and can be updated anytime in <strong>Settings → Privacy Options</strong>.',
                retention: 'Run verification logs auto-delete after <strong>30 days</strong>; closed weekly league cohorts after <strong>8 weeks</strong>; inactive anonymous profiles with zero score and no handle after <strong>90 days</strong>.',
                deletion: 'Delete local data anytime by uninstalling or clearing app storage. To delete your online leaderboard profile and <code>@handle</code>, use the <a href="/legal/delete-account/#bardrop" class="text-[#9C035D] hover:underline font-semibold">Account &amp; Data Deletion Center</a> or email <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> with subject <code>"Bardrop Data Deletion Request"</code> (processed within 30 days).'
            }
        },
        {
            id: 'kelimevs',
            name: 'KelimeVS',
            packageName: null,
            privacyUrl: '/privacy/kelimevs',
            hasOnlineAccount: true,
            deletableViaForm: true,
            tr: {
                category: 'Mobil Oyun',
                mode: 'Çevrimiçi',
                modeType: 'online',
                status: 'Google Play Store',
                adsSummary: 'Google AdMob (Reklam Tercihi)',
                summary: 'Çevrimiçi kelime düellosu; Firebase Auth, Cloudflare Workers/Durable Objects, Google Play Billing (uygulama içi satın alma) ve onay kapılı Google AdMob kullanır. Analitik, Crashlytics ve push bildirim yoktur.',
                dataCollected: [
                    '<strong>Kimlik ve Hesap Verileri:</strong> Firebase Authentication UID (misafir/anonim veya Google ile giriş); Google ile girişte Firebase Auth üzerinde e-posta, görünen ad ve profil fotoğrafı URL’si (<strong>KelimeVS sunucusu e-postayı saklamaz</strong>); takma ad (misafirlerde <code>M-####</code>, Google bağlı hesaplarda kullanıcı seçimi); isteğe bağlı Google profil fotoğrafı URL’si (ayarlardan kapatılıp hazır avatar seçilebilir); kalıcı arkadaş kodu (<code>KV-XXXXXX</code>, Google bağlı hesaplar için).',
                    '<strong>Oyun ve Sosyal Veriler:</strong> Maç istatistikleri, başarımlar, haftalık liderlik sıralaması, sanal jeton/enerji ve envanter (çerçeve/avatar); arkadaş listesi, arkadaşlık/maç istekleri ve engellenenler listesi; çevrimiçi maçlardaki kelime tahminleri (<strong>sohbet/chat özelliği yoktur</strong>).',
                    '<strong>Kullanıcı İçeriği ve Moderasyon:</strong> Oyuncu şikayet/rapor kayıtları (şikayet nedeni, maç içi kelime tahminleri ve yalnızca “Diğer” seçeneğinde en fazla 300 karakter serbest metin); kelime itiraz/öneri kayıtları (sunucuda kullanıcı kimliği olmadan anonim toplu sayaç).',
                    '<strong>Reklam ve Teknik Veriler:</strong> Google AdMob SDK (<code>AAID / AD_ID</code>, IP, cihaz/İS bilgileri, reklam etkileşimleri); ödüllü reklam doğrulaması (SSV) için tek kullanımlık oturum anahtarı (token) ve Firebase UID; hız sınırı (rate limit) ve güvenlik için IP adresi yalnızca geçici olarak bellekte işlenir (kalıcı tabloda saklanmaz).',
                    '<strong>Uygulama İçi Satın Almalar (Google Play):</strong> Ödemeler Google Play üzerinden alınır; kart veya ödeme bilgileri tarafımıza iletilmez. Satın almayı doğrulamak, jetonları hesaba eklemek, iadeleri işlemek ve kötüye kullanımı önlemek için sipariş numarası, satın alma kodu, ürün, tarih ve hesap kimliği işlenir.',
                    '<strong>İşlenmeyen Veriler:</strong> Üçüncü taraf analitik, çökme raporlama (Crashlytics vb.) ve push bildirim servisi <strong>bulunmamaktadır</strong>.'
                ],
                thirdParties: [
                    { name: 'Cloudflare, Inc.', purpose: 'Oyun sunucusu barındırma, veritabanı (Workers / Durable Objects), güvenlik ve teknik hata logları', url: 'https://www.cloudflare.com/privacypolicy/' },
                    { name: 'Google LLC (Firebase Authentication)', purpose: 'Misafir (anonim) ve Google ile kimlik doğrulama', url: 'https://firebase.google.com/support/privacy' },
                    { name: 'Google LLC (Google AdMob)', purpose: 'Reklam gösterimi ve ödüllü reklam SSV doğrulaması', url: 'https://policies.google.com/technologies/partner-sites' },
                    { name: 'Google LLC (Google User Content CDN)', purpose: 'İsteğe bağlı Google profil fotoğrafı görsellerinin istemciye gösterilmesi', url: 'https://policies.google.com/privacy' }
                ],
                adsDetail: 'Kullanıcı uygulama içi <strong>“Reklam Tercihi”</strong> ekranında seçim yapmadan reklam SDK’sı başlatılmaz. “Kişiselleştirilmemiş reklamlarla devam et” seçilirse reklam istekleri <code>npa=1</code> olarak gönderilir. Tercih her zaman <strong>Ayarlar &gt; Yasal &gt; Reklam Tercihi</strong> bölümünden değiştirilebilir.',
                retention: 'Hesap profili, arkadaşlar, engeller, başarımlar ve envanter hesap silinene kadar; haftalık liderlik tablosu <strong>8 hafta</strong>; maç odası geçici verileri maç bitiminden <strong>10 dakika</strong> sonra; arkadaşlık istekleri (iptal/süresi dolanlar dahil) <strong>30 gün</strong>; ekonomi işlem kayıtları, şikayet/rapor kayıtları ve anonim kelime itirazları <strong>90 gün</strong>; hesap silme sonrası yeniden oluşmayı önleme kaydı (tombstone) <strong>24 saat</strong> sonra tamamen silinir.',
                deletion: 'Uygulama içindeki <strong>Profil</strong> sayfasından anında veya <a href="/legal/delete-account/#kelimevs" class="text-[#9C035D] hover:underline font-semibold">Hesap ve Veri Silme Merkezi</a> / <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> üzerinden (en geç 30 gün). Profil, liderlik, arkadaş kodu, yerel veriler ve şikayet edenin serbest metni temizlenir; güvenlik/moderasyon kayıtları en fazla 90 gün içinde otomatik silinir.'
            },
            en: {
                category: 'Mobile Game',
                mode: 'Online',
                modeType: 'online',
                status: 'Google Play Store',
                adsSummary: 'Google AdMob (Ad Choice Gate)',
                summary: 'Online word duel game using Firebase Auth, Cloudflare Workers/Durable Objects, Google Play Billing (in-app purchases), and consent-gated Google AdMob. No analytics, Crashlytics, or push notifications.',
                dataCollected: [
                    '<strong>Identity &amp; Account Data:</strong> Firebase Authentication UID (guest or Google Sign-In); for Google Sign-In, email, display name, and profile photo URL in Firebase Auth (<strong>KelimeVS server does not store your email</strong>); nickname (<code>M-####</code> for guests, custom for Google accounts); optional Google profile photo URL (can be turned off in settings); permanent friend code (<code>KV-XXXXXX</code> for Google-linked accounts).',
                    '<strong>Gameplay &amp; Social Data:</strong> Match stats, achievements, weekly leaderboard rank, virtual coins/energy, inventory (frames/avatars), friends list, friend/match requests, blocked users, and in-match word guesses (<strong>no chat feature</strong>).',
                    '<strong>User Content &amp; Moderation:</strong> Player report records (reason, in-match word guesses, and up to 300 chars of free text only when “Other” is chosen); word objections/suggestions stored as anonymous aggregate counters with no user ID.',
                    '<strong>Advertising &amp; Technical Data:</strong> Google AdMob SDK (<code>AAID / AD_ID</code>, IP, device/OS, ad interactions); one-time token and Firebase UID for rewarded ad SSV verification; IP address processed only temporarily in memory for rate limiting and security (not stored in persistent tables).',
                    '<strong>In-App Purchases (Google Play):</strong> Payments are processed via Google Play; card or payment details are never shared with us. Order ID, purchase token, product, date, and account ID are processed to verify purchases, credit coins, handle refunds, and prevent abuse.',
                    '<strong>Not Processed:</strong> No third-party analytics, crash reporting (Crashlytics), or push notifications.'
                ],
                thirdParties: [
                    { name: 'Cloudflare, Inc.', purpose: 'Game server hosting, database (Workers / Durable Objects), security and technical error logs', url: 'https://www.cloudflare.com/privacypolicy/' },
                    { name: 'Google LLC (Firebase Authentication)', purpose: 'Anonymous and Google Sign-In authentication', url: 'https://firebase.google.com/support/privacy' },
                    { name: 'Google LLC (Google AdMob)', purpose: 'Ad serving and rewarded ad SSV verification', url: 'https://policies.google.com/technologies/partner-sites' },
                    { name: 'Google LLC (Google User Content CDN)', purpose: 'Delivering optional Google profile photos to client devices', url: 'https://policies.google.com/privacy' }
                ],
                adsDetail: 'The ad SDK is not initialized until you make a choice on the in-app <strong>“Ad Choice”</strong> screen. Selecting non-personalized ads sends requests with <code>npa=1</code>. Change anytime under <strong>Settings &gt; Legal &gt; Ad Choice</strong>.',
                retention: 'Profile, friends, blocks, achievements, inventory: until account deletion; weekly leaderboard: <strong>8 weeks</strong>; temporary match room data: <strong>10 minutes</strong> after match end; friend requests: <strong>30 days</strong>; economy logs, player reports, and anonymous word objections: <strong>90 days</strong>; post-deletion tombstone record: <strong>24 hours</strong>.',
                deletion: 'Delete instantly from the in-app <strong>Profile</strong> page, or via the <a href="/legal/delete-account/#kelimevs" class="text-[#9C035D] hover:underline font-semibold">Account &amp; Data Deletion Center</a> / <a href="mailto:contact@riestudio.com.tr" class="text-[#9C035D] hover:underline">contact@riestudio.com.tr</a> (within 30 days). Profile, leaderboard, friend code, local data, and reporter free text are cleared; moderation records auto-delete within max 90 days.'
            }
        },
        {
            id: 'ganot',
            name: 'Ganot',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Mobil Uygulama',
                mode: 'Yerel + İsteğe Bağlı Paylaşım',
                modeType: 'hybrid',
                status: 'Huawei AppGallery',
                adsSummary: 'Reklam yok',
                summary: 'Akademik not ve devamsızlık takibi tamamen cihazda saklanır; yalnızca isteğe bağlı ders programı paylaşımında anonim ders verisi geçici olarak aktarılır.',
                dataCollected: [
                    '<strong>Yerel Akademik Veriler:</strong> Dersler, vize/final notları, sınav takvimleri ve devamsızlık kayıtları yalnızca cihazınızın yerel depolamasında tutulur.',
                    '<strong>İsteğe Bağlı Ders Paylaşımı:</strong> Ders programını paylaşım koduyla aktardığınızda yalnızca ders isimleri ve saatleri (ad, e-posta gibi kişisel bilgiler olmaksızın) şifreli olarak geçici biçimde sunucuya aktarılır.',
                    '<strong>Toplanmayanlar:</strong> Doğrudan kullanıcı kimliğiyle eşleşen kişisel veriler (ad, e-posta, telefon) toplanmaz ve üçüncü taraflarla paylaşılmaz.'
                ],
                thirdParties: [
                    { name: 'Geçici Paylaşım Sunucusu', purpose: 'İsteğe bağlı ders programı paylaşım kodu eşleştirme ve güncelleme kontrolü (kişisel kimlik bilgisi içermez)', url: null }
                ],
                adsDetail: 'Reklam veya üçüncü parti reklam izleyicisi bulunmamaktadır.',
                retention: 'Ders ve not verileri uygulamayı kaldırana kadar yalnızca cihazınızda kalır; paylaşım verileri yalnızca kod eşleştirme amacıyla geçici olarak tutulur.',
                deletion: 'Sunucuda kişisel hesap tutulmaz. Tüm yerel veriler uygulama verilerini temizleyerek veya uygulamayı kaldırarak anında silinir.'
            },
            en: {
                category: 'Mobile App',
                mode: 'Local + Optional Sharing',
                modeType: 'hybrid',
                status: 'Huawei AppGallery',
                adsSummary: 'No ads',
                summary: 'Academic grades and attendance are stored locally; optional schedule sharing temporarily transmits anonymous course names and times only.',
                dataCollected: [
                    '<strong>Local Academic Data:</strong> Courses, exam grades, schedules, and attendance logs remain strictly in local device storage.',
                    '<strong>Optional Schedule Sharing:</strong> When sharing a schedule via a code, only course names and times (with no personal info) are temporarily transmitted in encrypted form.',
                    '<strong>Not Collected:</strong> No personally identifiable information (name, email, phone) is collected or shared.'
                ],
                thirdParties: [
                    { name: 'Temporary Sharing Relay', purpose: 'Matching optional schedule share codes and update checks (no personal identifiers)', url: null }
                ],
                adsDetail: 'No ads or third-party ad trackers.',
                retention: 'Local data stays on your device until removed; shared schedule payloads are held temporarily only for code lookup.',
                deletion: 'No server-side user account exists. Clearing app data or uninstalling permanently deletes all local records.'
            }
        },
        {
            id: 'oneribul',
            name: 'ÖneriBul',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Mobil Uygulama',
                mode: 'Çevrimiçi (API) + Yerel',
                modeType: 'hybrid',
                status: 'Android',
                adsSummary: 'Reklam yok',
                summary: 'Kişisel kimlik bilgisi toplamaz; favoriler ve tercihler cihazda saklanır, yapay zeka önerileri için kişisel veri içermeyen HTTPS API istekleri yapılır.',
                dataCollected: [
                    '<strong>Yerel Veriler:</strong> Seçtiğiniz türler, favorilere eklediğiniz öneriler ve ruh hali seçimleriniz yalnızca cihaz belleğinde (Local Storage / SharedPreferences) saklanır.',
                    '<strong>İnternet / API İstekleri:</strong> Yapay zeka önerilerinin getirilmesi için şifreli HTTPS bağlantısı üzerinden API uç noktalarına kişisel veri içermeyen istekler gönderilir.',
                    '<strong>Toplanmayanlar:</strong> Ad, e-posta, telefon numarası gibi kişisel olarak tanımlayıcı hiçbir bilgi toplanmaz veya kaydedilmez.'
                ],
                thirdParties: [
                    { name: 'Öneri API Uç Noktaları', purpose: 'Yapay zeka tabanlı öneri yanıtlarının HTTPS üzerinden getirilmesi (kişisel veri içermez)', url: null }
                ],
                adsDetail: 'Reklam veya üçüncü parti reklam izleyicisi bulunmamaktadır.',
                retention: 'Tercihleriniz uygulama kaldırılana kadar yalnızca cihazınızda saklanır; sunucuda kullanıcı hesabı veya profil tutulmaz.',
                deletion: 'Sunucuda hesap kaydı yoktur. Uygulama verilerini temizleyerek veya uygulamayı kaldırarak tüm yerel verileri silebilirsiniz.'
            },
            en: {
                category: 'Mobile App',
                mode: 'Online (API) + Local',
                modeType: 'hybrid',
                status: 'Android',
                adsSummary: 'No ads',
                summary: 'Collects no personal identifiers; preferences stay on-device while non-personal HTTPS requests fetch AI recommendations.',
                dataCollected: [
                    '<strong>Local Data:</strong> Selected genres, favorite items, and mood choices are stored only in device storage (Local Storage / SharedPreferences).',
                    '<strong>API Requests:</strong> Non-personal requests are sent over encrypted HTTPS to retrieve AI-powered recommendations.',
                    '<strong>Not Collected:</strong> No personally identifiable information (name, email, phone) is collected or stored.'
                ],
                thirdParties: [
                    { name: 'Recommendation API Endpoints', purpose: 'Fetching AI recommendation results over HTTPS (contains no personal data)', url: null }
                ],
                adsDetail: 'No ads or third-party ad trackers.',
                retention: 'Preferences remain only on your device until uninstalled; no server-side user profile is stored.',
                deletion: 'No server account exists. Clear app storage or uninstall the app to remove all local data.'
            }
        },
        {
            id: 'planca',
            name: 'Planca',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Mobil Uygulama',
                mode: '%100 Çevrimdışı',
                modeType: 'offline',
                status: 'Huawei AppGallery • Açık Kaynak',
                adsSummary: 'Reklam yok',
                summary: 'Tamamen çevrimdışı (offline-first) görev takip uygulaması. Hiçbir kişisel veri toplamaz ve sunucuya göndermez.',
                dataCollected: [
                    '<strong>Yerel Depolama:</strong> Günlük yapılacaklar listesi, kategoriler ve tamamlanan görevler yalnızca cihazınızın yerel veri tabanında saklanır.',
                    '<strong>Kişisel Veri Yok:</strong> Kayıt, giriş veya bulut eşitleme sistemi bulunmadığından hiçbir kişisel veri (ad, e-posta, konum vb.) toplanmaz, işlenmez ve sunuculara aktarılmaz.'
                ],
                thirdParties: [],
                adsDetail: 'Reklam, analitik veya harici SDK kullanılmaz.',
                retention: 'Tüm veriler yalnızca cihazınızda kalır.',
                deletion: 'Cihazınızdan uygulama verilerini temizleyerek veya Planca’yı kaldırarak tüm verileri anında silebilirsiniz.'
            },
            en: {
                category: 'Mobile App',
                mode: '100% Offline',
                modeType: 'offline',
                status: 'Huawei AppGallery • Open Source',
                adsSummary: 'No ads',
                summary: 'Fully offline-first task tracker. Collects and transmits zero personal data.',
                dataCollected: [
                    '<strong>Local Storage Only:</strong> Daily tasks, categories, and completed items are stored solely in your device’s local database.',
                    '<strong>No Personal Data:</strong> With no registration, login, or cloud sync, no personal data (name, email, location, etc.) is ever collected or transmitted.'
                ],
                thirdParties: [],
                adsDetail: 'No ads, analytics, or third-party SDKs.',
                retention: 'All data remains exclusively on your device.',
                deletion: 'Clear app storage or uninstall Planca to permanently remove all data immediately.'
            }
        },
        {
            id: 'devtoo',
            name: 'Devtoo',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Web Aracı',
                mode: '%100 İstemci Taraflı',
                modeType: 'offline',
                status: 'Web (devtoo.netlify.app) • Açık Kaynak',
                adsSummary: 'Reklam yok',
                summary: 'Geliştiriciler için tamamen tarayıcı üzerinde çalışan (%100 client-only) görsel/mağaza araç seti. Dosyalarınız sunucuya yüklenmez.',
                dataCollected: [
                    '<strong>İstemci Taraflı İşleme:</strong> Mockup editör, icon resizer, store banner maker ve privacy studio araçlarındaki tüm görseller, logolar ve metinler yalnızca tarayıcınızın yerel belleğinde işlenir; hiçbir dosya sunucuya yüklenmez.',
                    '<strong>Kişisel Veri ve Takip Yok:</strong> Üyelik/hesap, analitik veya reklam çerezi yoktur. Yalnızca arayüz tercihleri tarayıcının <code>localStorage</code> alanında tutulur.'
                ],
                thirdParties: [],
                adsDetail: 'Reklam, analitik veya hedefleme çerezi kullanılmaz. Kaynak kodları GitHub’da açıktır.',
                retention: 'Sunucuda hiçbir veri saklanmaz.',
                deletion: 'Tarayıcınızın site verilerini temizleyerek yerel tercihleri anında silebilirsiniz.'
            },
            en: {
                category: 'Web Tool',
                mode: '100% Client-Only',
                modeType: 'offline',
                status: 'Web (devtoo.netlify.app) • Open Source',
                adsSummary: 'No ads',
                summary: '100% browser-based developer toolkit. Images and files never leave your device.',
                dataCollected: [
                    '<strong>Client-Only Processing:</strong> All images, screenshots, logos, and text used in Mockup Editor, Icon Resizer, Store Banner Maker, and Privacy Studio are processed strictly in browser memory and never uploaded.',
                    '<strong>No Accounts or Tracking:</strong> No sign-up, analytics, or ad cookies. Interface preferences are stored only in browser <code>localStorage</code>.'
                ],
                thirdParties: [],
                adsDetail: 'No ads, analytics, or tracking cookies. Source code is publicly auditable on GitHub.',
                retention: 'Zero data is stored on any server.',
                deletion: 'Clear browser site data to remove local preferences immediately.'
            }
        },
        {
            id: 'opsbare',
            name: 'OpsBare',
            packageName: null,
            hasOnlineAccount: false,
            deletableViaForm: false,
            tr: {
                category: 'Yazılım Aracı',
                mode: 'Yerel Çalışma',
                modeType: 'offline',
                status: 'Açık Kaynak (GitHub)',
                adsSummary: 'Reklam yok',
                summary: 'Firebase ve Supabase projelerinizi yerel cihazınızdan yönetmenizi sağlayan açık kaynak araç. RieStudio hiçbir veri veya telemetri toplamaz.',
                dataCollected: [
                    '<strong>Sıfır Telemetri:</strong> OpsBare, RieStudio sunucularına hiçbir kullanım verisi, kimlik bilgisi, API anahtarı veya kişisel veri göndermez.',
                    '<strong>Doğrudan Kullanıcı Bağlantısı:</strong> Kendi Firebase veya Supabase projelerinize bağlandığınızda tüm trafik doğrudan sizin cihazınız ile kendi yapılandırdığınız bulut projesi arasında gerçekleşir.'
                ],
                thirdParties: [],
                adsDetail: 'Reklam veya analitik bulunmamaktadır.',
                retention: 'RieStudio tarafından hiçbir veri saklanmaz.',
                deletion: 'Uygulamayı ve yerel yapılandırma dosyalarını cihazınızdan kaldırarak tüm verileri silebilirsiniz.'
            },
            en: {
                category: 'Developer Tool',
                mode: 'Local Execution',
                modeType: 'offline',
                status: 'Open Source (GitHub)',
                adsSummary: 'No ads',
                summary: 'Open-source local tool for managing your own Firebase and Supabase projects. RieStudio collects zero data or telemetry.',
                dataCollected: [
                    '<strong>Zero Telemetry:</strong> OpsBare never sends usage data, credentials, API keys, or personal information to RieStudio servers.',
                    '<strong>Direct User Connection:</strong> When connecting to your own Firebase or Supabase projects, traffic flows directly between your machine and your configured cloud project.'
                ],
                thirdParties: [],
                adsDetail: 'No ads or analytics.',
                retention: 'No data is stored by RieStudio.',
                deletion: 'Uninstall the tool and remove its local config files from your device.'
            }
        }
    ];

    window.RIESTUDIO_LEGAL_META = LEGAL_META;
    window.RIESTUDIO_LEGAL_PRODUCTS = PRODUCTS;
})();
