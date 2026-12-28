# dsh-tinyasr-voice

**Kostenlose, schnelle und genaue lokale Spracherkennung für [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), auf Basis der [TinyASR-Bibliothek mit 75 Sprachen](https://github.com/dkaraush/tinyasr). Dieses Bundle erkennt Russisch und Englisch; Oberfläche und Dokumentation sind in 8 DSH-Sprachen verfügbar.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#kompatibilität)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | Deutsch | [Português](README.pt.md)

![Vorschau der TinyASR-Spracheingabe: diktierter Text und hervorgehobenes Mikrofon neben Senden im Nachrichtenfeld von DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` ist ein kostenloses Open-Source-Plugin, das dem Nachrichtenfeld von DSH eine Mikrofon-Schaltfläche hinzufügt. Diktieren Sie eine Aufgabe auf Russisch oder Englisch, drücken Sie Stopp, prüfen Sie die bearbeitbare Transkription im Entwurf und senden Sie sie selbst ab. Audio wird auf Ihrem Computer verarbeitet und nie an einen Cloud-Dienst gesendet.

> Community-Plugin. Steht in keiner Verbindung zu DeepSeek oder Telegram Messenger und wird von ihnen nicht unterstützt.

## Warum TinyASR-Spracheingabe?

- **Auf einer leistungsfähigen mehrsprachigen Engine aufgebaut.** Das Upstream-TinyASR umfasst **75 Sprachen und Schriftvarianten** in **38 kompakten INT4-Sprachpaketen** (jeweils ca. 30–38 MiB) mit einer abhängigkeitsfreien Rust/WASM-Laufzeit und wettbewerbsfähiger Genauigkeit. Dieses DSH-Bundle liefert ein Paket — `en-ru-uk` — und stellt derzeit die Erkennung für Russisch und Englisch bereit.
- **Kostenlos und Open Source.** Das Plugin ist unter GPL-3.0-or-later lizenziert. Weder ein Konto noch ein API-Schlüssel, ein Abonnement oder eine Cloud-Gebühr pro Minute sind erforderlich.
- **Schnelle Erkennung direkt auf dem Gerät.** Das Upstream meldet bis zu ~155× Echtzeit auf einem Apple Silicon M5 Pro (4 Threads) und ~65× mit Single-Thread-WebAssembly im Vollkontextmodus. Lokal auf einem Apple M1 Pro gemessen, dauert das Laden der mitgelieferten Modelle etwa 0,4 Sekunden, eine 3,5-Sekunden-Phrase wird danach in etwa 0,7 Sekunden transkribiert und eine 125-Sekunden-Aufnahme in etwa 7,5 Sekunden.
- **Klare, genaue Texte.** TinyASR ergänzt Satzzeichen und Großschreibung durch `tinypar`. Die Upstream-Modellkarte nennt eine Wortfehlerrate (WER) von 5,1 % für FLEURS Russisch, 7,6 % für Common Voice 17 Russisch, 7,8 % für FLEURS Englisch und 13,5 % für Common Voice 17 Englisch. Unsere reproduzierbaren Smoke-Fixtures werden wortgetreu transkribiert.
- **Die Erkennungssprache wählen.** Die Erkennung unterstützt **Russisch und Englisch**, entweder automatisch (`auto`) oder ausdrücklich (`ru` / `en`) in der Plugin-Karte. Das mitgelieferte Modell `en-ru-uk` enthält auch ukrainische Gewichte, doch dieses Plugin bietet für die Erkennung bewusst nur Russisch und Englisch an.
- **Oberfläche und Dokumentation in 8 Sprachen.** Die Plugin-Karte und die UI folgen der Sprachauswahl von DSH und sind in folgenden Sprachen lokalisiert: Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch und Portugiesisch. Verwenden Sie den Sprachumschalter oben, um das entsprechende README zu öffnen.
- **Auf Privatsphäre ausgelegt.** Audio wird lokal auf dem Computer verarbeitet, auf dem DSH ausgeführt wird, und nie in einen Cloud-Dienst hochgeladen.

## TinyASR-Upstream im Vergleich zu diesem Plugin

Der folgende Vergleich basiert auf dem [README des Upstream-TinyASR](https://github.com/dkaraush/tinyasr#readme) und dem Code in diesem Repository. Er macht den Umfang dieses DSH-Bundles ausdrücklich deutlich.

| Fähigkeit | TinyASR-Upstream | Dieses DSH-Plugin |
|---|---|---|
| Spracherkennungssprachen | **75 Sprachen und Schriftvarianten** in 38 INT4-Paketen (jeweils ca. 30–38 MiB) | **Russisch und Englisch** über das mitgelieferte Paket `en-ru-uk`. Die ukrainischen Gewichte sind in diesem Paket vorhanden, werden aber nicht angeboten; die anderen 37 Pakete sind weder mitgeliefert noch werden sie heruntergeladen. |
| Sprachidentifikation | `tinylid`: 78 gesprochene Sprachen, gefiltert durch Silero VAD | `tinylid` wählt zwischen Russisch und Englisch (plus einen Wahrscheinlichkeits-Fallback für kurze Aufnahmen). |
| Erkennungsmodus | Live-Streaming mit Teiltext, Erkennung des Sprechrundendes und einem zweiten Durchlauf im Vollkontext | Nimmt im Browser auf und transkribiert nach Stopp die vollständige Aufnahme im Vollkontext-Durchlauf. Timer und Auto-Stopp: 1, 2, 3, 5 oder 10 Minuten. |
| Ausgabe | Satzzeichen, Großschreibung, Wort-Zeitstempel, Absatzaufteilung | Satzzeichen, Großschreibung und Absatzaufteilung über `tinypar`; Wort-Zeitstempel werden in der DSH-UI nicht angezeigt. |
| Sprachaktivitätserkennung | Eingebautes Silero VAD | Silero VAD wird von TinyASR und `tinylid` verwendet. |
| Geschwindigkeit | Upstream-Benchmarks: ~155× Echtzeit auf Apple M5 Pro (4 Threads), ~65× mit Single-Thread-WASM | Auf Apple M1 Pro gemessen: ~0,4 s Modellladen, ~0,7 s für eine 3,5-Sekunden-Phrase, ~7,5 s für eine 125-Sekunden-Aufnahme. |
| Laufzeit | Rust-Bibliothek mit C-API, nativem Multi-Threading, WebAssembly SIMD und relaxed SIMD | Offizieller Single-Thread-WebAssembly-Build in einem Node.js-Worker; bei der Installation werden weder Python noch Rust noch ein Compiler benötigt. |
| Lizenz und Kosten | GPL-3.0-or-later, kostenlos und Open Source | GPL-3.0-or-later; kein Konto, kein API-Schlüssel, kein Abonnement und keine Cloud-Gebühr pro Minute. |

**Das bedeutet:** TinyASR als Projekt ist mehrsprachig, dieses Bundle enthält derzeit jedoch nur `en-ru-uk` und bietet bewusst nur Russisch und Englisch an. Das Hinzufügen weiterer TinyASR-Sprachpakete ist der natürliche nächste Schritt für dieses Plugin; die Tabelle hält den aktuellen Umfang ausdrücklich fest.

## Kompatibilität

| Komponente | Unterstützt |
|---|---|
| **Spracherkennung** | **Russisch und Englisch** (`auto`, `ru`, `en`); mitgeliefertes TinyASR-Modell `en-ru-uk`. Das Upstream-TinyASR unterstützt 75 Sprachen über zusätzliche Pakete. |
| **Oberfläche und Dokumentation** | **8 DSH-Sprachen:** Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch, Portugiesisch |
| **DeepSeek Harness** | **0.4.0-rc.1** — mit genau dieser Version erstellt und getestet |
| Angegebener Bereich | `engines.dsh: ^0.4.0-rc.1` (DSH prüft ihn bei der Installation) |
| Ältere DSH-Versionen | Nicht unterstützt: Ihnen fehlen der experimentelle Sprachdienst und die Sprach-UI, die dieses Bundle verwendet |
| Zukünftige DSH 0.5+ | Nicht angegeben; das Bundle bindet experimentelle Client-Pakete von 0.4.0-rc.1 ein und benötigt möglicherweise ein Update |
| Node.js | `>=22`; getestet mit Node `24.22.1` |
| Host-Plattformen | macOS (getestet auf Apple Silicon); Node.js-Worker und WebAssembly sind plattformunabhängig |

Die Karte des installierten Plugins zeigt **TinyASR voice input** / **Голосовой ввод TinyASR**. Wenn DSH das Bundle wegen Inkompatibilität ablehnt, umgehen Sie die Prüfung nicht: Die experimentelle Client-API ist versionsempfindlich.

## Installation

Das Repository ist sowohl ein DSH-Bundle als auch ein Plugin-Marktindex (`index.json` im Repository-Stamm).

### Variante A — Installation über die DSH-Registerkarte Discover (empfohlen)

1. Öffnen Sie **Plugins** in der DSH-Seitenleiste.
2. Aktivieren Sie unter **Experimental plugins** die Option **Custom plugin indexes**.
3. Öffnen Sie **Discover → Add index source** und geben Sie Folgendes ein:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH liest `index.json` aus dem Standardzweig.
4. Wählen Sie **TinyASR voice input** und klicken Sie auf **Install**. Die Bestätigung zeigt den angehefteten Git-Commit; bestätigen Sie ihn.

DSH prüft `engines.dsh` vor der Installation. Das Git-Paket enthält die Modelldateien, daher ist kein separater Schritt zum Herunterladen der Modelle erforderlich.

### Variante B — Bundle manuell hinzufügen

Klonen Sie das Repository (oder entpacken Sie das Tarball-Archiv der Version) und wählen Sie dessen Stammverzeichnis unter **Plugins → Add plugin** aus:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

Das Stammverzeichnis ist das Bundle: `cordis.patch.yml`, `lib/`, `models/`, `runtime/` und `locale/` befinden sich alle darin. Python, Rust oder ein Compiler sind nicht erforderlich. Die Installation umfasst etwa 41 MiB, größtenteils die mitgelieferten TinyASR-Modelle.

Das neueste gepackte Archiv ist unter [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) verfügbar. Prüfen Sie es mit der veröffentlichten `SHA256SUMS.txt`.

## Verwendung

1. Klicken Sie auf das **Mikrofon** zwischen Modellauswahl und Senden. Erlauben Sie bei der ersten Verwendung den Mikrofonzugriff in macOS und DSH.
2. Sprechen Sie Russisch oder Englisch. Die gesprochene Sprache wird automatisch von `tinylid` erkannt (mit einem Fallback über die Wahrscheinlichkeit des Rohaudios für sehr kurze Aufnahmen); Aufnahmen kürzer als 1,8 Sekunden werden mit Stille aufgefüllt, damit Ein-Wort-Befehle erkannt werden. Gemischt russisch-englische Rede wird in der vorherrschenden Sprache erkannt.
3. Während der Aufnahme werden eine Wellenform und ein Live-Timer wie `0:05 / 10:00` angezeigt. In den letzten 30 Sekunden wird der Timer zu einer Warnung, **„Automatischer Stopp in 0:30“** / **„Автостоп через 0:30“**, die jede Sekunde aktualisiert wird.
4. Klicken Sie auf die quadratische Schaltfläche **Stoppen Sie und transkribieren Sie**, um vorzeitig zu beenden. Nach 10 Minuten wird die Aufnahme automatisch beendet und transkribiert: Die Transkription bis zum Limit wird in den Entwurf eingefügt, und die Aufnahmezeile behält den Hinweis **„Aufnahmelimit erreicht. Die Transkription bis zum Limit wurde in den Entwurf eingefügt; bitte erneut aufnehmen, um fortzufahren.“** (die russische Übersetzung ist enthalten). Die Grenze ist daher im Voraus sichtbar und niemals stillschweigend.
5. Verwenden Sie das Kreuz oder `Esc`, um abzubrechen und das Audio zu verwerfen. Sie können den eingefügten Text vor dem Senden bearbeiten; DSH sendet ihn nie automatisch. Wenn sich der Entwurf während der Erkennung ändert, bleibt die Transkription erhalten und kann an der Cursorposition eingefügt werden.

Stille oder Geräusche ohne Sprache melden **„Keine Sprache erkannt“**. Die erste Erkennung nach dem Start des Workers lädt die WebAssembly-Laufzeit und die Modelle (etwa 0,4 Sekunden auf einem Apple M1 Pro); danach wird eine 3,5-Sekunden-Phrase in etwa 0,7 Sekunden transkribiert. Eine 125-Sekunden-Aufnahme wurde angenommen und in etwa 7,5 Sekunden vollständig transkribiert.

### Einstellungen

Öffnen Sie **Plugins → TinyASR voice input**, um die Erkennungssprache (`auto`, Russisch oder Englisch), die Aufnahmedauer (`1`, `2`, `3`, `5` oder `10` Minuten), das Eingabegerät mit Live-Pegelvorschau zu wählen und den aktuellen Status des Anbieters zu prüfen. Sprache und Mikrofon werden über die Spracheingabe-Einstellungen von DSH im aktiven Profil gespeichert. Die Dauer wird im aktuellen Browserprofil gespeichert und gilt für die nächste Aufnahme.

Die Standardsprache ist `auto`. Um eine Sprache ohne die UI festzulegen, setzen Sie `language` in der Zeile `speech-to-text` in `cordis.patch.yml` (Werte `auto`, `ru`, `en`) und verbinden Sie die Zeile neu bzw. laden Sie sie neu. Wenn Sie ein Profil-Override hinzufügen, geben Sie die vollständige Konfiguration an; ein Teil-Override ersetzt die gesamte `config` und entfernt erforderliche Felder:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### Aufnahmedauer

Standardmäßig kann eine Aufnahme **10 Minuten** dauern. Wählen Sie **Aufnahmedauer** in der Plugin-Karte: **1, 2, 3, 5 oder 10 Minuten**. Für die normale Nutzung müssen keine Konfigurationsdateien bearbeitet werden. Die Auswahl wird im Browserprofil gespeichert (`localStorage`, Schlüssel `dsh.tinyasr-voice.maxDurationSeconds`), gilt für die nächste Aufnahme und steuert sofort den sichtbaren Timer, die Auto-Stopp-Warnung, die Auto-Stopp-Grenze und die zulässige WAV-Größe.

Betreiber können die maximal verfügbare Dauer ändern, indem sie diese Werte synchron halten:

- `api-speech-to-text.config.maxDurationSeconds` — Limit für Remote und UI-Timer (Standard `600`);
- `tinyasr-voice.config.maxDurationSeconds` — Worker-Limit (Standard `600`);
- `api-speech-to-text.config.maxAudioBytes` — muss mindestens `maxDurationSeconds * 32000 + 44` betragen (Standard `20971520`, 20 MiB).

Timer und Warnung lesen den Remote-Katalog automatisch aus, und der Worker liest sein eigenes konfiguriertes Limit. Wenn die Browsereinstellung das konfigurierte Maximum überschreitet, wird das wirksame Limit auf das Katalogmaximum begrenzt. Längere Aufnahmen bleiben im Speicher von Browser und Host und werden als eine einzige base64-Anfrage übertragen; erhöhen Sie das Hardwarelimit daher mit Vorsicht.

### Aktualisierung

Installieren Sie die neuere Version aus derselben Discover-Quelle oder holen Sie sich das Repository bzw. die Version und ersetzen Sie das lokale Bundle. Der Kompatibilitätsbereich wird erneut geprüft. Zwischengespeicherte Profile werden durch Updates nicht verändert; die Modelle befinden sich im installierten Paket.

## Datenschutz und Sicherheit

- Die Mikrofonaufnahme, das Resampling auf 16 kHz und die WAV-Kodierung finden im DSH-Client statt.
- Die WAV-Aufnahme wird nur an das lokale authentifizierte DSH-Remote und den host-lokalen Anbieter `tinyasr-local` gesendet. Anbieter und Worker (`src/index.js`, `src/worker.js`) stellen keine Netzwerkanfragen.
- Audio wird weder in das DSH-Sitzungsprotokoll noch in eine Datei geschrieben; nur der Text, den Sie zum Senden auswählen, wird Teil der Unterhaltung. Temporäres Audio bleibt im Speicher, und der Worker beendet sich nach fünf Minuten Leerlauf, bei Deaktivierung des Plugins oder sofort, wenn die Erkennung abgebrochen wird.
- Das Plugin führt vertrauenswürdigen Host-Code innerhalb von DSH aus, wie jedes DSH-Bundle. Prüfen Sie den Quellcode in [src/](src/) oder installieren Sie aus dem im Index angehefteten Commit.
- Um eine Sicherheitslücke zu melden, folgen Sie [SECURITY.md](SECURITY.md); hängen Sie keine privaten Audiodaten oder Zugangsdaten an ein öffentliches Issue an.

## Architektur und Repository-Struktur

Die Struktur folgt den DSH-Paketkonventionen: erstellte Runtime-Dateien in `src/`, kompilierte Paketexporte in `lib/`, Tests und Fixtures in `tests/`, lokalisierte Anzeigemetadaten in `locale/` und ein statischer Plugin-Marktindex im Repository-Stamm.

| Pfad | Zweck |
|---|---|
| [`src/index.js`](src/index.js) | Host-Anbieter `tinyasr-local` für `ctx.speechToText`: Anbieterregistrierung, Warteschlange, Abbruch, Freigabe bei Leerlauf, konfigurierte Dauer. |
| [`src/worker.js`](src/worker.js) | Node.js-`worker_threads`-Brücke zur TinyASR-C/WebAssembly-API: Modellladen, `tinylid_detect`/`tinylid_predict`, `tinyasr_file_*`, WAV-Validierung, Stille-Auffüllung. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Modifizierter MIT-Fork des DSH-Clients `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1: Timer, 30-Sekunden-Warnung, Auto-Stopp-Hinweis, Auswahl der Aufnahmedauer (1/2/3/5/10 Min., pro Browserprofil gespeichert), Zeichenketten in acht Sprachen, auf dieses Plugin abgestimmte Einstellungen. |
| [`lib/`](lib/) | Build-Ausgabe von `npm run build`; eingecheckt, damit Git-/npm-Installationen ohne Build-Schritt funktionieren. Die Paketexporte zeigen hierher. |
| [`cordis.patch.yml`](cordis.patch.yml) | Registriert den Anbieter und verbindet die mitgelieferten Hosts `speech-to-text` und `api-speech-to-text` sowie den Client dieses Bundles. Die vorhandene `ui-voice-input`-Zeile wird durch den Client dieses Plugins mit Timer-Unterstützung ersetzt. |
| [`models/`](models/) | Angeheftetes TinyASR-INT4-Paket `en-ru-uk`, Silero VAD, `tinypar`, `tinylid` (gzip-Dateien, SHA-256 verifiziert). |
| [`runtime/`](runtime/) | Unveränderte TinyASR-10-WebAssembly-Builds (relaxed SIMD und SIMD-Fallback). |
| [`locale/*.json`](locale/) | Titel und Beschreibung des Plugin-Managers in allen acht DSH-Sprachen: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Plugin-Vorschaubild (`preview.webp`) und lokalisierte Detaildokumente mit einem Bild, auf die `meta.detail` verweist. |
| [`scripts/build.mjs`](scripts/build.mjs) | Kopiert `src/*` nach `lib/*` und prüft, ob die Client-Modul-ID mit dem Paketnamen übereinstimmt. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Statische Vertragsprüfungen für die Fork-Marker des Clients und die Aktualität des Build-Artefakts. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Prüft die acht Locale-Dateien, die acht README-Übersetzungen, die Sprachumschalter und die Detaildokumente mit einem Bild. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Überprüft die SHA-256 aller Modell- und WASM-Dateien. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI-Diagnose mit demselben `lib/worker.js` wie der Anbieter. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Reproduzierbare Tests mit synthetischen RU/EN-Fixtures (lange und kurze Phrasen), Warteschlange, Freigabe bei Leerlauf und Abbruch. |
| [`index.json`](index.json) | DSH-Plugin-Marktindex Format 1 für Discover; Version an einen Commit und `engines.dsh` gebunden. |
| [`.github/workflows/`](.github/workflows/) | CI bei Pushes/PRs und taggesteuerte Release-Artefakte (`.tgz` + `SHA256SUMS.txt`). |

### Build und Tests

Voraussetzungen: Node.js 22 oder neuer und npm. Zur Laufzeit werden keine Abhängigkeiten benötigt; die Modelle und WASM werden mit dem Paket ausgeliefert.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` führt den Build, die Vertragsprüfungen des Client-Forks, die Lokalisierungs- und Vorschauprüfungen, die Prüfsummenverifikation der Assets und die Provider-Smoke-Tests aus. Zur direkten Diagnose einer Aufnahme:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

Die Eingabe muss eine kanonische 16-kHz-Mono-PCM16-WAV-Datei sein. Die Tests prüfen: automatische Erkennung von Russisch und Englisch; kurze Befehle „Привет!“ und „Hello!“; 125-Sekunden-Audio wird akzeptiert und transkribiert; Warteschlange, Abbruch, Freigabe des Workers bei Leerlauf und Weitergabe des konfigurierten Limits.

## Einschränkungen

- **TinyASR ist ASR, nicht TTS.** Weder das Modell noch `dkaraush/tinyasr` können Text laut vorlesen. DSH verfügt über eine separate Funktion **Read aloud** mit DeepSeek TTS, die nichts mit diesem Plugin zu tun hat.
- **Nicht alle Upstream-Sprachen von TinyASR sind enthalten.** Das Plugin liefert nur `en-ru-uk` und erkennt Russisch und Englisch; das Upstream unterstützt 75 Sprachen über 37 weitere Pakete. Ihre Integration würde das Bündeln oder bedarfsgesteuerte Herunterladen und Verifizieren dieser Pakete sowie eine erweiterte Sprachauswahl erfordern. Live-Streaming mit Teiltext und Wort-Zeitstempel werden in dieser DSH-UI bisher ebenfalls nicht angezeigt.
- Eine einzelne Aufnahme verwendet die in der Plugin-Karte ausgewählte Dauer (**1, 2, 3, 5 oder 10 Minuten; Standard 10**). Beim gewählten Limit wird die aktuelle Aufnahme mit vorheriger Warnung und einem Hinweis nach dem Stopp beendet; um fortzufahren, nehmen Sie ein weiteres Fragment auf, das an der Cursorposition eingefügt wird. Das serverseitige Maximum ist wie oben beschrieben konfigurierbar.
- Wenn Sie aus dem DSH-Fenster wechseln oder den Tab ausblenden, wird eine aktive Aufnahme ohne Meldung abgebrochen. Schließen Sie das Diktat ab, bevor Sie die Anwendung wechseln.
- Timer-, Warnungs-, Hinweis-, Einstellungs- und Plugin-Karten-Zeichenketten sind für alle acht DSH-UI-Sprachen lokalisiert: Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch und Portugiesisch. Dabei handelt es sich um Oberflächensprachen; die Spracherkennung selbst ist nur für Russisch und Englisch verfügbar. Die Host-Fehlerdiagnosen des TinyASR-Anbieters sind auf Russisch verfasst und erscheinen unter dem lokalisierten Fehlerpräfix.
- Das Plugin verwendet experimentelle DSH-0.4.0-rc.1-Pakete und einen kompilierten Client-Fork. Ein DSH-Upgrade erfordert die Aktualisierung des Forks und das erneute Ausführen der Prüfungen; `engines.dsh` verhindert absichtlich eine ungeprüfte Installation auf 0.5+.
- Aktivieren Sie das mitgelieferte Bundle **Voice Input** (`@deepseek-ai/dsh-experimental-voice-input-bundle`) nicht zusammen mit diesem Plugin: Beide registrieren die Zeilen `speech-to-text` und `api-speech-to-text`. Wenn Voice Input aktiviert ist, deaktivieren Sie es zuerst.
- Es wird keine offizielle Unterstützung durch DeepSeek oder Telegram impliziert. TinyASR und seine Modelle sind GPL-3.0-or-later; das Plugin ist ebenfalls GPL-3.0-or-later.

## Lizenz

Das Plugin sowie die TinyASR-Modelle und -Laufzeit werden unter **GPL-3.0-or-later** vertrieben. Siehe [LICENSE](LICENSE) und [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD ist MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). Die Browserhälfte ist ein modifizierter Fork des MIT-lizenzierten Voice-Input-Clients von DSH ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); die Änderungen sind in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt.

Modellquelle: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), Revision `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`. Laufzeitquelle: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), Commit `39021c5372df3d311c9968583c60331e03ab097b`. Genaue Digests stehen in [`models/README.md`](models/README.md) und [`runtime/README.md`](runtime/README.md).

Die Versionsgeschichte finden Sie in [CHANGELOG.md](CHANGELOG.md), den Entwicklungsablauf in [CONTRIBUTING.md](CONTRIBUTING.md) und die private Meldung von Sicherheitslücken in [SECURITY.md](SECURITY.md).
