<p align="center">
  <img src="docs/banner.svg" alt="FUİPTV: an IPTV player for LG webOS, Android TV and Windows" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-a82a44" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/LG%20webOS-4%2B-35171f" alt="LG webOS 4+">
  <img src="https://img.shields.io/badge/Android%20TV-7.0%2B-35171f" alt="Android TV 7.0+">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-35171f" alt="Windows 10 and 11">
  <img src="https://img.shields.io/badge/license-GPL--3.0-e8b64c" alt="GPL-3.0">
</p>

<p align="center">
  <a href="#english">English</a> · <a href="#türkçe">Türkçe</a> · <a href="#legal-notice--yasal-uyarı">Legal notice / Yasal uyarı</a>
</p>

> [!IMPORTANT]
> **FUİPTV is a media player, not a TV service.** It comes with no channels, films or series, and it sells no
> subscriptions. Anyone selling IPTV under this or a similar name has nothing to do with this project.
>
> **FUİPTV bir medya oynatıcıdır, yayın hizmeti değildir.** Hiçbir kanal, film ya da dizi ile gelmez, abonelik satmaz.
> Bu ya da benzer bir adla IPTV satanların bu projeyle hiçbir ilgisi yoktur.

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home screen" width="49%">
  <img src="docs/screenshots/movies.png" alt="Films, sorted by rating" width="49%">
</p>
<p align="center">
  <img src="docs/screenshots/live.png" alt="Live TV with the channel list" width="49%">
  <img src="docs/screenshots/series.png" alt="A series with seasons and episodes" width="49%">
</p>
<p align="center"><img src="docs/screenshots/settings.png" alt="Settings" width="49%"></p>
<p align="center"><sub>Screenshots show made-up demo titles. Ekran görüntülerindeki adlar uydurmadır.</sub></p>

---

## English

FUİPTV plays **your own** Xtream Codes or M3U subscription on an LG TV, an Android TV box or a Windows PC. It is made
to be used with a remote: every screen works with the arrows, OK and Back. One small web app is shared by all three
platforms, and each platform hands the video to its own player.

### Download

Get the files from the [latest release](../../releases/latest).

| Platform | File | How to install |
|---|---|---|
| Windows 10/11 (64-bit) | `FUIPTV-1.0.0-windows-x64.zip` | Unzip anywhere and run `FUIPTV.exe`. No installer. Needs the Microsoft Edge WebView2 Runtime, which Windows 11 already has. |
| Android TV 7.0+ | `FUIPTV-1.0.0-android.apk` | `adb install -r FUIPTV-1.0.0-android.apk`, or open it with a file manager on the box. |
| LG webOS 4+ | `FUIPTV-1.0.0-webos.ipk` | Rooted TV (Homebrew Channel, SSH on): `tools/deploy.py`. Developer Mode: `ares-install`. |

### First start

1. Open the app and pick **Xtream** (server, user name, password) or **M3U** (playlist link).
2. Choose **Live TV**, **Films** or **Series**.
3. Optional: in **Settings**, set your preferred language. Matching audio and subtitles are then picked for you.

An M3U link of an Xtream panel (`get.php?username=…`) is opened through the panel's API, so covers and seasons show up.
Other M3U lists are split into live, films and series by their links.

### Features

| | |
|---|---|
| **Watch** | Live TV, films and series with logos and posters. Channel list over the player. Films and episodes resume where you stopped. A dropped live channel reconnects by itself. |
| **Find** | Search that ignores accents. Recently watched and recently added. Sort by date added, rating, year or name. |
| **Language** | Preferred language for audio and subtitles. Embedded MKV/MP4 subtitles with language names. Finds a copy of a film in your language. |
| **Subtitles** | Size, colour, position, background and timing. Repairs Turkish subtitles saved with the wrong encoding. |
| **Profiles** | Several providers, each with its own history. Adult content is hidden by default. |
| **Interface** | English and Turkish. |

Films and series depend on what your provider sends: some have no covers, ratings or plot.

### Controls

| | TV remote | Windows keyboard | Mouse or Magic Remote |
|---|---|---|---|
| Move | Arrows | Arrows | Wheel |
| Open | OK | Enter | Click |
| Back | Back | Esc, Backspace | Right click |
| Options, profiles | Red, or hold OK (Android) | F1, or hold Enter | |
| Audio, subtitles | Green, Yellow | F2, F3 | Menu buttons |
| Restart | Blue | F4 | |
| Play, pause | Play/Pause | Space | Click the picture, then Pause |
| Seek | ◀ ▶ 10 s, ▲ ▼ 1 min | Arrows | Progress bar |
| Page, channel | CH+, CH− | Page Up, Page Down | |
| Full screen | | F11 | |

### Privacy

Provider details, profiles and watch history stay **on your device**. No ads, no analytics, no tracking, no accounts.
The app connects only to the provider you enter and to the image addresses that provider returns. Keep in mind that
many providers use plain `http`, so your user name and password travel unencrypted to them.

### Build from source

| Folder | Content |
|---|---|
| `app/` | The app (HTML, CSS, ES2015 JavaScript), shared by all platforms |
| `android/` | Android TV shell: WebView over Media3 ExoPlayer |
| `windows/` | Windows shell: WebView2 over [mpv](https://mpv.io), C# and .NET 8 |
| `tools/` | webOS build and install, artwork generators |
| `tests/` | Tests and a fake provider for trying the app without a subscription |

```sh
# LG webOS (Python 3)
python tools/deploy.py build
python tools/deploy.py install --host <tv-ip> --key ~/.ssh/<your-key>

# Android TV (JDK 17, Android SDK 34)
cd android && ./gradlew assembleRelease
```

```powershell
# Windows (.NET 8 SDK)
cd windows
.\get-mpv.ps1
.\package.ps1
```

```sh
# Tests (Node.js)
node tests/test_i18n.js && node tests/test_m3u.js && node tests/test_mkv.js && node tests/test_subs.js && node tests/test_player.js
python tests/fake_xtream.py    # http://localhost:8765, user test, password test
```

The release APK is signed with the Android debug key; use your own keystore before distributing it.
`-PhomeOnWake=true` adds an optional service that sends an Android TV box to its home screen after standby (off by default).

---

## Türkçe

FUİPTV, **kendi** Xtream Codes ya da M3U aboneliğini LG televizyonda, Android TV kutusunda veya Windows bilgisayarda
oynatır. Kumandayla kullanılmak için yapıldı: her ekran ok tuşları, OK ve Geri ile çalışır. Üç platform aynı küçük web
uygulamasını paylaşır; görüntüyü her biri kendi oynatıcısına verir.

### İndirme

Dosyalar [son sürüm](../../releases/latest) sayfasında.

| Platform | Dosya | Kurulum |
|---|---|---|
| Windows 10/11 (64 bit) | `FUIPTV-1.0.0-windows-x64.zip` | İstediğin yere aç, `FUIPTV.exe`'yi çalıştır. Kurulum yok. Microsoft Edge WebView2 Runtime gerekir; Windows 11'de hazır gelir. |
| Android TV 7.0+ | `FUIPTV-1.0.0-android.apk` | `adb install -r FUIPTV-1.0.0-android.apk` ya da kutuda bir dosya yöneticisiyle aç. |
| LG webOS 4+ | `FUIPTV-1.0.0-webos.ipk` | Root'lu TV (Homebrew Channel, SSH açık): `tools/deploy.py`. Geliştirici Modu: `ares-install`. |

### İlk açılış

1. Uygulamayı aç, **Xtream** (sunucu, kullanıcı adı, şifre) ya da **M3U** (liste linki) seç.
2. **Canlı TV**, **Filmler** ya da **Diziler**'e gir.
3. İstersen **Ayarlar**'dan tercih ettiğin dili seç; uygun ses ve altyazı kendiliğinden açılır.

### Özellikler

| | |
|---|---|
| **İzle** | Logolu ve afişli canlı TV, film ve dizi. Oynatıcının üstünde kanal listesi. Film ve bölümler kaldığın yerden devam eder. Kopan canlı yayın yeniden bağlanır. |
| **Bul** | Türkçe karakter duyarsız arama. Son izlenenler ve yeni eklenenler. Tarihe, puana, yıla, ada göre sıralama. |
| **Dil** | Ses ve altyazı için tercih edilen dil. MKV/MP4 içindeki altyazılar. Bir filmin Türkçe kopyasını arama. |
| **Altyazı** | Boyut, renk, konum, arka plan, zamanlama. Yanlış kodlanmış Türkçe altyazıları onarır. |
| **Profiller** | Birden fazla sağlayıcı, her birinin kendi geçmişi. Yetişkin içerik varsayılan olarak gizli. |
| **Arayüz** | Türkçe ve İngilizce. |

Afiş, puan ve özet sağlayıcının gönderdiğine bağlıdır; bazı içeriklerde olmayabilir.
Tuşlar için İngilizce bölümdeki [Controls](#controls) tablosuna bak.

### Gizlilik

Sağlayıcı bilgilerin, profillerin ve izleme geçmişin **yalnızca kendi cihazında** kalır. Reklam, analiz, takip ve hesap
yoktur. Uygulama yalnızca senin girdiğin sağlayıcıya ve onun verdiği resim adreslerine bağlanır. Birçok sağlayıcı
şifresiz `http` kullanır; bu durumda kullanıcı adın ve şifren sağlayıcıya şifrelenmeden gider.

Derleme komutları yukarıdaki [Build from source](#build-from-source) bölümündedir.

---

## Legal notice / Yasal uyarı

### English

1. **Player only.** FUİPTV does not provide, host, store, sell, index or link to any channel, film, series or other
   content. It contains no playlists, server addresses or accounts.
2. **Your responsibility.** You choose the provider and what you watch. Use FUİPTV only for content you have the right
   to access, under the copyright and broadcasting laws of your country. Do not use it for unlicensed or pirated streams.
3. **No support for infringement.** The developers do not encourage or assist copyright infringement and give no help in
   finding providers or content.
4. **Copyright complaints.** The project holds no content, so it has nothing to take down. Send complaints about a stream
   to the service that hosts it.
5. **Name and sellers.** No website, shop or person selling IPTV subscriptions, devices or "activation" under the name
   FUİPTV or a similar one is connected to this project. The app is free.
6. **Trademarks.** LG, webOS, Android, Android TV, Google, Windows, Microsoft, Xtream Codes and other names belong to
   their owners. This is an independent project, not affiliated with, sponsored or endorsed by them.
7. **Your device.** Installing developer apps or rooting a TV may void its warranty or damage it. You do so at your own risk.
8. **No warranty.** The software is provided "as is". To the extent the law allows, the authors are not liable for any
   damage or claim arising from its use.

### Türkçe

1. **Yalnızca oynatıcı.** FUİPTV hiçbir kanal, film, dizi ya da başka içerik sağlamaz, barındırmaz, saklamaz, satmaz,
   dizinlemez ve bunlara bağlantı vermez. İçinde liste, sunucu adresi ya da hesap yoktur.
2. **Sorumluluk sende.** Sağlayıcıyı ve izlediğini sen seçersin. FUİPTV'yi yalnızca, bulunduğun ülkenin telif ve yayın
   yasalarına göre erişme hakkın olan içerik için kullan. Lisanssız ya da korsan yayınlar için kullanma.
3. **İhlale destek yok.** Geliştiriciler telif ihlalini teşvik etmez, desteklemez; sağlayıcı ya da içerik bulmaya
   yardım etmez.
4. **Telif şikâyetleri.** Projede içerik bulunmadığı için kaldırılacak bir şey de yoktur. Bir yayınla ilgili şikâyet, onu
   barındıran hizmete yapılmalıdır.
5. **Ad ve satıcılar.** FUİPTV ya da benzeri bir adla IPTV aboneliği, cihaz ya da "aktivasyon" satan hiçbir site, mağaza
   veya kişi bu projeye bağlı değildir. Uygulama ücretsizdir.
6. **Markalar.** LG, webOS, Android, Android TV, Google, Windows, Microsoft, Xtream Codes ve diğer adlar sahiplerine
   aittir. Bu bağımsız bir projedir; onlarla bağlantılı, onlarca desteklenen ya da onaylanan bir ürün değildir.
7. **Cihazın.** Geliştirici uygulaması kurmak ya da TV'yi root'lamak garantiyi bozabilir veya cihaza zarar verebilir.
   Risk sana aittir.
8. **Garanti yok.** Yazılım "olduğu gibi" sunulur. Yasaların izin verdiği ölçüde, kullanımından doğan zarar ya da
   taleplerden geliştiriciler sorumlu değildir.

## Third-party software / Üçüncü taraf yazılımlar

[AndroidX Media3](https://github.com/androidx/media) (Apache-2.0) · [mpv](https://mpv.io) (GPL-2.0+, inside the Windows
package) · Microsoft Edge WebView2 SDK (BSD-3-Clause) · .NET runtime (MIT). Details: [NOTICE](NOTICE).

## License / Lisans

Copyright (C) 2026 FUİPTV contributors. Free software under the [GNU General Public License v3](LICENSE).

If you distribute FUİPTV or anything built from it, share the full source under the same licence and, under an additional
term (GPL section 7(b), see [NOTICE](NOTICE)), keep this line on the About screen and in the README.
FUİPTV'yi ya da ondan türettiğin bir uygulamayı dağıtırsan kaynak kodunu aynı lisansla paylaşmalı ve bu satırı Hakkında
ekranında ve README dosyasında korumalısın:

> Based on FUİPTV, by the FUİPTV contributors.
