# Security policy

## Supported versions

Security fixes are provided for the latest published release of `dsh-tinyasr-voice` that supports the currently documented DSH version. See `CHANGELOG.md` and the `engines.dsh` field in `package.json`.

## Reporting a vulnerability

Please do **not** open a public issue for a security problem. Use GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab.
2. Choose **Report a vulnerability** (GitHub Security Advisories).
3. Describe the affected version, DSH version, impact and reproduction steps.

Do not include private audio recordings, API keys, login tokens or other secrets. If a recording is essential, replace it with a synthetic fixture that demonstrates the issue.

## Scope notes

- The plugin runs trusted Host code and launches a Node.js worker that parses the received WAV and bundled models. Report memory-safety or boundary-validation concerns in that path.
- Audio is meant to stay local: any code path that sends recording bytes to a remote server, or writes them into a DSH session log, is a security issue.
- The browser half is a modified fork of a DSH compiled client. Issues inherited from DSH itself should also be reported to the DSH maintainers through their private channel.
- TinyASR model and WASM provenance is pinned in `models/README.md` and `runtime/README.md`; report a checksum mismatch as a security issue.
