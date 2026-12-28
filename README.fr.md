# dsh-tinyasr-voice

**Reconnaissance vocale locale gratuite, rapide et précise pour [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), propulsée par la [bibliothèque TinyASR de 75 langues](https://github.com/dkaraush/tinyasr). Ce bundle reconnaît le russe et l’anglais ; l’interface et la documentation sont disponibles dans les 8 langues de DSH.**

[![CI](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoz/dsh-tinyasr-voice/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/rumoz/dsh-tinyasr-voice)](https://github.com/rumoz/dsh-tinyasr-voice/releases)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or-later-blue.svg)](LICENSE)
[![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-6f7cf6.svg)](#compatibilité)

[English](README.md) | [Русский](README.ru.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [Español](README.es.md) | Français | [Deutsch](README.de.md) | [Português](README.pt.md)

![Aperçu de Saisie vocale TinyASR : texte dicté et micro mis en évidence à côté d’Envoyer dans le champ de message de DeepSeek Harness](docs/preview.webp)

`dsh-tinyasr-voice` est un plugin gratuit et open source qui ajoute un bouton micro au champ de rédaction des messages de DSH. Dictez une tâche en russe ou en anglais, appuyez sur Arrêter, relisez la transcription modifiable dans le brouillon et envoyez-la vous-même. L’audio est traité sur votre ordinateur et n’est jamais envoyé à un service cloud.

> Plugin communautaire. Sans affiliation ni approbation de DeepSeek ou de Telegram Messenger.

## Pourquoi TinyASR voice input ?

- **Fondé sur un moteur multilingue sérieux.** TinyASR en amont couvre **75 langues et variantes d’écriture** réparties dans **38 packs INT4 compacts** (~30–38 Mio chacun), avec un runtime Rust/WASM sans dépendances et une précision compétitive. Ce bundle DSH n’intègre qu’un seul pack — `en-ru-uk` — et expose aujourd’hui la reconnaissance du russe et de l’anglais.
- **Gratuit et open source.** Le plugin est sous licence GPL-3.0-or-later. Aucun compte, clé API, abonnement ou frais cloud à la minute n’est requis.
- **Reconnaissance rapide sur l’appareil.** Les mesures en amont rapportent jusqu’à ~155× le temps réel sur Apple Silicon M5 Pro (4 threads) et ~65× avec WebAssembly mono-thread en mode contexte complet. Mesurés localement sur un Apple M1 Pro, le chargement des modèles intégrés prend environ 0,4 seconde, une phrase de 3,5 secondes est ensuite transcrite en environ 0,7 seconde, et un enregistrement de 125 secondes en environ 7,5 secondes.
- **Un texte clair et précis.** TinyASR ajoute la ponctuation et les majuscules grâce à `tinypar`. La fiche du modèle en amont indique un WER de 5,1 % sur FLEURS russe, 7,6 % sur Common Voice 17 russe, 7,8 % sur FLEURS anglais et 13,5 % sur Common Voice 17 anglais. Nos fixtures de fumée reproductibles sont transcrites avec la formulation exacte.
- **Choisissez la langue de reconnaissance.** La reconnaissance prend en charge **le russe et l’anglais**, soit automatiquement (`auto`), soit explicitement (`ru` / `en`) dans la fiche du plugin. Le modèle `en-ru-uk` intégré contient aussi des poids pour l’ukrainien, mais ce plugin n’expose volontairement que le russe et l’anglais pour la reconnaissance.
- **Interface et documentation en 8 langues.** La fiche du plugin et l’interface suivent la sélection de langue de DSH et sont localisées en anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais. Utilisez le sélecteur de langue ci-dessus pour ouvrir le README correspondant.
- **Privé par conception.** L’audio est traité localement sur la machine qui exécute DSH et n’est jamais téléversé vers un service cloud.

## TinyASR en amont face à ce plugin

La comparaison ci-dessous s’appuie sur le [README de TinyASR en amont](https://github.com/dkaraush/tinyasr#readme) et sur le code de ce dépôt. Elle rend explicite la portée de ce bundle DSH.

| Capacité | TinyASR en amont | Ce plugin DSH |
|---|---|---|
| Langues de reconnaissance vocale | **75 langues et variantes d’écriture** dans 38 packs INT4 (~30–38 Mio chacun) | **Russe et anglais** via le pack `en-ru-uk` intégré. Les poids pour l’ukrainien sont présents dans ce pack mais ne sont pas exposés ; les 37 autres packs ne sont ni intégrés ni téléchargés. |
| Identification de la langue | `tinylid` : 78 langues parlées, filtrées par Silero VAD | `tinylid` choisit entre le russe et l’anglais (avec un repli par probabilité pour les clips courts). |
| Mode de reconnaissance | Streaming en direct avec texte partiel, détection de fin de tour et une seconde passe en contexte complet | Enregistre dans le navigateur, puis transcrit l’enregistrement complet après Arrêter avec la passe en contexte complet. Minuteur et arrêt automatique : 1, 2, 3, 5 ou 10 minutes. |
| Sortie | Ponctuation, majuscules, horodatages par mot, découpage en paragraphes | Ponctuation, majuscules et découpage en paragraphes via `tinypar` ; les horodatages par mot ne sont pas affichés dans l’interface DSH. |
| Détection d’activité vocale | Silero VAD intégré | Silero VAD est utilisé par TinyASR et `tinylid`. |
| Vitesse | Benchmarks en amont : ~155× le temps réel sur Apple M5 Pro (4 threads), ~65× avec WASM mono-thread | Mesuré sur Apple M1 Pro : ~0,4 s de chargement des modèles, ~0,7 s pour une phrase de 3,5 secondes, ~7,5 s pour un enregistrement de 125 secondes. |
| Runtime | Bibliothèque Rust avec API C, multithreading natif, WebAssembly SIMD et SIMD relaxed | Build WebAssembly officiel mono-thread dans un worker Node.js ; aucun Python, Rust ou compilateur n’est nécessaire au moment de l’installation. |
| Licence et coût | GPL-3.0-or-later, gratuit et open source | GPL-3.0-or-later ; aucun compte, clé API, abonnement ou frais cloud à la minute. |

**Ce que cela signifie :** TinyASR en tant que projet est multilingue, mais ce bundle n’inclut actuellement que `en-ru-uk` et n’expose délibérément que le russe et l’anglais. Ajouter d’autres packs de langues TinyASR est la prochaine étape naturelle pour ce plugin ; le tableau rend explicite la portée actuelle.

## Compatibilité

| Composant | Prise en charge |
|---|---|
| **Reconnaissance vocale** | **Russe et anglais** (`auto`, `ru`, `en`) ; modèle TinyASR `en-ru-uk` intégré. TinyASR en amont prend en charge 75 langues grâce à des packs supplémentaires. |
| **Interface et documentation** | **8 langues DSH :** anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais |
| **DeepSeek Harness** | **0.4.0-rc.1** — compilé et testé sur cette version exacte |
| Plage déclarée | `engines.dsh: ^0.4.0-rc.1` (DSH la vérifie à l’installation) |
| Anciennes versions de DSH | Non prises en charge : elles ne disposent pas du service vocal expérimental ni de l’interface vocale utilisés par ce bundle |
| Futures versions de DSH 0.5+ | Non déclarées ; le bundle s’appuie sur des paquets client expérimentaux 0.4.0-rc.1 et pourrait nécessiter une mise à jour |
| Node.js | `>=22` ; testé sur Node `24.22.1` |
| Plateformes de l’hôte | macOS (testé sur Apple Silicon) ; le worker Node.js et WebAssembly sont indépendants de la plateforme |

La fiche du plugin installé affiche **TinyASR voice input** / **Голосовой ввод TinyASR**. Si DSH rejette le bundle pour incompatibilité, ne contournez pas la vérification : l’API client expérimentale est sensible aux versions.

## Installation

Le dépôt est à la fois un bundle DSH et un index de marché de plugins (`index.json` à la racine du dépôt).

### Option A — Installer depuis l’onglet Discover de DSH (recommandée)

1. Ouvrez **Plugins** dans la barre latérale de DSH.
2. Sous **Experimental plugins**, activez **Custom plugin indexes**.
3. Ouvrez **Discover → Add index source** et saisissez :

   ```text
   git+https://github.com/rumoz/dsh-tinyasr-voice.git
   ```

   DSH lit `index.json` depuis la branche par défaut.
4. Sélectionnez **TinyASR voice input** et cliquez sur **Install**. La confirmation affiche le commit Git épinglé ; confirmez-le.

DSH vérifie `engines.dsh` avant l’installation. Le paquet Git inclut les fichiers de modèle, il n’y a donc aucune étape distincte de téléchargement des modèles.

### Option B — Ajouter le bundle manuellement

Clonez le dépôt (ou extrayez l’archive de la version) et sélectionnez son répertoire racine dans **Plugins → Add plugin** :

```bash
git clone https://github.com/rumoz/dsh-tinyasr-voice.git
```

Le répertoire racine est le bundle : `cordis.patch.yml`, `lib/`, `models/`, `runtime/` et `locale/` s’y trouvent tous. Aucun Python, Rust ou compilateur n’est requis. L’installation pèse environ 41 Mio, principalement les modèles TinyASR intégrés.

La dernière archive packagée est jointe aux [GitHub Releases](https://github.com/rumoz/dsh-tinyasr-voice/releases). Vérifiez-la à l’aide du `SHA256SUMS.txt` publié.

## Utilisation

1. Cliquez sur le **micro** situé entre le sélecteur de modèle et le bouton Envoyer. À la première utilisation, autorisez l’accès au microphone dans macOS et dans DSH.
2. Parlez en russe ou en anglais. La langue parlée est détectée automatiquement par `tinylid` (avec un repli par probabilité sur l’audio brut pour les clips très courts) ; les clips de moins de 1,8 seconde sont complétés par du silence afin de reconnaître les commandes d’un seul mot. La parole mêlant russe et anglais est reconnue dans la langue dominante.
3. Pendant l’enregistrement, une forme d’onde et un minuteur en direct tel que `0:05 / 10:00` sont affichés. Durant les 30 dernières secondes, le minuteur devient un avertissement, **« Arrêt automatique dans 0:30 »** / **« Auto-stop in 0:30 »**, actualisé chaque seconde.
4. Cliquez sur le bouton carré **Arrêtez et transcrivez** pour terminer plus tôt. À la limite de 10 minutes, l’enregistrement s’arrête automatiquement et est transcrit : la transcription jusqu’à la limite est insérée dans le brouillon et la ligne d’enregistrement conserve l’avis **« Limite d’enregistrement atteinte. La transcription jusqu’à la limite a été insérée dans le brouillon ; enregistrez à nouveau pour continuer. »** (la traduction anglaise est incluse). La coupure est donc visible à l’avance et jamais silencieuse.
5. Utilisez la croix ou `Esc` pour annuler et abandonner l’audio. Vous pouvez modifier le texte inséré avant de l’envoyer ; DSH ne l’envoie jamais automatiquement. Si le brouillon change pendant la reconnaissance, la transcription est conservée et peut être insérée à la position du curseur.

Le silence ou le bruit sans parole affiche **« Aucun discours reconnu »**. La première reconnaissance après le démarrage du worker charge le runtime WebAssembly et les modèles (environ 0,4 seconde sur un Apple M1 Pro) ; une phrase de 3,5 secondes est ensuite transcrite en environ 0,7 seconde. Un enregistrement de 125 secondes a été accepté et transcrit de bout en bout en environ 7,5 secondes.

### Paramètres

Ouvrez **Plugins → TinyASR voice input** pour choisir la langue de reconnaissance (`auto`, russe ou anglais), la durée d’enregistrement (`1`, `2`, `3`, `5` ou `10` minutes), le périphérique d’entrée avec un aperçu du niveau en direct, et consulter l’état actuel du fournisseur. La langue et le microphone sont enregistrés via les paramètres vocaux de DSH dans le profil actif. La durée est enregistrée dans le profil de navigateur actuel et s’applique à l’enregistrement suivant.

La langue par défaut est `auto`. Pour fixer une langue sans passer par l’interface, définissez `language` sur la ligne `speech-to-text` dans `cordis.patch.yml` (valeurs `auto`, `ru`, `en`) et reconnectez ou rechargez la ligne. Lors de l’ajout d’une surcharge de profil, incluez la configuration complète ; une surcharge partielle remplace tout le `config` et supprime des champs obligatoires :

```yaml
- id: speech-to-text
  name: "@deepseek-ai/dsh-experimental-speech-to-text"
  config:
    defaultProvider: tinyasr-local
    autoOrder: [tinyasr-local]
    language: ru
```

### Durée d’enregistrement

Par défaut, un enregistrement peut durer **10 minutes**. Choisissez **Durée d’enregistrement** dans la fiche du plugin : **1, 2, 3, 5 ou 10 minutes**. Aucun fichier de configuration ne doit être modifié pour un usage normal. Le choix est stocké dans le profil du navigateur (`localStorage`, clé `dsh.tinyasr-voice.maxDurationSeconds`), s’applique à l’enregistrement suivant et pilote immédiatement le minuteur visible, l’avertissement d’arrêt automatique, la coupure par arrêt automatique et la taille WAV autorisée.

Les personnes qui déploient le plugin peuvent modifier la durée maximale disponible en maintenant ces valeurs synchronisées :

- `api-speech-to-text.config.maxDurationSeconds` — limite du minuteur distant et de l’interface (par défaut `600`) ;
- `tinyasr-voice.config.maxDurationSeconds` — limite du worker (par défaut `600`) ;
- `api-speech-to-text.config.maxAudioBytes` — doit être au moins égal à `maxDurationSeconds * 32000 + 44` (par défaut `20971520`, 20 Mio).

Le minuteur et l’avertissement lisent automatiquement le catalogue Remote, et le worker lit sa propre limite configurée. Si la préférence du navigateur dépasse le maximum configuré, la limite effective est écrêtée au maximum du catalogue. Les enregistrements plus longs restent en mémoire dans le navigateur et l’hôte et sont transmis en une seule requête base64 ; augmentez donc la limite matérielle avec prudence.

### Mise à jour

Installez la version plus récente depuis la même source Discover, ou récupérez le dépôt ou la version et remplacez le bundle local. La plage de compatibilité est vérifiée à nouveau. Les mises à jour ne modifient pas les profils en cache ; les modèles se trouvent dans le paquet installé.

## Confidentialité et sécurité

- La capture du microphone, le rééchantillonnage à 16 kHz et l’encodage WAV sont effectués dans le client DSH.
- L’enregistrement WAV n’est envoyé qu’au Remote DSH local authentifié et au fournisseur `tinyasr-local` local à l’hôte. Le fournisseur et le worker (`src/index.js`, `src/worker.js`) n’effectuent aucune requête réseau.
- L’audio n’est écrit ni dans le journal de session de DSH ni dans aucun fichier ; seul le texte que vous choisissez d’envoyer fait partie de la conversation. L’audio temporaire reste en mémoire et le worker s’arrête après cinq minutes d’inactivité, à la désactivation du plugin ou immédiatement lorsque la reconnaissance est annulée.
- Le plugin exécute du code hôte de confiance dans DSH, comme tous les bundles DSH. Examinez le code source dans [src/](src/) ou installez depuis le commit épinglé dans l’index.
- Pour signaler une vulnérabilité, suivez [SECURITY.md](SECURITY.md) ; ne joignez pas d’audio privé ni d’identifiants à une issue publique.

## Architecture et structure du dépôt

La structure suit les conventions des paquets DSH : fichiers d’exécution sources dans `src/`, exports de paquet compilés dans `lib/`, tests et fixtures dans `tests/`, métadonnées d’affichage localisées dans `locale/`, et un index statique du marché de plugins à la racine du dépôt.

| Chemin | Rôle |
|---|---|
| [`src/index.js`](src/index.js) | Fournisseur hôte `tinyasr-local` pour `ctx.speechToText` : enregistrement du fournisseur, file d’attente, annulation, libération en cas d’inactivité, durée configurée. |
| [`src/worker.js`](src/worker.js) | Pont `worker_threads` de Node.js vers l’API C/WebAssembly de TinyASR : chargement des modèles, `tinylid_detect`/`tinylid_predict`, `tinyasr_file_*`, validation WAV, complément par silence. |
| [`src/voice-ui.client.js`](src/voice-ui.client.js) | Fork modifié sous licence MIT du client `@deepseek-ai/dsh-experimental-client-ui-voice-input` 0.4.0-rc.1 de DSH : minuteur, avertissement à 30 secondes, avis d’arrêt automatique, sélecteur de durée d’enregistrement (1/2/3/5/10 min, conservé par profil de navigateur), chaînes en huit langues, paramètres propres à ce plugin. |
| [`lib/`](lib/) | Sortie de build de `npm run build` ; versionnée afin que les installations Git/npm fonctionnent sans étape de build. Les exports du paquet pointent ici. |
| [`cordis.patch.yml`](cordis.patch.yml) | Enregistre le fournisseur et relie les hôtes `speech-to-text` et `api-speech-to-text` fournis ainsi que le client de ce bundle. La ligne `ui-voice-input` d’origine est remplacée par le client à minuteur de ce plugin. |
| [`models/`](models/) | Pack INT4 `en-ru-uk` de TinyASR épinglé, Silero VAD, `tinypar`, `tinylid` (fichiers gzip, SHA-256 vérifié). |
| [`runtime/`](runtime/) | 10 builds WebAssembly TinyASR non modifiés en amont (SIMD relaxed et repli SIMD). |
| [`locale/*.json`](locale/) | Titre et description du Plugin Manager dans les huit langues de DSH : `en`, `ru`, `zh`, `ja`, `es`, `fr`, `de`, `pt`. |
| [`docs/`](docs/) | Image d’aperçu du plugin (`preview.webp`) et documents de détail localisés en une seule image référencés par `meta.detail`. |
| [`scripts/build.mjs`](scripts/build.mjs) | Copie `src/*` vers `lib/*` et vérifie que l’id du module client correspond au nom du paquet. |
| [`scripts/check-client.mjs`](scripts/check-client.mjs) | Vérifications statiques du contrat pour les marqueurs du fork client et la fraîcheur des artefacts compilés. |
| [`scripts/check-localization.mjs`](scripts/check-localization.mjs) | Valide les huit fichiers de locale, les huit traductions du README, les sélecteurs de langue et les documents de détail en une seule image. |
| [`scripts/verify-assets.mjs`](scripts/verify-assets.mjs) | Vérifie le SHA-256 de tous les fichiers de modèle et WASM. |
| [`scripts/transcribe.mjs`](scripts/transcribe.mjs) | Diagnostic CLI utilisant le même `lib/worker.js` que le fournisseur. |
| [`tests/provider-smoke.mjs`](tests/provider-smoke.mjs) | Tests reproductibles avec des fixtures synthétiques RU/EN (phrases longues et courtes), la mise en file d’attente, la libération en cas d’inactivité et l’annulation. |
| [`index.json`](index.json) | Format 1 de l’index du marché de plugins DSH pour Discover ; version épinglée sur un commit et `engines.dsh`. |
| [`.github/workflows/`](.github/workflows/) | CI sur les pushes/PR et artefacts de version déclenchés par tag (`.tgz` + `SHA256SUMS.txt`). |

### Build et tests

Prérequis : Node.js 22 ou plus récent et npm. Aucune dépendance n’est nécessaire à l’exécution ; les modèles et WASM sont fournis avec le paquet.

```bash
npm ci
npm run build
npm run check
npm pack
```

`npm run check` exécute le build, les vérifications du contrat du fork client, les vérifications de localisation/aperçu, la vérification des sommes de contrôle des ressources et les tests de fumée du fournisseur. Pour diagnostiquer un enregistrement directement :

```bash
node scripts/transcribe.mjs /absolute/path/recording.wav auto
```

L’entrée doit être un WAV PCM16 mono 16 kHz canonique. Les tests vérifient : la détection automatique du russe et de l’anglais ; les commandes courtes « Привет! » et « Hello! » ; un audio de 125 secondes accepté et transcrit ; la mise en file d’attente, l’annulation, la libération du worker en cas d’inactivité et la propagation de la limite configurée.

## Limitations

- **TinyASR est un ASR, pas un TTS.** Ni le modèle ni `dkaraush/tinyasr` ne peuvent lire du texte à voix haute. DSH dispose d’une fonction distincte **Read aloud** utilisant DeepSeek TTS, sans rapport avec ce plugin.
- **Toutes les langues de TinyASR en amont ne sont pas intégrées.** Le plugin ne fournit que `en-ru-uk` et reconnaît le russe et l’anglais ; en amont, 75 langues sont prises en charge via 37 autres packs. Les ajouter nécessiterait d’intégrer ou de télécharger et vérifier ces packs à la demande, ainsi qu’un sélecteur de langues plus large. Le streaming en direct avec texte partiel et les horodatages par mot ne sont pas non plus affichés dans cette interface DSH pour l’instant.
- Un seul enregistrement utilise la durée sélectionnée dans la fiche du plugin (**1, 2, 3, 5 ou 10 minutes ; 10 par défaut**). À la limite choisie, l’enregistrement en cours s’arrête après un avertissement préalable et avec un avis après l’arrêt ; pour continuer, enregistrez un autre fragment qui sera inséré à la position du curseur. Le maximum côté serveur est configurable comme décrit ci-dessus.
- Changer de fenêtre ou d’onglet de DSH, ou masquer l’onglet, annule un enregistrement actif sans message. Terminez la dictée avant de changer d’application.
- Les chaînes du minuteur, de l’avertissement, de l’avis, des paramètres et de la fiche du plugin sont localisées dans les huit langues de l’interface DSH : anglais, russe, chinois simplifié, japonais, espagnol, français, allemand et portugais. Il s’agit de langues d’interface ; la reconnaissance vocale elle-même n’est disponible qu’en russe et en anglais. Les diagnostics d’erreur de l’hôte du fournisseur TinyASR sont rédigés en russe et apparaissent sous le préfixe d’échec localisé.
- Le plugin utilise des paquets DSH 0.4.0-rc.1 expérimentaux et un fork client compilé. Une mise à jour de DSH nécessite la mise à jour du fork et la réexécution des vérifications ; `engines.dsh` empêche délibérément une installation non vérifiée sur 0.5+.
- N’activez pas le bundle **Voice Input** d’origine (`@deepseek-ai/dsh-experimental-voice-input-bundle`) en même temps que ce plugin : tous deux enregistrent les lignes `speech-to-text` et `api-speech-to-text`. Si Voice Input est activé, désactivez-le d’abord.
- Aucune prise en charge officielle de DeepSeek ou de Telegram n’est sous-entendue. TinyASR et ses modèles sont sous GPL-3.0-or-later ; le plugin est également sous GPL-3.0-or-later.

## Licence

Le plugin ainsi que les modèles et le runtime TinyASR sont distribués sous **GPL-3.0-or-later**. Voir [LICENSE](LICENSE) et [LICENSE.tinyasr](LICENSE.tinyasr). Silero VAD est sous MIT ([LICENSE.silero-vad](LICENSE.silero-vad)). La partie navigateur est un fork modifié du client de saisie vocale de DSH sous licence MIT ([LICENSE.dsh-client-ui-voice-input](LICENSE.dsh-client-ui-voice-input)) ; les modifications sont listées dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Source des modèles : [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), révision `7a22af6ecb5b28aab96afb92be6b528b079a4d7d`. Source du runtime : [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), commit `39021c5372df3d311c9968583c60331e03ab097b`. Les empreintes exactes sont dans [`models/README.md`](models/README.md) et [`runtime/README.md`](runtime/README.md).

Voir [CHANGELOG.md](CHANGELOG.md) pour l’historique des versions, [CONTRIBUTING.md](CONTRIBUTING.md) pour le flux de travail de développement et [SECURITY.md](SECURITY.md) pour le signalement privé des vulnérabilités.
