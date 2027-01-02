# dsh-tinyasr-voice

**Kostenlose, schnelle und genaue lokale Spracherkennung für [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), auf Basis der [TinyASR-Bibliothek mit 75 Sprachen](https://github.com/dkaraush/tinyasr). Wählen Sie vor der Installation in Discover ein Sprachpaket oder fügen Sie weitere Pakete in der Plugin-Karte hinzu; Oberfläche und Dokumentation sind in 8 DSH-Sprachen verfügbar.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.1-alpha.2](https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg)](#kompatibilität)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Français](README.fr.md) | Deutsch | [Português](README.pt.md)

![Vorschau der TinyASR-Spracheingabe: diktierter Text und hervorgehobenes Mikrofon neben Senden im Nachrichtenfeld von DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` ist ein kostenloses Open-Source-Plugin, das dem Nachrichtenfeld von DSH eine Mikrofon-Schaltfläche hinzufügt. **Alle 38 aktuellen TinyASR-Sprachpakete — 75 Sprachen und Schriftvarianten — werden unterstützt.** Wählen Sie vor der Installation eine Sprachpaket-Edition in Discover oder installieren Sie eine beliebige Edition und fügen Sie später in der Plugin-Karte weitere Pakete hinzu. Diktieren Sie in einer installierten Sprache, drücken Sie Stopp, prüfen Sie die bearbeitbare Transkription im Entwurf und senden Sie sie selbst ab.

**Ein vorausgewähltes Paket entfernt niemals Sprachen und deaktiviert sie nicht.** Es entscheidet nur, welches Paket zuerst heruntergeladen wird. Jede Sprache in diesem Paket bleibt verfügbar und in der Plugin-Karte auswählbar. Beispielsweise stellt `en-ru-uk` Russisch und Ukrainisch bereit, während Englisch in einem eigenen Paket `en` liegt; nach dem Zwischenspeichern der Pakete erfordert ein Sprachwechsel keinen zusätzlichen Download. Jede Edition kann auf demselben Weg jedes andere Paket hinzufügen.

> Community-Plugin. Steht in keiner Verbindung zu DeepSeek oder Telegram Messenger und wird von ihnen nicht unterstützt.

## Warum TinyASR-Spracheingabe?

- **75 Sprachen, ein Plugin.** Das Upstream-TinyASR stellt 38 aktuelle INT4-Sprachpakete (jeweils ca. 30–38 MiB) bereit, die 75 Sprachen und Schriftvarianten abdecken. Dieses DSH-Plugin bietet jedes dieser Pakete: Wählen Sie vor der Installation eine Edition oder wechseln Sie die Sprache und laden Sie zusätzliche Pakete in der Plugin-Karte herunter.
- **Kostenlos und Open Source.** Das Plugin ist unter GPL-3.0-or-later lizenziert. Weder ein Konto noch ein API-Schlüssel, ein Abonnement oder eine Cloud-Gebühr pro Minute sind erforderlich.
- **Schnelle Erkennung direkt auf dem Gerät.** Das Upstream meldet bis zu ~155× Echtzeit auf einem Apple Silicon M5 Pro (4 Threads) und ~65× mit Single-Thread-WebAssembly im Vollkontextmodus. Lokal auf einem Apple M1 Pro gemessen, dauert das Laden eines Pakets etwa 0,4 Sekunden, eine 3,5-Sekunden-Phrase wird danach in etwa 0,7 Sekunden transkribiert und eine 125-Sekunden-Aufnahme in etwa 7,5 Sekunden.
- **Klare, genaue Texte.** TinyASR ergänzt Satzzeichen und Großschreibung durch `tinypar`. Die Upstream-Modellkarte nennt eine Wortfehlerrate (WER) von 5,1 % für FLEURS Russisch, 7,6 % für Common Voice 17 Russisch, 5,8 % für FLEURS Englisch und 9,9 % für Common Voice 17 Englisch; der [Upstream-Benchmark](https://dkaraush.github.io/tinyasr/benchmark.html) deckt jedes Sprachpaket ab.
- **Jede unterstützte Sprache wählen.** Die Plugin-Karte listet alle 75 Sprachen und Varianten auf. Wenn Sie eine Sprache wählen, deren Paket noch nicht zwischengespeichert ist, zeigt die Anbieterkarte **Herunterladen und vorbereiten** mit Quellenauswahl (Hugging Face / HF-Mirror), gemessenem Fortschritt und Abbruch an. Pakete werden per SHA-256 verifiziert, zwischengespeichert und wiederverwendet.
- **Oberfläche und Dokumentation in 8 Sprachen.** Die Plugin-Karte und die UI folgen der Sprachauswahl von DSH und sind in folgenden Sprachen lokalisiert: Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch und Portugiesisch. Verwenden Sie den Sprachumschalter oben, um das entsprechende README zu öffnen.
- **Auf Privatsphäre ausgelegt.** Audio wird lokal auf dem Computer verarbeitet, auf dem DSH ausgeführt wird, und nie hochgeladen. Nur Modellpakete werden vor der Erkennung von der angehefteten Hugging-Face-Revision heruntergeladen; danach funktioniert das ausgewählte Paket offline.

## TinyASR-Upstream im Vergleich zu diesem Plugin

Der Vergleich basiert auf dem [README des Upstream-TinyASR](https://github.com/dkaraush/tinyasr#readme) und diesem Repository. Das Upstream speichert 39 `.tzf.gz`-Dateien; sein aktueller Webclient bietet 38 Pakete für 75 Sprachen und Varianten an, und genau diese Gruppe unterstützt dieses Plugin.

| Fähigkeit | TinyASR-Upstream | Dieses DSH-Plugin |
|---|---|---|
| Spracherkennungssprachen | 38 aktuelle Pakete für **75 Sprachen und Schriftvarianten** (39 `.tzf.gz`-Dateien im Repository, darunter das Legacy-Paket `en-fa`, das im aktuellen Webclient nicht aufgeführt ist) | **Alle 38 aktuellen Pakete** über 38 Discover-Editionen und Downloads in der Plugin-Karte. Wählen Sie vor der Installation ein Paket und fügen Sie danach beliebige weitere Pakete hinzu, indem Sie eine Sprache in der Plugin-Karte auswählen. |
| Sprachidentifikation | `tinylid`: 78 gesprochene Sprachen, gefiltert durch Silero VAD | `tinylid` wählt zwischen den Sprachen im aktiven Paket, mit einem Wahrscheinlichkeits-Fallback für das Rohaudio bei sehr kurzen Aufnahmen. |
| Erkennungsmodus | Live-Streaming mit Teiltext, Erkennung des Sprechrundendes und einem zweiten Durchlauf im Vollkontext | Nimmt im Browser auf und transkribiert nach Stopp die vollständige Aufnahme im Vollkontext-Durchlauf. Timer und Auto-Stopp: 1, 2, 3, 5 oder 10 Minuten. |
| Ausgabe | Satzzeichen, Großschreibung, Wort-Zeitstempel, Absatzaufteilung | Satzzeichen, Großschreibung und Absatzaufteilung über `tinypar`; Wort-Zeitstempel werden in der DSH-UI nicht angezeigt. |
| Sprachaktivitätserkennung | Eingebautes Silero VAD | Silero VAD ist mitgeliefert und wird von TinyASR und `tinylid` verwendet. |
| Geschwindigkeit | Upstream-Benchmarks: ~155× Echtzeit auf Apple M5 Pro (4 Threads), ~65× mit Single-Thread-WASM | Auf Apple M1 Pro gemessen: ~0,4 s Paketladen, ~0,7 s für eine 3,5-Sekunden-Phrase, ~7,5 s für eine 125-Sekunden-Aufnahme. |
| Laufzeit | Rust-Bibliothek mit C-API, nativem Multi-Threading, WebAssembly SIMD und relaxed SIMD | Offizieller Single-Thread-WebAssembly-Build in einem Node.js-Worker; bei der Installation werden weder Python noch Rust noch ein Compiler benötigt. |
| Paketbereitstellung | Sprachpakete liegen im Repository / auf Hugging Face | 38 eigenständige Discover-Editionen enthalten den gemeinsamen Plugin-Code und die Assets; das ausgewählte Paket mit `~30–38 MiB` wird bei der Aktivierung oder bei Auswahl in der Plugin-Karte heruntergeladen, per SHA-256 verifiziert und zwischengespeichert. |
| Lizenz und Kosten | Apache-2.0, kostenlos und Open Source | GPL-3.0-or-later; kein Konto, kein API-Schlüssel, kein Abonnement und keine Cloud-Gebühr pro Minute. |

**Verbleibende Unterschiede:** Diese DSH-Integration zeigt das Live-Streaming mit Teiltext, die Ereignisse zum Sprechrundenende und die Wort-Zeitstempel von TinyASR noch nicht an und verwendet die Single-Thread-WebAssembly-Laufzeit statt nativem Multi-Threading. Dabei handelt es sich um UI-/Laufzeitverbesserungen, nicht um fehlende Sprachabdeckung.

## Kompatibilität

| Komponente | Unterstützt |
|---|---|
| **Spracherkennung** | **Alle 38 aktuellen TinyASR-Pakete — 75 Sprachen und Schriftvarianten**; ausgewählte Sprache und automatische Erkennung innerhalb des aktiven Pakets |
| **Oberfläche und Dokumentation** | **8 DSH-Sprachen:** Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch, Portugiesisch |
| **DeepSeek Harness** | **0.4.1-alpha.2** — mit genau dieser Version erstellt und getestet |
| Angegebener Bereich | `engines.dsh: ^0.4.0-rc.1` (DSH prüft ihn bei der Installation) |
| Ältere DSH-Versionen | Nicht unterstützt: Ihnen fehlen der experimentelle Sprachdienst und die Sprach-UI, die dieses Bundle verwendet |
| Zukünftige DSH 0.5+ | Nicht angegeben; das Bundle bindet experimentelle Client-Pakete von 0.4.1-alpha.2 ein und benötigt möglicherweise ein Update |
| Node.js | `>=22`; getestet mit Node `24.22.1` |
| Host-Plattformen | macOS (getestet auf Apple Silicon); Node.js-Worker und WebAssembly sind plattformunabhängig |

Die Karte des installierten Plugins zeigt **TinyASR voice input** / **Голосовой ввод TinyASR**. Wenn DSH das Bundle wegen Inkompatibilität ablehnt, umgehen Sie die Prüfung nicht: Die experimentelle Client-API ist versionsempfindlich.

## Installation

Das Repository ist sowohl das gemeinsame Kernpaket als auch eine Reihe von Sprachpaket-Editionen unter [`packs/`](packs/) und ein DSH-Plugin-Marktindex (`index.json` im Repository-Stamm).

### Variante A — Sprachpaket in Discover wählen (empfohlen)

1. Öffnen Sie **Plugins** in der DSH-Seitenleiste.
2. Aktivieren Sie unter **Experimental plugins** die Option **Custom plugin indexes**.
3. Öffnen Sie **Discover → Add index source** und geben Sie Folgendes ein:

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH liest `index.json` aus dem Standardzweig.
4. Suchen Sie nach **TinyASR**. Discover zeigt **38 Sprachpaket-Editionen**, jede mit ihren Sprachen im Titel, zum Beispiel **TinyASR-Spracheingabe — Englisch** oder **TinyASR-Spracheingabe — Chinesisch**.
5. Wählen Sie die Edition für die benötigten Sprachen und klicken Sie auf **Install**. Die Bestätigung heftet den Commit dieser Edition und das Quellverzeichnis `packs/<pack-id>` an.

Jede Edition ist ein eigenständiges Paket mit dem gemeinsamen Plugin-Code und den Assets sowie einem vorausgewählten Paket. Nach der Aktivierung wird das gewählte Paket automatisch von der angehefteten Hugging-Face-Revision (oder HF-Mirror) heruntergeladen, gegen seine SHA-256-Prüfsumme geprüft und zwischengespeichert. Fortschritt und Abbruch werden in der Plugin-Karte angezeigt. Ein manueller Download ist nicht erforderlich.

**Installieren Sie eine Edition.** Zusätzliche Sprachpakete werden innerhalb der Karte dieses installierten Plugins hinzugefügt, sodass keine weitere Edition daneben installiert werden muss.

### Variante B — Core-Bundle manuell hinzufügen

Klonen Sie das Repository (oder entpacken Sie das Release-Archiv) und wählen Sie dessen Stammverzeichnis unter **Plugins → Add plugin** aus:

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

Das Stammpaket installiert den gemeinsamen Core und verwendet standardmäßig das Paket `en-ru-uk`, das bei der Aktivierung automatisch heruntergeladen wird. Die Core-Installation umfasst etwa 8 MiB; das ausgewählte Sprachpaket (~30–38 MiB) wird nach der Aktivierung heruntergeladen und außerhalb des Pakets zwischengespeichert. Um aus einem lokalen Klon mit einem anderen Paket zu beginnen, fügen Sie stattdessen das entsprechende Verzeichnis unter [`packs/`](packs/) hinzu. Englisch wird über das eigene Paket `en` bereitgestellt.

Das neueste gepackte Core-Archiv ist unter [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases) verfügbar. Prüfen Sie es mit der veröffentlichten `SHA256SUMS.txt`.

## Verwendung

1. Klicken Sie auf das **Mikrofon** zwischen Modellauswahl und Senden. Erlauben Sie bei der ersten Verwendung den Mikrofonzugriff in macOS und DSH. Wenn das ausgewählte Paket noch heruntergeladen wird, zeigt die Plugin-Karte den Fortschritt an, und das Mikrofon wird verfügbar, sobald das Paket bereit ist.
2. Wählen Sie die **Erkennungssprache** in der Plugin-Karte. Alle 75 TinyASR-Sprachen und Schriftvarianten werden aufgeführt; lassen Sie `auto` stehen, um die Sprache innerhalb des aktiven Pakets zu erkennen, oder wählen Sie eine bestimmte Sprache, um dieses Paket direkt zu verwenden.
3. Wenn das Paket der ausgewählten Sprache noch nicht zwischengespeichert ist, öffnen Sie die Plugin-Karte und klicken Sie auf **Herunterladen und vorbereiten** in der TinyASR-Anbieterkarte. Sie können Hugging Face, HF-Mirror oder die automatische Quellenauswahl wählen; Fortschritt, Wiederholung und Abbruch werden über die Vorbereitungssteuerung der Spracheingabe von DSH verwaltet.
4. Sprechen Sie. Aufnahmen kürzer als 1,8 Sekunden werden mit Stille aufgefüllt, damit Ein-Wort-Befehle erkannt werden; gemischtsprachige Rede wird im Rahmen der Möglichkeiten des aktiven Pakets verarbeitet.
5. Während der Aufnahme werden eine Wellenform und ein Live-Timer wie `0:05 / 10:00` angezeigt. In den letzten 30 Sekunden wird der Timer zu einer Warnung, **„Automatischer Stopp in 0:30“** / **„Автостоп через 0:30“**, die jede Sekunde aktualisiert wird.
6. Klicken Sie auf die quadratische Schaltfläche **Stoppen Sie und transkribieren Sie**, um vorzeitig zu beenden. Beim gewählten Limit wird die Aufnahme automatisch beendet und transkribiert: Die Transkription bis zum Limit wird in den Entwurf eingefügt, und die Aufnahmezeile behält einen Hinweis auf das erreichte Limit. Die Grenze ist im Voraus sichtbar und niemals stillschweigend.
7. Verwenden Sie das Kreuz oder `Esc`, um abzubrechen und das Audio zu verwerfen. Sie können den eingefügten Text vor dem Senden bearbeiten; DSH sendet ihn nie automatisch. Wenn sich der Entwurf während der Erkennung ändert, bleibt die Transkription erhalten und kann an der Cursorposition eingefügt werden.

Die erste Erkennung nach dem Start eines Pakets lädt die WebAssembly-Laufzeit und dieses Paket (etwa 0,4 Sekunden auf einem Apple M1 Pro); danach wird eine 3,5-Sekunden-Phrase in etwa 0,7 Sekunden transkribiert. Eine 125-Sekunden-Aufnahme wurde angenommen und in etwa 7,5 Sekunden vollständig transkribiert. Ein deutsches Paket (`fr-de`) wurde bei Bedarf heruntergeladen und erkannte deutsche Sprache sowohl ausdrücklich als auch automatisch.

### Einstellungen

Öffnen Sie **Plugins → TinyASR voice input**, um die Erkennungssprache (alle 75 Sprachen und Varianten plus `auto`), die Aufnahmedauer (`1`, `2`, `3`, `5` oder `10` Minuten) und das Eingabegerät mit Live-Pegelvorschau zu wählen und den Download- und Bereitschaftsstatus des Anbieters zu prüfen. Sprache und Mikrofon werden über die Spracheingabe-Einstellungen von DSH im aktiven Profil gespeichert. Die Dauer wird im aktuellen Browserprofil gespeichert und gilt für die nächste Aufnahme.

Die Standardsprache ist `auto`. Um eine Sprache ohne die UI festzulegen, setzen Sie `language` in der Zeile `speech-to-text` in `cordis.patch.yml` (ein beliebiger unterstützter Sprachcode oder `auto`) und verbinden Sie die Zeile neu bzw. laden Sie sie neu. Wenn Sie ein Profil-Override hinzufügen, geben Sie die vollständige Konfiguration an; ein Teil-Override ersetzt die gesamte `config` und entfernt erforderliche Felder:

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: de
```

### Sprachpaket-Cache

Die Paketmetadaten sind in [`packs.json`](packs.json) angeheftet: 38 aktuelle Pakete von `TelegramMessenger/TinyASR`, Revision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`, mit exakten Bytegrößen und SHA-256-Digests. Ein Paket wird erst geschrieben, wenn der vollständige Download sowohl in der Größe als auch bei SHA-256 übereinstimmt.

Zwischengespeicherte Pakete liegen unter `$DSH_HOME/cache/tinyasr-voice/packs` (normalerweise `~/.dsh/cache/tinyasr-voice/packs`) und werden von allen installierten TinyASR-Editionen gemeinsam genutzt. Um ein Paket hinzuzufügen, wählen Sie eine seiner Sprachen in der Plugin-Karte; nach dem Herunterladen sind alle Sprachen dieses Pakets ohne einen weiteren Download verfügbar. Die Anbieterkonfiguration `modelOrigins` kann die Download-Quellen einschränken oder erweitern; standardmäßig werden sowohl `https://huggingface.co` als auch `https://hf-mirror.com` akzeptiert.

### Aufnahmedauer

Standardmäßig kann eine Aufnahme **10 Minuten** dauern. Wählen Sie **Aufnahmedauer** in der Plugin-Karte: **1, 2, 3, 5 oder 10 Minuten**. Für die normale Nutzung müssen keine Konfigurationsdateien bearbeitet werden. Die Auswahl wird im Browserprofil gespeichert (`localStorage`, Schlüssel `dsh.tinyasr-voice.maxDurationSeconds`), gilt für die nächste Aufnahme und steuert sofort den sichtbaren Timer, die Auto-Stopp-Warnung, die Auto-Stopp-Grenze und die zulässige WAV-Größe.

Betreiber können die maximal verfügbare Dauer ändern, indem sie diese Werte synchron halten:

- `api-speech-to-text.config.maxDurationSeconds` — Limit für Remote und UI-Timer (Standard `600`);
- `tinyasr-voice.config.maxDurationSeconds` — Worker-Limit (Standard `600`);
- `api-speech-to-text.config.maxAudioBytes` — muss mindestens `maxDurationSeconds * 32000 + 44` betragen (Standard `20971520`, 20 MiB).

Timer und Warnung lesen den Remote-Katalog automatisch aus, und der Worker liest sein eigenes konfiguriertes Limit. Wenn die Browsereinstellung das konfigurierte Maximum überschreitet, wird das wirksame Limit auf das Katalogmaximum begrenzt. Längere Aufnahmen bleiben im Speicher von Browser und Host und werden als eine einzige base64-Anfrage übertragen; erhöhen Sie das Hardwarelimit daher mit Vorsicht.

### Aktualisierung

Installieren Sie die neuere Version aus derselben Discover-Quelle oder holen Sie sich das Repository bzw. die Version und ersetzen Sie das lokale Bundle. Der Kompatibilitätsbereich wird erneut geprüft. Zwischengespeicherte Sprachpakete werden versionsübergreifend gemeinsam genutzt und durch Updates nicht entfernt; der gemeinsame Plugin-Code befindet sich im installierten Paket.

## Datenschutz und Sicherheit

- Die Mikrofonaufnahme, das Resampling auf 16 kHz und die WAV-Kodierung finden im DSH-Client statt.
- Die WAV-Aufnahme wird nur an das lokale authentifizierte DSH-Remote und den host-lokalen Anbieter `tinyasr-local` gesendet. Der Erkennungscode stellt keine Netzwerkanfragen.
- Der einzige Netzwerkzugriff ist der bedarfsgesteuerte Download von Sprachpaketen von den konfigurierten Hugging-Face-Quellen. Kein Sprachmodell wird heruntergeladen, bis eine Edition aktiviert oder ein Sprachpaket in der Plugin-Karte vorbereitet wird; nach dem Zwischenspeichern eines Pakets funktioniert die Erkennung offline. Audio wird niemals irgendwohin gesendet.
- Audio wird weder in das DSH-Sitzungsprotokoll noch in eine Datei geschrieben; nur der Text, den Sie zum Senden auswählen, wird Teil der Unterhaltung. Temporäres Audio bleibt im Speicher, und der Worker beendet sich nach fünf Minuten Leerlauf, bei Deaktivierung des Plugins oder sofort, wenn die Erkennung abgebrochen wird.
- Das Plugin führt vertrauenswürdigen Host-Code innerhalb von DSH aus, wie jedes DSH-Bundle. Prüfen Sie den Quellcode in [src/](src/) oder installieren Sie aus dem im Index angehefteten Commit.
- Um eine Sicherheitslücke zu melden, folgen Sie [SECURITY.md](SECURITY.md); hängen Sie keine privaten Audiodaten oder Zugangsdaten an ein öffentliches Issue an.

## Architektur und Repository-Struktur

Die Struktur folgt den DSH-Paketkonventionen: erstellte Runtime-Dateien in `src/`, kompilierte Paketexporte in `lib/`, Tests und Fixtures in `tests/`, lokalisierte Anzeigemetadaten in `locale/`, generierte Sprachpaket-Editionen in `packs/` und ein statischer Plugin-Marktindex im Repository-Stamm.

| Pfad | Zweck |
|---|---|
| [`src/index.js`](src/index.js) | Host-Anbieter `tinyasr-local` für `ctx.speechToText`: paketbewusster Worker-Lebenszyklus, Warteschlange, Abbruch, Vorbereitungs-/Downloadstatus, Freigabe bei Leerlauf und konfigurierte Dauer. |
| [`src/packs.js`](src/packs.js) | Validierung des angehefteten Paketkatalogs, Prüfungen des persistenten Caches, HTTP-Download mit Fortschritt, Quellen-Fallback, Größen- und SHA-256-Verifizierung. |
| [`src/worker.js`](src/worker.js) | Node.js-`worker_threads`-Brücke zur TinyASR-C/WebAssembly-API für das ausgewählte Paket: Modellladen, `tinylid` innerhalb des Pakets, `tinyasr_file_*`, WAV-Validierung, Stille-Auffüllung. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Modifizierter MIT-Fork des DSH-Clients `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.1-alpha.2: Timer, 30-Sekunden-Warnung, Auto-Stopp-Hinweis, Auswahl der Aufnahmedauer, menschenlesbare Namen für alle 75 Sprachen, Zeichenketten in acht Sprachen, auf dieses Plugin abgestimmte Einstellungen. |
| [`lib/`](lib/) | Build-Ausgabe von `npm run build`; eingecheckt, damit Git-/npm-Installationen ohne Build-Schritt funktionieren. Die Paketexporte zeigen hierher. |
| [`cordis.patch.yml`](cordis.patch.yml) | Root-/Core-Registrierung: Anbieterkonfiguration `defaultPack: en-ru-uk`, `autoDownload: true`, die mitgelieferten Hosts `speech-to-text` und `api-speech-to-text` und die gemeinsame Client-Zeile. |
| [`packs.json`](packs.json) | Angehefteter Katalog der 38 aktuellen Upstream-Sprachpakete: IDs, Dateien, Sprachcodes, Größen, SHA-256-Digests, Hugging-Face-Revision und Quellen. |
| [`packs/<id>/`](packs/) | 38 generierte eigenständige Discover-Editionen. Jede enthält den gemeinsamen Plugin-Code und die Assets sowie lokalisierte Metadaten, Vorschau, Icon und einen Patch, der `defaultPack` für den automatischen Download auswählt. |
| [`models/`](models/) | Gemeinsame TinyASR-Assets im Core-Bundle: Silero VAD, `tinypar` und `tinylid` (gzip, SHA-256 verifiziert). Sprachpakete werden nicht in Git gespeichert. |
| [`runtime/`](runtime/) | Unveränderte TinyASR-10-WebAssembly-Builds (relaxed SIMD und SIMD-Fallback). |
| [`locale/*.json`](locale/) | Titel und Beschreibung des Plugin-Managers in allen acht DSH-Sprachen: `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Plugin-Vorschaubild (`preview.webp`) und lokalisierte Detaildokumente mit einem Bild, auf die `meta.detail` verweist. |
| [`scripts/build.mjs`](scripts/build.mjs) | Kopiert `src/*.js` nach `lib/*.js` und prüft die Identität des Clients. |
| [`scripts/build-variants.mjs`](scripts/build-variants.mjs) | Generiert alle 38 Editionen `packs/<id>/` aus `packs.json` neu. |
| [`scripts/build-index.mjs`](scripts/build-index.mjs) | Erstellt die Discover-`index.json` aus den generierten Editionen und einem angehefteten Commit. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Statische Vertragsprüfungen für die Fork-Marker des Clients und die Aktualität des Build-Artefakts. |
| [`scripts/check-packs.mjs`](scripts/check-packs.mjs) | Validiert den Katalog der 38 Pakete, die generierten Editionen, die gemeinsamen Core-Assets und den Index mit 38 Einträgen. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Prüft die acht Locale-Dateien, die acht README-Übersetzungen, die Sprachumschalter und die Detaildokumente mit einem Bild. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Überprüft die SHA-256 der gemeinsamen Modell- und WASM-Dateien. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | CLI-Diagnose mit demselben `lib/worker.js` und Paket-Cache wie der Anbieter. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Reproduzierbare RU/EN-Tests, Paketrouting/Zustand „nicht vorbereitet“, Warteschlange, Freigabe bei Leerlauf und Abbruch. |
| [`tests/pack-download-smoke.mjs`](tests/pack-download-smoke.mjs) | Lokale HTTP-Tests für Fortschritt, Quellen-Fallback, SHA-256-Ablehnung und Cache-Wiederverwendung. |
| [`index.json`](index.json) | DSH-Plugin-Marktindex Format 1 für Discover: 38 Sprachpaket-Editionen, an einen Commit und `engines.dsh` gebunden. |
| [`.github/workflows/`](.github/workflows/) | CI bei Pushes/PRs und taggesteuerte Release-Artefakte (`.tgz` + `SHA256SUMS.txt`). |

### Build und Tests

Voraussetzungen: Node.js 22 oder neuer und npm. Der gemeinsame Core hat keine npm-Laufzeitabhängigkeiten. Die Testsuite benötigt die Pakete `en-ru-uk` und `en`; sie verwendet zwischengespeicherte Kopien, falls vorhanden, oder lädt sie von der angehefteten Revision herunter.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` führt den Build, die Vertragsprüfungen des Client-Forks, die Lokalisierungs- und Vorschauprüfungen, die Katalog- und Editionsprüfungen der Pakete, die Prüfsummenverifikation der gemeinsamen Assets, die Provider-Smoke-Tests und die Paket-Downloadtests aus. Zur direkten Diagnose einer Aufnahme:

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto en-ru-uk
node scripts/transcribe.mjs /absolute/path/recording.wav de fr-de
```

Die Eingabe muss eine kanonische 16-kHz-Mono-PCM16-WAV-Datei sein. Die Tests prüfen: automatische RU/EN-Erkennung; kurze Befehle „Привет!“ und „Hello!“; Paketrouting und Zustand „nicht vorbereitet“; Warteschlange, Abbruch, Freigabe des Workers bei Leerlauf; Fortschritt beim Paketdownload, Quellen-Fallback, SHA-256-Ablehnung und Cache-Wiederverwendung. Eine manuelle Integrationsprüfung auf einem Apple M1 Pro lud außerdem das Paket `fr-de` herunter, wechselte den Worker zwischen `en-ru-uk` und `fr-de` und erkannte deutsche Sprache in etwa 0,6 Sekunden.

Betreuer generieren die Discover-Editionen und den Index neu, wenn sie Pakete hinzufügen oder eine Version veröffentlichen:

```bash
npm run build:variants
git add packs && git commit -m "chore: regenerate pack editions"
npm run build:index -- --commit "$(git rev-parse HEAD)"
git add index.json && git commit -m "chore: publish pack index"
```

## Einschränkungen

- **TinyASR ist ASR, nicht TTS.** Weder das Modell noch `dkaraush/tinyasr` können Text laut vorlesen. DSH verfügt über eine separate Funktion **Read aloud** mit DeepSeek TTS, die nichts mit diesem Plugin zu tun hat.
- **Eine Discover-Edition pro Installation.** Installieren Sie eine Sprachpaket-Edition; fügen Sie weitere Pakete in deren Plugin-Karte hinzu, statt eine zweite Edition zu installieren. Alle 38 aktuellen Upstream-Pakete sind verfügbar. Die 39. Legacy-Datei `en-fa.tzf.gz` des Repositorys wird vom aktuellen Webclient des Upstreams nicht aufgeführt und hier nicht angeboten.
- **Die erste Verwendung eines neuen Pakets erfordert einen Download.** Der gemeinsame Core ist klein; jedes Paket umfasst ~30–38 MiB und wird bei der Aktivierung oder bei Auswahl in der Karte heruntergeladen. Bis das Paket zwischengespeichert ist, ist eine Netzwerkverbindung zu Hugging Face oder HF-Mirror erforderlich; zwischengespeicherte Pakete funktionieren offline. Alle Downloads sind an eine Revision gebunden und werden nach Größe und SHA-256 verifiziert.
- Eine einzelne Aufnahme verwendet die in der Plugin-Karte ausgewählte Dauer (**1, 2, 3, 5 oder 10 Minuten; Standard 10**). Beim gewählten Limit wird die aktuelle Aufnahme mit vorheriger Warnung und einem Hinweis nach dem Stopp beendet; um fortzufahren, nehmen Sie ein weiteres Fragment auf, das an der Cursorposition eingefügt wird. Das serverseitige Maximum ist wie oben beschrieben konfigurierbar.
- Wenn Sie aus dem DSH-Fenster wechseln oder den Tab ausblenden, wird eine aktive Aufnahme ohne Meldung abgebrochen. Schließen Sie das Diktat ab, bevor Sie die Anwendung wechseln.
- Live-Streaming mit Teiltext, Auto-Stopp am Ende der Sprechrunde und Wort-Zeitstempel aus dem Upstream-TinyASR werden in dieser DSH-UI noch nicht angezeigt. Die Aufnahme wird manuell oder nach der ausgewählten Dauer beendet.
- Timer-, Warnungs-, Hinweis-, Einstellungs- und Plugin-Karten-Zeichenketten sind für alle acht DSH-UI-Sprachen lokalisiert: Englisch, Russisch, vereinfachtes Chinesisch, Japanisch, Spanisch, Französisch, Deutsch und Portugiesisch. Die Host-Fehlerdiagnosen des TinyASR-Anbieters sind auf Russisch verfasst und erscheinen unter dem lokalisierten Fehlerpräfix.
- Das Plugin verwendet experimentelle DSH-0.4.1-alpha.2-Pakete und einen kompilierten Client-Fork. Ein DSH-Upgrade erfordert die Aktualisierung des Forks und das erneute Ausführen der Prüfungen; `engines.dsh` verhindert absichtlich eine ungeprüfte Installation auf 0.5+.
- Aktivieren Sie das mitgelieferte Bundle **Voice Input** (`@deepseek-ai/dsh-experimental-voice-input-bundle`) nicht zusammen mit diesem Plugin: Beide registrieren die Zeilen `speech-to-text` und `api-speech-to-text`. Wenn Voice Input aktiviert ist, deaktivieren Sie es zuerst.
- Es wird keine offizielle Unterstützung durch DeepSeek oder Telegram impliziert. TinyASR und seine Modelle stehen unter Apache-2.0; das Plugin steht unter GPL-3.0-or-later.

## Lizenz

Das Plugin wird unter **GPL-3.0-or-later** vertrieben. TinyASR sowie seine Modelle und Laufzeit stehen unter **Apache-2.0**. Siehe [LICENSE](LICENSE) und [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD ist MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). Die Browserhälfte ist ein modifizierter Fork des MIT-lizenzierten Voice-Input-Clients von DSH ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)); die Änderungen sind in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt.

Modellquelle: [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), Revision `cff162d1ec1a8cd3bd18ad1ac893c5718f9a4f98`. Laufzeitquelle: [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), Commit `8fe38ebb62eb4a3e20956a19eebe41331d333bcf`. Paket-Digests stehen in [`packs.json`](packs.json); Digests gemeinsamer Assets stehen in [`models/README.md`](models/README.md) und [`runtime/README.md`](runtime/README.md).

Die Versionsgeschichte finden Sie in [CHANGELOG.md](CHANGELOG.md), den Entwicklungsablauf in [CONTRIBUTING.md](CONTRIBUTING.md) und die private Meldung von Sicherheitslücken in [SECURITY.md](SECURITY.md).
